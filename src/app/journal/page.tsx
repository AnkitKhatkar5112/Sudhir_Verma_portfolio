import type { Metadata } from "next";
import { JournalPageClient } from "@/components/pages/JournalPageClient";

export const metadata: Metadata = {
  title: "Journal — Chronological Update Log & Industry Presence",
  description:
    "Verified 2025–2026 dispatches covering SNMI Northern Chapter 2026, AOCNMB 2025 Booth P19, EANM 2026 Booth 305, and ISOMAX Masterbatches™ technical insights.",
  alternates: {
    canonical: "/journal",
  },
  openGraph: {
    title: "Journal & Industry Presence | Sudhir Verma",
    description:
      "Dated archive of verified nuclear medicine conferences and polymer engineering publications across 2025–2026.",
    url: "/journal",
    images: [
      {
        url: "/assets/og-sudhir-verma.png",
        width: 1200,
        height: 630,
        alt: "Journal & Industry Presence — Sudhir Verma",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Journal & Industry Presence | Sudhir Verma",
    description:
      "Dated archive of verified nuclear medicine conferences and polymer engineering publications across 2025–2026.",
    images: ["/assets/og-sudhir-verma.png"],
  },
};

export default function JournalPage() {
  return <JournalPageClient />;
}
