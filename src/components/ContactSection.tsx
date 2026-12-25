"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Settings2,
} from "lucide-react";
import { budgetOptions, projectTypeOptions } from "@/data/content";
import {
  buildWhatsappUrl,
  hasConfiguredEmail,
  hasConfiguredWhatsapp,
  siteConfig,
} from "@/config/site";
import { trackMetaContact, trackMetaLead } from "@/lib/metaPixel";
import { STUDIO_EASE } from "./motion/MotionProvider";
import { Reveal } from "./motion/Reveal";
import { TrackedWhatsappLink } from "./TrackedWhatsappLink";

interface ContactSectionProps {
  preselectedService: string;
}

interface FormValues {
  name: string;
  email: string;
  businessName: string;
  projectType: string;
  budget: string;
  description: string;
  website: string; // Honeypot anti-spam field
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmissionState = "idle" | "delivered" | "prepared_fallback";

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    businessName: "",
    projectType: "",
    budget: "",
    description: "",
    website: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const whatsappReady = hasConfiguredWhatsapp();
  const emailReady = hasConfiguredEmail();
  const defaultWhatsappUrl = buildWhatsappUrl();

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, projectType: preselectedService }));
      setSubmissionState("idle");
      setSubmitError("");
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (!values.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.projectType) {
      next.projectType = "Please select the website service you need.";
    }
    if (!values.description.trim() || values.description.trim().length < 15) {
      next.description = "Please share a short project summary (at least 15 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          businessName: values.businessName.trim(),
          projectType: values.projectType,
          budget: values.budget,
          description: values.description.trim(),
          website: values.website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitError(
          data.error ||
            "Could not submit your enquiry right now. Please try again or use WhatsApp if configured."
        );
        return;
      }

      if (data.delivered) {
        setSubmissionState("delivered");
        trackMetaLead(values.projectType, "email_api");
      } else {
        setSubmissionState("prepared_fallback");
      }
    } catch {
      setSubmitError(
        "A network error occurred while preparing your enquiry. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const summaryLines = [
    `Hello! I would like to discuss a website project with ${siteConfig.brand.name}.`,
    ``,
    `Name: ${values.name.trim()}`,
    `Reply-To Email: ${values.email.trim()}`,
    `Business Name: ${values.businessName.trim() || "Not provided"}`,
    `Requested Service: ${values.projectType}`,
    `Budget: ${values.budget || "Not specified"}`,
    ``,
    `Project Description:`,
    values.description.trim(),
  ];

  const summaryText = summaryLines.join("\n");
  const emailSubject = `New Website Enquiry — ${values.projectType} (${values.name.trim()})`;
  const emailBody = summaryLines.join("\r\n");

  const enquiryWhatsappUrl = buildWhatsappUrl(summaryText);
  const enquiryMailtoUrl = emailReady
    ? `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
        emailSubject
      )}&body=${encodeURIComponent(emailBody)}`
    : null;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmissionState("idle");
    setSubmitError("");
    setValues({
      name: "",
      email: "",
      businessName: "",
      projectType: "",
      budget: "",
      description: "",
      website: "",
    });
  };

  return (
    <section
      id="contact"
      className="border-b border-border-hair bg-canvas py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Direct Channels & Next Steps */}
          <Reveal className="min-w-0 lg:col-span-5" distance={20}>
            <p className="mb-3 font-mono text-[11.5px] uppercase tracking-[0.14em] text-accent">
              07 / Contact
            </p>
            <h2 className="text-[clamp(2.3rem,4.6vw,4.1rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">
              Let&apos;s plan your{" "}
              <span className="font-serif italic font-normal text-accent">
                next website
              </span>
              .
            </h2>
            <p className="mt-5 max-w-[440px] text-[15.5px] leading-[1.68] text-muted">
              Share your project details using the form or reach out directly.
              Every enquiry is reviewed personally by {siteConfig.founder.name}.
            </p>

            {/* Dark Editorial Direct-Contact Ticket Card */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-border-dark bg-ink text-canvas shadow-[0_28px_60px_-34px_rgba(17,17,16,0.45)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-canvas/15 px-5 sm:px-6 py-4 font-mono text-[10px] uppercase tracking-[0.12em] text-canvas/50">
                <span>Direct Channels</span>
                <span className="text-accent-bright">Prefilled message ready</span>
              </div>

              <div className="divide-y divide-border-dark px-6">
                {/* WhatsApp */}
                <div className="flex items-center justify-between gap-4 py-5">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-whatsapp/20 text-[#7CE0A0]">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14.5px] font-semibold text-canvas">
                        WhatsApp Conversation
                      </p>
                      <p className="mt-0.5 text-[13px] text-canvas/60 truncate">
                        {whatsappReady
                          ? `+${siteConfig.contact.whatsappNumber.replace(/\D/g, "")}`
                          : "Available once WhatsApp number is configured"}
                      </p>
                    </div>
                  </div>
                  {defaultWhatsappUrl ? (
                    <TrackedWhatsappLink
                      href={defaultWhatsappUrl}
                      placement="contact-card"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-whatsapp px-3.5 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-whatsapp-hover"
                    >
                      <span>Open</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </TrackedWhatsappLink>
                  ) : (
                    <span className="rounded-full bg-canvas/10 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.06em] text-canvas/55">
                      Pending
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="flex items-center justify-between gap-4 py-5">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-canvas/10 text-canvas">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14.5px] font-semibold text-canvas">
                        Email Enquiry
                      </p>
                      <p className="mt-0.5 text-[13px] text-canvas/60 truncate">
                        {emailReady
                          ? siteConfig.contact.email
                          : "Available once business email is configured"}
                      </p>
                    </div>
                  </div>
                  {emailReady ? (
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      onClick={() => trackMetaContact("contact-card-email")}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-canvas px-3.5 py-2 text-[12px] font-semibold text-ink transition-colors hover:bg-accent-bright hover:text-canvas"
                    >
                      <span>Email</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="rounded-full bg-canvas/10 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.06em] text-canvas/55">
                      Pending
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2.5 border-t border-border-dark bg-[#181816] px-6 py-3.5 text-[12.5px] text-canvas/65">
                <MapPin className="h-3.5 w-3.5 text-accent-bright shrink-0" />
                <span>
                  {siteConfig.contact.location} · {siteConfig.contact.serviceArea}
                </span>
              </div>
            </div>

            {(!whatsappReady || !emailReady) && (
              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-dashed border-ink/25 bg-surface/65 p-4 text-[12.5px] text-muted">
                <Settings2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <p>
                  To activate live WhatsApp &amp; email buttons, set{" "}
                  <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[10.5px] text-ink border border-border-hair">
                    NEXT_PUBLIC_WHATSAPP_NUMBER
                  </code>{" "}
                  and{" "}
                  <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[10.5px] text-ink border border-border-hair">
                    NEXT_PUBLIC_CONTACT_EMAIL
                  </code>{" "}
                  in your environment variables (see{" "}
                  <code className="font-mono text-[10.5px] text-ink">.env.example</code>).
                </p>
              </div>
            )}

            {/* Clear Next Steps */}
            <div className="mt-8 border-t border-border-hair pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted mb-3">
                What happens next
              </p>
              <ol className="space-y-2.5 text-[13.5px] text-ink-soft">
                {[
                  "We review your goals, requirements, and timeline.",
                  "You receive a concise reply with scope & approach notes.",
                  "We schedule a quick call or continue on WhatsApp.",
                ].map((step, i) => (
                  <li key={step} className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-accent">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* Right Project Enquiry Form */}
          <Reveal className="lg:col-span-7" delay={0.08} distance={22}>
            <div className="rounded-2xl border border-border-hair bg-white p-6 sm:p-9 shadow-[0_24px_60px_-38px_rgba(17,17,16,0.22)]">
              <AnimatePresence mode="wait">
              {submissionState === "delivered" ? (
                <m.div
                  key="state-delivered"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: STUDIO_EASE }}
                  className="space-y-6 py-4"
                  role="status"
                  aria-live="polite"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp/12 text-whatsapp">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-[26px] font-semibold tracking-[-0.025em] text-ink">
                      Enquiry sent successfully
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.65] text-muted">
                      Thank you, <strong className="text-ink">{values.name.trim()}</strong>.
                      Your enquiry has been delivered. {siteConfig.founder.name} will
                      review your brief and reply to{" "}
                      <strong className="text-ink">{values.email.trim()}</strong>.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {enquiryWhatsappUrl && (
                      <TrackedWhatsappLink
                        href={enquiryWhatsappUrl}
                        placement="form-delivered-whatsapp"
                        service={values.projectType}
                        className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-[13.5px] font-semibold text-white hover:bg-whatsapp-hover"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Follow up on WhatsApp</span>
                      </TrackedWhatsappLink>
                    )}

                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-[13.5px] font-semibold text-muted underline underline-offset-4 hover:text-ink cursor-pointer px-2"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </m.div>
              ) : submissionState === "prepared_fallback" ? (
                <m.div
                  key="state-fallback"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: STUDIO_EASE }}
                  className="space-y-6 py-4"
                  role="status"
                  aria-live="polite"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp/12 text-whatsapp">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-[26px] font-semibold tracking-[-0.025em] text-ink">
                      Your enquiry is ready!
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.65] text-muted">
                      Choose how you&apos;d like to send your project details to{" "}
                      {siteConfig.brand.name}.
                    </p>
                  </div>

                  {/* Two primary send actions */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    {enquiryWhatsappUrl && (
                      <a
                        href={enquiryWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackMetaLead(values.projectType, "whatsapp_fallback")
                        }
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-whatsapp-hover"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" />
                        <span>Send via WhatsApp</span>
                      </a>
                    )}

                    {enquiryMailtoUrl && (
                      <a
                        href={enquiryMailtoUrl}
                        onClick={() =>
                          trackMetaLead(values.projectType, "mailto_fallback")
                        }
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-[14px] font-semibold text-canvas transition-colors hover:bg-accent"
                      >
                        <Mail className="h-4 w-4 shrink-0" />
                        <span>Open Email App</span>
                      </a>
                    )}
                  </div>

                  <pre className="whitespace-pre-wrap rounded-xl border border-border-hair bg-canvas p-4 font-mono text-[12px] leading-[1.6] text-ink-soft">
                    {summaryText}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 rounded-full border border-border-hair bg-white px-5 py-2.5 text-[13px] font-semibold text-ink transition-[border-color,color,transform] duration-200 hover:border-ink active:scale-[0.97] cursor-pointer"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copied ? (
                          <m.span
                            key="copied"
                            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.85 }}
                            transition={{ duration: 0.18, ease: STUDIO_EASE }}
                            className="inline-flex items-center gap-2"
                          >
                            <Check className="h-4 w-4 text-whatsapp" />
                            <span>Copied summary</span>
                          </m.span>
                        ) : (
                          <m.span
                            key="copy"
                            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.85 }}
                            transition={{ duration: 0.18, ease: STUDIO_EASE }}
                            className="inline-flex items-center gap-2"
                          >
                            <Copy className="h-4 w-4" />
                            <span>Copy Enquiry Summary</span>
                          </m.span>
                        )}
                      </AnimatePresence>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmissionState("idle")}
                      className="text-[13px] font-semibold text-muted underline underline-offset-4 hover:text-ink cursor-pointer px-2"
                    >
                      Edit details
                    </button>
                  </div>

                  <p className="border-t border-border-hair pt-4 text-[12.5px] leading-[1.55] text-muted">
                    Note: Your enquiry has not been delivered yet. It will only be
                    sent once you press send inside WhatsApp or your email app.
                  </p>
                </m.div>
              ) : (
                <m.form
                  key="state-idle"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: STUDIO_EASE }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >
                  <div className="border-b border-border-hair pb-5">
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-ink">
                      Tell us about your project
                    </h3>
                    <p className="mt-1 text-[14px] text-muted">
                      Takes under a minute. Fields marked * are required.
                    </p>
                    {preselectedService &&
                      values.projectType === preselectedService && (
                        <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.06] px-3 py-1 font-mono text-[10.5px] text-accent">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                          />
                          <span>Pre-selected: {preselectedService}</span>
                        </p>
                      )}
                  </div>

                  {/* Honeypot field (hidden from assistive tech & humans) */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor="enquiry-website">Website</label>
                    <input
                      id="enquiry-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, website: e.target.value }))
                      }
                    />
                  </div>

                  <AnimatePresence>
                    {submitError && (
                      <m.div
                        role="alert"
                        initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.22, ease: STUDIO_EASE }}
                        className="flex items-start gap-2.5 rounded-xl border border-accent/35 bg-accent/[0.06] px-4 py-3 text-[13.5px] text-accent"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{submitError}</span>
                      </m.div>
                    )}
                  </AnimatePresence>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-[13px] font-semibold text-ink mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="e.g. Rohan Sharma"
                        value={values.name}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, name: e.target.value }));
                          if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "error-name" : undefined}
                        className={`w-full rounded-xl border bg-canvas/55 px-4 py-3 text-[16px] sm:text-[15px] text-ink placeholder:text-muted/60 transition-colors focus:bg-white focus:outline-none ${
                          errors.name
                            ? "border-accent"
                            : "border-border-hair focus:border-ink"
                        }`}
                      />
                      <AnimatePresence>
                        {errors.name && (
                          <m.p
                            id="error-name"
                            role="alert"
                            initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -2 }}
                            transition={{ duration: 0.18, ease: STUDIO_EASE }}
                            className="mt-1.5 text-[12px] text-accent"
                          >
                            {errors.name}
                          </m.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-[13px] font-semibold text-ink mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="you@business.com"
                        value={values.email}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, email: e.target.value }));
                          if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "error-email" : undefined}
                        className={`w-full rounded-xl border bg-canvas/55 px-4 py-3 text-[16px] sm:text-[15px] text-ink placeholder:text-muted/60 transition-colors focus:bg-white focus:outline-none ${
                          errors.email
                            ? "border-accent"
                            : "border-border-hair focus:border-ink"
                        }`}
                      />
                      <AnimatePresence>
                        {errors.email && (
                          <m.p
                            id="error-email"
                            role="alert"
                            initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -2 }}
                            transition={{ duration: 0.18, ease: STUDIO_EASE }}
                            className="mt-1.5 text-[12px] text-accent"
                          >
                            {errors.email}
                          </m.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-business"
                        className="block text-[13px] font-semibold text-ink mb-2"
                      >
                        Business Name{" "}
                        <span className="font-normal text-muted">(Optional)</span>
                      </label>
                      <input
                        id="enquiry-business"
                        name="businessName"
                        type="text"
                        autoComplete="organization"
                        placeholder="e.g. Hearth Café / Startup"
                        value={values.businessName}
                        onChange={(e) =>
                          setValues((v) => ({ ...v, businessName: e.target.value }))
                        }
                        className="w-full rounded-xl border border-border-hair bg-canvas/55 px-4 py-3 text-[16px] sm:text-[15px] text-ink placeholder:text-muted/60 transition-colors focus:border-ink focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-type"
                        className="block text-[13px] font-semibold text-ink mb-2"
                      >
                        Website Service Required *
                      </label>
                      <select
                        id="enquiry-type"
                        name="projectType"
                        required
                        value={values.projectType}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, projectType: e.target.value }));
                          if (errors.projectType) {
                            setErrors((er) => ({ ...er, projectType: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.projectType)}
                        aria-describedby={errors.projectType ? "error-type" : undefined}
                        className={`w-full rounded-xl border bg-canvas/55 px-4 py-3 text-[16px] sm:text-[15px] text-ink transition-colors focus:bg-white focus:outline-none ${
                          errors.projectType
                            ? "border-accent"
                            : "border-border-hair focus:border-ink"
                        }`}
                      >
                        <option value="">Select what you need...</option>
                        {projectTypeOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <AnimatePresence>
                        {errors.projectType && (
                          <m.p
                            id="error-type"
                            role="alert"
                            initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -2 }}
                            transition={{ duration: 0.18, ease: STUDIO_EASE }}
                            className="mt-1.5 text-[12px] text-accent"
                          >
                            {errors.projectType}
                          </m.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div>
                    <span className="block text-[13px] font-semibold text-ink mb-2.5">
                      Budget Range{" "}
                      <span className="font-normal text-muted">(Optional)</span>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {budgetOptions.map((budget) => {
                        const selected = values.budget === budget;
                        return (
                          <m.button
                            key={budget}
                            type="button"
                            whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                            onClick={() =>
                              setValues((v) => ({
                                ...v,
                                budget: v.budget === budget ? "" : budget,
                              }))
                            }
                            aria-pressed={selected}
                            className={`rounded-full border px-3.5 py-2 text-[12.5px] font-medium transition-[background-color,color,border-color] duration-200 cursor-pointer ${
                              selected
                                ? "border-ink bg-ink text-canvas"
                                : "border-border-hair bg-canvas/60 text-ink-soft hover:border-ink/40"
                            }`}
                          >
                            {budget}
                          </m.button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-2">
                      <label
                        htmlFor="enquiry-description"
                        className="block text-[13px] font-semibold text-ink"
                      >
                        Project Description *
                      </label>
                      {values.description.trim().length > 0 &&
                        values.description.trim().length < 15 && (
                          <span className="font-mono text-[10.5px] text-muted">
                            {15 - values.description.trim().length} more chars
                          </span>
                        )}
                    </div>
                    <textarea
                      id="enquiry-description"
                      name="description"
                      rows={4}
                      required
                      placeholder="Briefly describe your business, what kind of website you need, and any goals or timeline..."
                      value={values.description}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, description: e.target.value }));
                        if (errors.description) {
                          setErrors((er) => ({ ...er, description: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={
                        errors.description
                          ? "desc-hint error-desc"
                          : "desc-hint"
                      }
                      className={`w-full resize-y rounded-xl border bg-canvas/55 px-4 py-3 text-[16px] sm:text-[15px] leading-[1.6] text-ink placeholder:text-muted/60 transition-colors focus:bg-white focus:outline-none ${
                        errors.description
                          ? "border-accent"
                          : "border-border-hair focus:border-ink"
                      }`}
                    />
                    <p id="desc-hint" className="mt-1.5 text-[12px] text-muted">
                      Helpful to share: pages needed, reference site, or target launch window.
                    </p>
                    <AnimatePresence>
                      {errors.description && (
                        <m.p
                          id="error-desc"
                          role="alert"
                          initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -2 }}
                          transition={{ duration: 0.18, ease: STUDIO_EASE }}
                          className="mt-1.5 text-[12px] text-accent"
                        >
                          {errors.description}
                        </m.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[14.5px] font-semibold text-canvas transition-colors hover:bg-accent disabled:opacity-65 disabled:cursor-not-allowed sm:w-auto cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Project Enquiry</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </button>

                    <span className="text-[12px] text-muted">
                      Spam-protected · Direct developer review
                    </span>
                  </div>
                </m.form>
              )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
