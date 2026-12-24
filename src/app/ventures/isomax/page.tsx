import type { Metadata } from "next";
import { IsomaxPageClient } from "@/components/pages/IsomaxPageClient";
import { getIsomaxSchema } from "@/lib/schema";
import { getSubpageJsonLd, safeJsonLd } from "@/lib/seo";

const DESCRIPTION =
  "AERB-authorized (DL-101166), ISO 13485:2016 nuclear medicine solutions serving 150+ hospitals: calibration sources, NEMA QA, gamma probes, PET/CT & disposal.";

export const metadata: Metadata = {
  title: "ISOMAX — Isotope Imaging Pvt. Ltd.",
  description: DESCRIPTION,
  alternates: {
    canonical: "/ventures/isomax",
  },
  openGraph: {
    title: "ISOMAX — Isotope Imaging Pvt. Ltd. | Sudhir Verma",
    description: DESCRIPTION,
    url: "/ventures/isomax",
    images: [
      {
        url: "/assets/custom/venture-isomax.jpg",
        width: 1200,
        height: 800,
        alt: "ISOMAX Nuclear Medicine & Molecular Imaging",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ISOMAX — Isotope Imaging Pvt. Ltd. | Sudhir Verma",
    description: DESCRIPTION,
    images: ["/assets/custom/venture-isomax.jpg"],
  },
};

export default function IsomaxPage() {
  const jsonLd = getSubpageJsonLd({
    path: "/ventures/isomax",
    title: "ISOMAX — Isotope Imaging Pvt. Ltd. | Sudhir Verma",
    description: DESCRIPTION,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "ISOMAX Nuclear Medicine", path: "/ventures/isomax" },
    ],
    extraNodes: [getIsomaxSchema()],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <IsomaxPageClient />
    </>
  );
}
