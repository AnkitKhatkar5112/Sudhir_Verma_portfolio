import type { Metadata } from "next";
import { SipFoundationPageClient } from "@/components/pages/SipFoundationPageClient";
import { getSipSchema } from "@/lib/schema";
import { getSubpageJsonLd, safeJsonLd } from "@/lib/seo";

const DESCRIPTION =
  "Founded in 2024 in New Delhi by Sudhir Verma, SIP Foundation pairs Santmat wisdom and rational inquiry with meal Seva, medical camps, and youth mentorship.";

export const metadata: Metadata = {
  title: "SIP Foundation — Science of Inner Peace",
  description: DESCRIPTION,
  alternates: {
    canonical: "/ventures/sip-foundation",
  },
  openGraph: {
    title: "SIP Foundation — Science of Inner Peace | Sudhir Verma",
    description: DESCRIPTION,
    url: "/ventures/sip-foundation",
    images: [
      {
        url: "/assets/custom/venture-sip.jpg",
        width: 1200,
        height: 800,
        alt: "SIP Foundation — Science of Inner Peace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SIP Foundation — Science of Inner Peace | Sudhir Verma",
    description: DESCRIPTION,
    images: ["/assets/custom/venture-sip.jpg"],
  },
};

export default function SipFoundationPage() {
  const jsonLd = getSubpageJsonLd({
    path: "/ventures/sip-foundation",
    title: "SIP Foundation — Science of Inner Peace | Sudhir Verma",
    description: DESCRIPTION,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "SIP Foundation", path: "/ventures/sip-foundation" },
    ],
    extraNodes: [getSipSchema()],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <SipFoundationPageClient />
    </>
  );
}
