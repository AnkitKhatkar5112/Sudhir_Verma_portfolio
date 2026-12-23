import type { Metadata } from "next";
import { MasterbatchesPageClient } from "@/components/pages/MasterbatchesPageClient";

export const metadata: Metadata = {
  title: "ISOMAX Masterbatches™ — 24,000 MTPA Polymer Solutions",
  description:
    "24,000 MTPA twin-screw polymer and non-woven fabric masterbatch venture in Bhiwadi, Rajasthan in partnership with R.S. PolyTech India (RSPTI, ISO 9001:2015). Interactive 10-grade finder, live LDR batch calculator, 8 categories, 5 non-woven sectors, and export packaging specifications.",
  alternates: {
    canonical: "/ventures/masterbatches",
  },
  openGraph: {
    title: "ISOMAX Masterbatches™ | Sudhir Verma",
    description:
      "Innovating polymer and non-woven masterbatch solutions across 24,000 MTPA capacity in North India with live LDR dosage calculator.",
    url: "/ventures/masterbatches",
    images: [
      {
        url: "/assets/og-sudhir-verma.png",
        width: 1200,
        height: 630,
        alt: "ISOMAX Masterbatches™ — Sudhir Verma",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ISOMAX Masterbatches™ | Sudhir Verma",
    description:
      "Innovating polymer and non-woven masterbatch solutions across 24,000 MTPA capacity in North India with live LDR dosage calculator.",
    images: ["/assets/og-sudhir-verma.png"],
  },
};

export default function MasterbatchesPage() {
  return <MasterbatchesPageClient />;
}
