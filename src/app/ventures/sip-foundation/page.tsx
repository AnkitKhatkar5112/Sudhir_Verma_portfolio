import type { Metadata } from "next";
import { SipFoundationPageClient } from "@/components/pages/SipFoundationPageClient";

export const metadata: Metadata = {
  title: "SIP Foundation — Science of Inner Peace",
  description:
    "Founded in 2024 in New Delhi by Sudhir Verma, SIP Foundation unites Santmat wisdom and Surat Shabad Yoga with rational inquiry, community meal seva, affordable medical camps, youth empowerment, and the @ScienceofInnerPeace video library.",
  alternates: {
    canonical: "/ventures/sip-foundation",
  },
  openGraph: {
    title: "SIP Foundation — Science of Inner Peace | Sudhir Verma",
    description:
      "Peace Doesn't Come From Outside. It Begins Within. Explore core values, Santmat philosophy, 4 active initiatives, and 6 video discourses.",
    url: "/ventures/sip-foundation",
    images: [
      {
        url: "/assets/sip/dawn-sanctuary.jpg",
        width: 1376,
        height: 768,
        alt: "SIP Foundation — Science of Inner Peace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SIP Foundation — Science of Inner Peace | Sudhir Verma",
    description:
      "Peace Doesn't Come From Outside. It Begins Within. Explore core values, Santmat philosophy, 4 active initiatives, and 6 video discourses.",
    images: ["/assets/sip/dawn-sanctuary.jpg"],
  },
};

export default function SipFoundationPage() {
  return <SipFoundationPageClient />;
}
