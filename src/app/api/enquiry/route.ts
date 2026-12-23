import { NextRequest, NextResponse } from "next/server";

interface EnquiryPayload {
  name?: string;
  email?: string;
  businessName?: string;
  projectType?: string;
  budget?: string;
  description?: string;
  website?: string; // Honeypot field (should always remain empty)
}

// Lightweight per-instance rate limiting map (best-effort on serverless)
const ipHits = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 6;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS_PER_WINDOW;
}

function clean(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isValidEmailAddress(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidFromAddress(value: string): boolean {
  const angleMatch = value.match(/<([^<>]+)>$/);
  const candidate = angleMatch ? angleMatch[1].trim() : value;
  return isValidEmailAddress(candidate);
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a few minutes and try again." },
      { status: 429 }
    );
  }

  let body: EnquiryPayload;
  try {
    body = (await req.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot spam trap — silently succeed without delivering
  if (body.website && String(body.website).trim().length > 0) {
    return NextResponse.json({ ok: true, delivered: false, reason: "filtered" });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const businessName = clean(body.businessName, 140);
  const projectType = clean(body.projectType, 120);
  const budget = clean(body.budget, 60);
  const description = clean(body.description, 2500);

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name." },
      { status: 400 }
    );
  }
  if (!isValidEmailAddress(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (!projectType) {
    return NextResponse.json(
      { ok: false, error: "Please select the website service you need." },
      { status: 400 }
    );
  }
  if (description.length < 15) {
    return NextResponse.json(
      { ok: false, error: "Please share a short project description (at least 15 characters)." },
      { status: 400 }
    );
  }

  // Server-side Resend email integration (requires all three env variables)
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!resendApiKey || !receiverEmail || !fromEmail) {
    // Honest fallback: never claim an email was sent when Resend isn't fully configured
    return NextResponse.json({
      ok: true,
      delivered: false,
      reason: "email_backend_not_configured",
    });
  }

  if (!isValidEmailAddress(receiverEmail) || !isValidFromAddress(fromEmail)) {
    console.error("[enquiry] Invalid CONTACT_RECEIVER_EMAIL or CONTACT_FROM_EMAIL format");
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        error:
          "Email delivery configuration is incomplete. Please copy your summary or use WhatsApp.",
      },
      { status: 500 }
    );
  }

  const textBody = [
    "New Website Project Enquiry",
    "----------------------------",
    `Name: ${name}`,
    `Email: ${email}`,
    `Business: ${businessName || "Not provided"}`,
    `Service: ${projectType}`,
    `Budget: ${budget || "Not specified"}`,
    "",
    "Project Description:",
    description,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; color: #111110; max-width: 600px; line-height: 1.55;">
      <h2 style="margin: 0 0 16px; font-size: 20px;">New Website Project Enquiry</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
        <tr><td style="padding: 8px 0; color: #57554F; width: 120px;"><strong>Name</strong></td><td style="padding: 8px 0;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 8px 0; color: #57554F;"><strong>Email</strong></td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #B53D24;">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding: 8px 0; color: #57554F;"><strong>Business</strong></td><td style="padding: 8px 0;">${escapeHtml(businessName || "Not provided")}</td></tr>
        <tr><td style="padding: 8px 0; color: #57554F;"><strong>Service</strong></td><td style="padding: 8px 0;">${escapeHtml(projectType)}</td></tr>
        <tr><td style="padding: 8px 0; color: #57554F;"><strong>Budget</strong></td><td style="padding: 8px 0;">${escapeHtml(budget || "Not specified")}</td></tr>
      </table>
      <div style="border-top: 1px solid #D8D4C9; padding-top: 16px;">
        <p style="margin: 0 0 8px; font-size: 13px; color: #57554F;"><strong>Project Description</strong></p>
        <p style="margin: 0; white-space: pre-wrap; font-size: 14px;">${escapeHtml(description)}</p>
      </div>
    </div>
  `.trim();

  try {
    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [receiverEmail],
        reply_to: email,
        subject: `New Enquiry: ${projectType} — ${name}`,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!emailRes.ok) {
      console.error(`[enquiry] Resend API responded with HTTP ${emailRes.status}`);
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          error:
            "Unable to deliver email right now. Please copy your summary or use WhatsApp.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch {
    console.error("[enquiry] Network error while calling Resend API");
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        error:
          "Network error while sending enquiry. Please copy your summary or use WhatsApp.",
      },
      { status: 502 }
    );
  }
}
