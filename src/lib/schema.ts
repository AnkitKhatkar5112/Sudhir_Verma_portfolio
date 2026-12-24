const DEFAULT_SITE_URL = "https://sudhirverma.vercel.app";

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

export function getWebSiteSchema(): JsonLdNode {
  const siteUrl = getSiteUrl();

  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: "Sudhir Verma — ISOMAX Group & SIP Foundation",
    description:
      "Official executive portfolio of Sudhir Verma — Founder & CEO of ISOMAX Group, Founder of SIP Foundation, Biomedical Engineer & AERB-certified RSO.",
    inLanguage: ["en-IN", "hi-IN"],
    publisher: { "@id": `${siteUrl}/#person` },
    about: { "@id": `${siteUrl}/#person` },
  };
}

export function getProfilePageSchema(): JsonLdNode {
  const siteUrl = getSiteUrl();

  return {
    "@type": "ProfilePage",
    "@id": `${siteUrl}/#profilepage`,
    url: siteUrl,
    name: "Sudhir Verma — ISOMAX Group & SIP Foundation",
    isPartOf: { "@id": `${siteUrl}/#website` },
    mainEntity: { "@id": `${siteUrl}/#person` },
    about: { "@id": `${siteUrl}/#person` },
    inLanguage: ["en-IN", "hi-IN"],
    dateModified: "2026-12-24",
  };
}

export function getPersonSchema(): JsonLdNode {
  const siteUrl = getSiteUrl();

  return {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Sudhir Verma",
    alternateName: ["सुधीर वर्मा"],
    url: siteUrl,
    image: `${siteUrl}/assets/portrait/ceo-sudhir-verma.jpg`,
    jobTitle:
      "Founder & CEO, ISOMAX Group | Founder, SIP Foundation | Biomedical Engineer & AERB-Certified RSO",
    hasOccupation: [
      {
        "@type": "Occupation",
        name: "Founder & Chief Executive Officer",
      },
      {
        "@type": "Occupation",
        name: "Biomedical Engineer & Radiation Safety Officer (RSO)",
      },
    ],
    description:
      "Biomedical engineer, AERB-certified Radiation Safety Officer (RSO), and multi-sector entrepreneur leading ISOMAX (Isotope Imaging Pvt. Ltd.), ISOMAX Masterbatches™, and SIP Foundation (Science of Inner Peace).",
    nationality: {
      "@type": "Country",
      name: "India",
    },
    knowsLanguage: ["English", "Hindi"],
    homeLocation: {
      "@type": "Place",
      name: "Delhi–NCR, India",
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Deenbandhu Chhotu Ram University of Science and Technology (DCRUST), Murthal",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Symbiosis International University, Pune",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Indian Institute of Technology Delhi (IIT Delhi)",
      },
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Radiation Safety Officer (RSO) License",
        credentialCategory: "license",
        recognizedBy: {
          "@type": "Organization",
          name: "Atomic Energy Regulatory Board (AERB), India",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Project Management Program (PMP)",
        recognizedBy: {
          "@type": "CollegeOrUniversity",
          name: "IIT Delhi",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Leadership Development Program",
        recognizedBy: {
          "@type": "Organization",
          name: "GE Crotonville",
        },
      },
    ],
    knowsAbout: [
      "Nuclear Medicine",
      "PET/CT & SPECT/CT",
      "Radiation Safety & AERB Compliance",
      "Radioactive Calibration Sources",
      "NEMA Quality Assurance",
      "Wireless Gamma Probes",
      "Polymer Masterbatches",
      "Non-Woven Extrusion",
      "Biomedical Engineering",
      "Inner Peace & Santmat Philosophy",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "support@isotopeimaging.com",
        telephone: "+91-85120-86086",
        areaServed: ["IN", "TR", "DE"],
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "support@isomaxmb.com",
        telephone: "+91-85120-86086",
        areaServed: "Worldwide",
        availableLanguage: ["English", "Hindi"],
      },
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
      "https://in.linkedin.com/in/sudhir-verma-9a946b17",
      "https://isotopeimaging.com/",
      "https://isomaxmb.com/",
      "https://sipfoundation.org/",
      "https://www.youtube.com/@ScienceofInnerPeace",
      "https://www.instagram.com/science.of.inner.peace",
    ],
  };
}

export function getIsomaxSchema(): JsonLdNode {
  const siteUrl = getSiteUrl();

  return {
    "@type": ["Organization", "MedicalBusiness"],
    "@id": `${siteUrl}/#org-isomax`,
    name: "ISOMAX — Isotope Imaging Pvt. Ltd.",
    legalName: "ISOTOPE IMAGING PRIVATE LIMITED",
    url: "https://isotopeimaging.com/",
    logo: `${siteUrl}/assets/logos/isomax-logo-light.png`,
    foundingDate: "2021-07-02",
    description:
      "AERB-authorized (DL-101166), ISO 13485:2016-, CE-, and CDSCO-compliant nuclear medicine ecosystem serving 150+ hospital networks across India and international markets.",
    email: "support@isotopeimaging.com",
    telephone: "+91-85120-86086",
    areaServed: ["IN", "TR", "DE"],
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
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "support@isotopeimaging.com",
      telephone: "+91-85120-86086",
      availableLanguage: ["English", "Hindi"],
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
    areaServed: "Worldwide",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "H-390, RIICO Industrial Area, Khushkhera, Bhiwadi, Tehsil Tijara",
      addressLocality: "Alwar",
      addressRegion: "Rajasthan",
      postalCode: "301707",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "support@isomaxmb.com",
      telephone: "+91-85120-86086",
      availableLanguage: ["English", "Hindi"],
    },
    parentOrganization: { "@id": `${siteUrl}/#org-isomax` },
    founder: { "@id": `${siteUrl}/#person` },
    sameAs: ["https://isomaxmb.com/"],
  };
}

export function getSipSchema(): JsonLdNode {
  const siteUrl = getSiteUrl();

  return {
    "@type": "NGO",
    "@id": `${siteUrl}/#org-sip`,
    name: "SIP Foundation (Science of Inner Peace)",
    alternateName: "Science of Inner Peace",
    url: "https://sipfoundation.org/",
    logo: `${siteUrl}/assets/logos/sip-logo.jpg`,
    foundingDate: "2024",
    description:
      "New Delhi foundation uniting Santmat wisdom and rational inquiry with humanitarian service including Seva meal outreach, medical camps, and youth empowerment.",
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
      getWebSiteSchema(),
      getProfilePageSchema(),
      getPersonSchema(),
      getIsomaxSchema(),
      getMasterbatchesSchema(),
      getSipSchema(),
    ],
  };
}
