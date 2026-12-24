import { getSiteUrl, type JsonLdNode } from "./schema";

export interface FaqEntry {
  id: string;
  question: string;
  questionHi: string;
  answer: string;
  answerHi: string;
}

/**
 * Single source of truth for BOTH the visible homepage FAQ accordion
 * and the FAQPage JSON-LD schema (keeps structured data 100% aligned
 * with visible on-page text for Google AI Overviews, Perplexity & Search).
 */
export const PORTFOLIO_FAQS: FaqEntry[] = [
  {
    id: "who-is-sudhir-verma",
    question: "Who is Sudhir Verma?",
    questionHi: "सुधीर वर्मा कौन हैं?",
    answer:
      "Sudhir Verma is a biomedical engineer, AERB-certified Radiation Safety Officer (RSO), and entrepreneur based in Delhi–NCR, India. He is the Founder & CEO of ISOMAX Group (Isotope Imaging Pvt. Ltd. and ISOMAX Masterbatches™) and Founder of SIP Foundation (Science of Inner Peace), with over 15 years of experience in medical imaging and industrial leadership.",
    answerHi:
      "सुधीर वर्मा दिल्ली–एनसीआर, भारत में स्थित एक बायोमेडिकल इंजीनियर, AERB-प्रमाणित रेडिएशन सेफ़्टी ऑफ़िसर (RSO) और उद्यमी हैं। वे ISOMAX ग्रुप (Isotope Imaging Pvt. Ltd. व ISOMAX Masterbatches™) के संस्थापक एवं सीईओ तथा SIP फ़ाउंडेशन (Science of Inner Peace) के संस्थापक हैं।",
  },
  {
    id: "what-is-isomax",
    question: "What does ISOMAX (Isotope Imaging Pvt. Ltd.) do?",
    questionHi: "ISOMAX (Isotope Imaging Pvt. Ltd.) क्या करती है?",
    answer:
      "ISOMAX (Isotope Imaging Pvt. Ltd., incorporated July 2021, CIN U51909DL2021PTC383156) provides nuclear medicine equipment, PICORAD radioactive calibration sources, wireless gamma probes, NEMA QA testing, turnkey PET/CT and SPECT/CT relocations, and AERB-compliant source disposal for 150+ hospital networks across India and international markets.",
    answerHi:
      "ISOMAX (Isotope Imaging Pvt. Ltd., निगमन जुलाई 2021, CIN U51909DL2021PTC383156) भारत और अंतरराष्ट्रीय बाज़ारों में 150+ अस्पताल नेटवर्क को न्यूक्लियर मेडिसिन उपकरण, PICORAD कैलिब्रेशन स्रोत, वायरलेस गामा प्रोब, NEMA QA परीक्षण, PET/CT व SPECT/CT रीलोकेशन और AERB-अनुपालक निपटान सेवाएँ प्रदान करती है।",
  },
  {
    id: "is-isomax-certified",
    question: "What regulatory authorizations and certifications does ISOMAX hold?",
    questionHi: "ISOMAX के पास कौन से नियामक प्रमाणन हैं?",
    answer:
      "ISOMAX operates as an AERB-authorized institution (Institute No. DL-101166) and is ISO 13485:2016-, CE-, and CDSCO-compliant, with active GSTIN (07AAGCI2163P1Z7), DGFT Import Export Code (AAGCI2163P), and GeM Portal registration.",
    answerHi:
      "ISOMAX एक AERB-अधिकृत संस्थान (संस्थान सं. DL-101166) है और ISO 13485:2016, CE तथा CDSCO अनुपालक है। इसके पास सक्रिय GSTIN (07AAGCI2163P1Z7), IEC (AAGCI2163P) और GeM पोर्टल पंजीकरण है।",
  },
  {
    id: "what-is-masterbatches",
    question: "Where is ISOMAX Masterbatches™ manufactured and what is its capacity?",
    questionHi: "ISOMAX Masterbatches™ का निर्माण कहाँ होता है और इसकी क्षमता क्या है?",
    answer:
      "ISOMAX Masterbatches™ is manufactured in Khushkhera, Bhiwadi (Rajasthan) in strategic partnership with R.S. PolyTech India (RSPTI Masterbatches, Units I & II), delivering 24,000 MTPA twin-screw compounding capacity for medical non-wovens, UV films, and compostable bio-polymers.",
    answerHi:
      "ISOMAX Masterbatches™ का निर्माण खुशखेड़ा, भिवाड़ी (राजस्थान) में R.S. PolyTech India (RSPTI Masterbatches, यूनिट I एवं II) के साथ साझेदारी में किया जाता है, जिसकी क्षमता मेडिकल नॉन-वोवन, UV फ़िल्म और कम्पोस्टेबल बायो-पॉलिमर के लिए 24,000 MTPA है।",
  },
  {
    id: "what-is-sip-foundation",
    question: "What is SIP Foundation (Science of Inner Peace)?",
    questionHi: "SIP फ़ाउंडेशन (Science of Inner Peace) क्या है?",
    answer:
      "Founded by Sudhir Verma in New Delhi in 2024, SIP Foundation pairs Santmat philosophy and rational inquiry with humanitarian work including free meal drives (Seva), community medical camps, and youth character mentorship, alongside bilingual educational discourses on @ScienceofInnerPeace.",
    answerHi:
      "2024 में सुधीर वर्मा द्वारा नई दिल्ली में स्थापित SIP फ़ाउंडेशन संतमत चिंतन और तार्किक समझ को निःशुल्क भोजन सेवा, सामुदायिक चिकित्सा शिविर, युवा चरित्र मार्गदर्शन और @ScienceofInnerPeace पर द्विभाषी संवाद से जोड़ता है।",
  },
  {
    id: "how-to-contact",
    question: "How can hospitals, polymer buyers, or organizations contact Sudhir Verma?",
    questionHi: "अस्पताल, पॉलिमर खरीदार या संस्थान सुधीर वर्मा से कैसे संपर्क कर सकते हैं?",
    answer:
      "Hospital and nuclear medicine inquiries route to support@isotopeimaging.com or +91 85120 86086; polymer masterbatch RFQs route to support@isomaxmb.com (CC: isomaxofficial@gmail.com); SIP Foundation inquiries reach +91 93057 22257 or sipfoundation.org. Sudhir Verma's official LinkedIn profile is linkedin.com/in/sudhir-verma-9a946b17.",
    answerHi:
      "अस्पताल व न्यूक्लियर मेडिसिन पूछताछ हेतु support@isotopeimaging.com या +91 85120 86086; पॉलिमर मास्टरबैच RFQ हेतु support@isomaxmb.com (CC: isomaxofficial@gmail.com); तथा SIP फ़ाउंडेशन हेतु +91 93057 22257 या sipfoundation.org पर संपर्क करें।",
  },
];

/**
 * Safely escapes '<' inside JSON-LD script tags to prevent closing-tag injection.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
): JsonLdNode {
  const siteUrl = getSiteUrl();
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? siteUrl : `${siteUrl}${item.path}`,
    })),
  };
}

export function getFaqSchema(): JsonLdNode {
  const siteUrl = getSiteUrl();
  return {
    "@type": "FAQPage",
    "@id": `${siteUrl}/#faq`,
    mainEntity: PORTFOLIO_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getSubpageJsonLd(options: {
  path: string;
  title: string;
  description: string;
  pageType?: "WebPage" | "ContactPage" | "CollectionPage" | "AboutPage";
  breadcrumbs: Array<{ name: string; path: string }>;
  extraNodes?: JsonLdNode[];
}) {
  const siteUrl = getSiteUrl();
  const url = options.path === "/" ? siteUrl : `${siteUrl}${options.path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": options.pageType ?? "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: options.title,
        description: options.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#person` },
        inLanguage: ["en-IN", "hi-IN"],
      },
      getBreadcrumbSchema(options.breadcrumbs),
      ...(options.extraNodes ?? []),
    ],
  };
}
