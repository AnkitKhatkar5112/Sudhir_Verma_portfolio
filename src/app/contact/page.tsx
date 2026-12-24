import type { Metadata } from "next";
import { ContactPageClient } from "@/components/pages/ContactPageClient";
import { getSubpageJsonLd, safeJsonLd } from "@/lib/seo";

const DESCRIPTION =
  "Contact Sudhir Verma, ISOMAX Nuclear Medicine, ISOMAX Masterbatches™, and SIP Foundation via verified desks across Faridabad, Delhi, Pune, Bhiwadi, and Istanbul.";

export const metadata: Metadata = {
  title: "Contact — Direct Desks & Offices",
  description: DESCRIPTION,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | Sudhir Verma",
    description: DESCRIPTION,
    url: "/contact",
    images: [
      {
        url: "/assets/og-sudhir-verma.png",
        width: 1200,
        height: 630,
        alt: "Contact — Sudhir Verma",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Sudhir Verma",
    description: DESCRIPTION,
    images: ["/assets/og-sudhir-verma.png"],
  },
};

export default function ContactPage() {
  const jsonLd = getSubpageJsonLd({
    path: "/contact",
    title: "Contact — Direct Desks & Offices | Sudhir Verma",
    description: DESCRIPTION,
    pageType: "ContactPage",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <ContactPageClient />
    </>
  );
}
