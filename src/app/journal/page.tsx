import type { Metadata } from "next";
import { JournalPageClient } from "@/components/pages/JournalPageClient";
import { getSubpageJsonLd, safeJsonLd } from "@/lib/seo";

const DESCRIPTION =
  "2025–2026 updates covering SNMI 2026, AOCNMB 2025, EANM 2026 Vienna, and ISOMAX Masterbatches™ polymer engineering insights by Sudhir Verma.";

export const metadata: Metadata = {
  title: "Update Log & Industry Presence",
  description: DESCRIPTION,
  alternates: {
    canonical: "/journal",
  },
  openGraph: {
    title: "Update Log & Industry Presence | Sudhir Verma",
    description: DESCRIPTION,
    url: "/journal",
    images: [
      {
        url: "/assets/og-sudhir-verma.png",
        width: 1200,
        height: 630,
        alt: "Update Log & Industry Presence — Sudhir Verma",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Update Log & Industry Presence | Sudhir Verma",
    description: DESCRIPTION,
    images: ["/assets/og-sudhir-verma.png"],
  },
};

export default function JournalPage() {
  const jsonLd = getSubpageJsonLd({
    path: "/journal",
    title: "Update Log & Industry Presence | Sudhir Verma",
    description: DESCRIPTION,
    pageType: "CollectionPage",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Update log", path: "/journal" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <JournalPageClient />
    </>
  );
}
