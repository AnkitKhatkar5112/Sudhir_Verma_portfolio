import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you requested could not be found. Return to Sudhir Verma's portfolio hub or explore his ventures.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[82vh] items-center overflow-hidden bg-bg pt-28 pb-20 text-ink">
      <div
        aria-hidden="true"
        className="dm-glow-indigo pointer-events-none absolute top-1/2 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 opacity-30"
      />
      <div className="container-fluid relative z-10 max-w-3xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-elevated/80 px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-dm-indigo dark:text-[#9AA3FF]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-dm-indigo dark:bg-[#9AA3FF]"
          />
          Error 404 · Not Found
        </p>

        <h1 className="mt-8 font-display text-[clamp(3rem,7.5vw,6rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink">
          Off the{" "}
          <span className="font-serif-accent font-normal italic text-dm-indigo dark:text-[#9AA3FF]">
            mapped
          </span>{" "}
          route.
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
          This page may have moved or the URL may be incomplete. Explore the
          main portfolio hub, review ISOMAX Healthcare, or reach out directly.
        </p>
        <p
          lang="hi"
          className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-muted"
        >
          यह पृष्ठ उपलब्ध नहीं है। मुख्य पोर्टफोलियो, ISOMAX या संपर्क पृष्ठ पर
          वापस जाएँ।
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#3F4EE0] px-6 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#3340C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dm-indigo"
          >
            Back to Home
          </Link>
          <Link
            href="/ventures/isomax"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-bg-elevated/80 px-6 py-3 text-sm font-medium text-accent-isomax transition-colors duration-300 hover:bg-bg-subtle"
          >
            ISOMAX Healthcare
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-bg-elevated/80 px-6 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:bg-bg-subtle"
          >
            Contact
          </Link>
        </div>
      </div>
    </main>
  );
}
