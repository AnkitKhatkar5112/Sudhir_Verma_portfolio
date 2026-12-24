import type { Metadata } from "next";
import { MasterbatchesPageClient } from "@/components/pages/MasterbatchesPageClient";
import { getMasterbatchesSchema } from "@/lib/schema";
import { getSubpageJsonLd, safeJsonLd } from "@/lib/seo";

const DESCRIPTION =
  "24,000 MTPA polymer and non-woven fabric masterbatches in Bhiwadi with RSPTI (ISO 9001:2015). Medical non-wovens, UV films, bio-polymers & LDR batch guide.";

export const metadata: Metadata = {
  title: "ISOMAX Masterbatches™ — 24,000 MTPA Polymer Solutions",
  description: DESCRIPTION,
  alternates: {
    canonical: "/ventures/masterbatches",
  },
  openGraph: {
    title: "ISOMAX Masterbatches™ | Sudhir Verma",
    description: DESCRIPTION,
    url: "/ventures/masterbatches",
    images: [
      {
        url: "/assets/custom/venture-masterbatches.jpg",
        width: 1200,
        height: 800,
        alt: "ISOMAX Masterbatches™ — Polymer Granules & Non-Woven Fabric",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ISOMAX Masterbatches™ | Sudhir Verma",
    description: DESCRIPTION,
    images: ["/assets/custom/venture-masterbatches.jpg"],
  },
};

export default function MasterbatchesPage() {
  const jsonLd = getSubpageJsonLd({
    path: "/ventures/masterbatches",
    title: "ISOMAX Masterbatches™ | Sudhir Verma",
    description: DESCRIPTION,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "ISOMAX Masterbatches™", path: "/ventures/masterbatches" },
    ],
    extraNodes: [getMasterbatchesSchema()],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <MasterbatchesPageClient />
    </>
  );
}
