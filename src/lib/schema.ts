const DEFAULT_SITE_URL = "https://sudhirverma.in";

/**
 * Resolves the canonical site URL from NEXT_PUBLIC_SITE_URL,
 * guarding strictly against trailing slashes and placeholder values
 * like the literal "next_public_site_url" string.
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return DEFAULT_SITE_URL;

  const normalized = raw.replace(/\/+$/, "");
  if (
    !normalized ||
    normalized.toLowerCase().includes("next_public_site_url") ||
    !/^https?:\/\//i.test(normalized)
  ) {
    return DEFAULT_SITE_URL;
  }

  try {
    return new URL(normalized).origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const SITE_URL = getSiteUrl();

export interface JsonLdNode {
  "@type": string | string[];
  "@id"?: string;
  [key: string]: unknown;
}

export function getPersonSchema(): JsonLdNode {
  const siteUrl = getSiteUrl();

  return {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Sudhir Verma",
    url: siteUrl,
    image: `${siteUrl}/assets/portrait/ceo-sudhir-verma.jpg`,
    jobTitle:
      "Founder & CEO, ISOMAX Group | Founder, SIP Foundation | Biomedical Engineer & AERB-Certified RSO",
    description:
      "Biomedical engineer, AERB-certified Radiation Safety Officer (RSO), and multi-sector entrepreneur leading ISOMAX (Isotope Imaging Pvt. Ltd.), ISOMAX Masterbatches™, and SIP Foundation (Science of Inner Peace).",
    homeLocation: {
      "@type": "Place",
      name: "Delhi–NCR, India",
    },
    knowsAbout: [
      "Nuclear Medicine",
      "PET/CT & SPECT/CT",
      "Radiation Safety",
      "Radioactive Calibration Sources",
      "Polymer Masterbatches",
      "Non-Woven Extrusion",
      "Biomedical Engineering",
      "Inner Peace & Santmat Philosophy",
    ],
    worksFor: [
      { "@id": `${siteUrl}/#org-isomax` },
      { "@id": `${siteUrl}/#org-masterbatches` },
      { "@id": `${siteUrl}/#org-sip` },
    ],
    founder: [
      { "@id": `${siteUrl}/#org-isomax` },
      { "@id": `${siteUrl}/#org-masterbatches` },
      { "@id": `${siteUrl}/#org-sip` },
    ],
    sameAs: [
      "https://www.linkedin.com/in/sudhir-verma-9a946b17",
      "https://isotopeimaging.com/",
      "https://isomaxmb.com/",
      "https://sipfoundation.org/",
    ],
  };
}

export function getIsomaxSchema(): JsonLdNode {
  const siteUrl = getSiteUrl();

  return {
    "@type": "Organization",
    "@id": `${siteUrl}/#org-isomax`,
    name: "ISOMAX — Isotope Imaging Pvt. Ltd.",
    legalName: "ISOTOPE IMAGING PRIVATE LIMITED",
    url: "https://isotopeimaging.com/",
    logo: `${siteUrl}/assets/logos/isomax-logo-light.png`,
    foundingDate: "2021-07-02",
    description:
      "AERB-authorized, ISO 13485:2016-, CE-, and CDSCO-compliant nuclear medicine ecosystem serving 150+ hospital networks across India and international markets.",
    email: "support@isotopeimaging.com",
    telephone: "+91-85120-86086",
    identifier: [
      { "@type": "PropertyValue", name: "CIN", value: "U51909DL2021PTC383156" },
      { "@type": "PropertyValue", name: "GSTIN", value: "07AAGCI2163P1Z7" },
      { "@type": "PropertyValue", name: "AERB Institute No.", value: "DL-101166" },
      { "@type": "PropertyValue", name: "IEC", value: "AAGCI2163P" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "13B, Metro Station Pillar No. 539, DLF Industrial Area, Near NHPC Chowk, Sector 32",
      addressLocality: "Faridabad",
      addressRegion: "Haryana",
      postalCode: "121003",
      addressCountry: "IN",
    },
    founder: { "@id": `${siteUrl}/#person` },
    sameAs: [
      "https://isotopeimaging.com/",
      "https://www.linkedin.com/company/isotope-imaging",
    ],
  };
}

export function getMasterbatchesSchema(): JsonLdNode {
  const siteUrl = getSiteUrl();

  return {
    "@type": "Organization",
    "@id": `${siteUrl}/#org-masterbatches`,
    name: "ISOMAX Masterbatches™",
    url: "https://isomaxmb.com/",
    logo: `${siteUrl}/assets/logos/isomaxmb-logo.jpg`,
    description:
      "24,000 MTPA polymer and non-woven fabric masterbatch venture in North India in strategic partnership with R.S. PolyTech India (RSPTI Masterbatches, Bhiwadi).",
    email: "support@isomaxmb.com",
    telephone: "+91-85120-86086",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "H-390, RIICO Industrial Area, Khushkhera, Bhiwadi, Tehsil Tijara",
      addressLocality: "Alwar",
      addressRegion: "Rajasthan",
      postalCode: "301707",
      addressCountry: "IN",
    },
    parentOrganization: { "@id": `${siteUrl}/#org-isomax` },
    founder: { "@id": `${siteUrl}/#person` },
    sameAs: ["https://isomaxmb.com/"],
  };
}

export function getSipSchema(): JsonLdNode {
  const siteUrl = getSiteUrl();

  return {
    "@type": "Organization",
    "@id": `${siteUrl}/#org-sip`,
    name: "SIP Foundation (Science of Inner Peace)",
    alternateName: "Science of Inner Peace",
    url: "https://sipfoundation.org/",
    logo: `${siteUrl}/assets/logos/sip-logo.jpg`,
    foundingDate: "2024",
    description:
      "Philanthropic foundation uniting Santmat wisdom and rational inquiry with humanitarian service including Seva meal outreach, medical camps, and youth empowerment.",
    telephone: "+91-93057-22257",
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    founder: { "@id": `${siteUrl}/#person` },
    sameAs: [
      "https://sipfoundation.org/",
      "https://www.youtube.com/@ScienceofInnerPeace",
      "https://www.instagram.com/science.of.inner.peace",
      "https://www.linkedin.com/company/sip-foundation-science-of-inner-peace/home/",
    ],
  };
}

export function getPortfolioJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      getPersonSchema(),
      getIsomaxSchema(),
      getMasterbatchesSchema(),
      getSipSchema(),
    ],
  };
}
