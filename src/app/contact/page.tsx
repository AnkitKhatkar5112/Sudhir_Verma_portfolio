import type { Metadata } from "next";
import { ContactPageClient } from "@/components/pages/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Hub — Multi-Intent Routing & Global Locations",
  description:
    "Direct verified contact hub for Sudhir Verma, ISOMAX (Isotope Imaging Pvt. Ltd.), ISOMAX Masterbatches™, and SIP Foundation — featuring 6 verified offices and plants, complete hotlines & emails, statutory IDs, and canonical social links.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Hub | Sudhir Verma",
    description:
      "Multi-intent routing to verified WhatsApp & email desks across Faridabad HQ, West Delhi, Pune, Bhiwadi Units I & II, and Istanbul.",
    url: "/contact",
    images: [
      {
        url: "/assets/og-sudhir-verma.png",
        width: 1200,
        height: 630,
        alt: "Contact Hub — Sudhir Verma",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Hub | Sudhir Verma",
    description:
      "Multi-intent routing to verified WhatsApp & email desks across Faridabad HQ, West Delhi, Pune, Bhiwadi Units I & II, and Istanbul.",
    images: ["/assets/og-sudhir-verma.png"],
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
