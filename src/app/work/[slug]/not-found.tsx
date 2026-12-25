import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function ProjectNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 py-20 text-center text-ink">
      <Link href="/" className="mb-10 transition-opacity hover:opacity-80">
        <BrandMark />
      </Link>
      <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-accent">
        404 / Project Not Found
      </p>
      <h1 className="mt-4 max-w-xl text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.06] tracking-[-0.035em]">
        We couldn&apos;t find that case study.
      </h1>
      <p className="mt-4 max-w-md text-[15.5px] leading-[1.65] text-muted">
        This project link may be outdated or not yet published. Explore our
        current work on the main studio page.
      </p>
      <Link
        href="/#work"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[14px] font-semibold text-canvas transition-colors hover:bg-accent"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Selected Work</span>
      </Link>
    </main>
  );
}
