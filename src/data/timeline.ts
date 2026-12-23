import type {
  EducationEntry,
  TestimonialEntry,
  TimelineEntry,
} from "./types";

export const CAREER_TIMELINE: TimelineEntry[] = [
  {
    id: "sip-founder",
    period: { en: "2024 – Present", hi: "2024 – वर्तमान" },
    startYear: 2024,
    endYear: "present",
    role: { en: "Founder", hi: "संस्थापक" },
    organization: "SIP Foundation (Science of Inner Peace)",
    location: "New Delhi, India",
    venture: "sip",
    summary: {
      en: "Established SIP Foundation to unite Santmat wisdom and rational inquiry with humanitarian service including meal Seva, medical camps, and youth empowerment.",
      hi: "संतमत ज्ञान और तार्किक चिंतन को भोजन सेवा, चिकित्सा शिविरों और युवा सशक्तिकरण से जोड़ने हेतु नई दिल्ली में SIP फ़ाउंडेशन की स्थापना की।",
    },
    status: "verified",
    verificationNote: "Live verified on sipfoundation.org/about.",
  },
  {
    id: "isomax-ceo",
    period: {
      en: "2021 – Present (MCA Inc.)",
      hi: "2021 – वर्तमान (MCA निगमन)",
    },
    startYear: 2021,
    endYear: "present",
    role: { en: "Founder & CEO", hi: "संस्थापक एवं सीईओ" },
    organization: "ISOMAX Group (Isotope Imaging Pvt. Ltd. & ISOMAX Masterbatches™)",
    location: "Faridabad / Delhi NCR & Bhiwadi",
    venture: "isomax",
    summary: {
      en: "Leads an AERB-authorized, ISO 13485:2016-, CE-, and CDSCO-compliant nuclear medicine ecosystem serving 150+ hospital networks, plus the 24,000 MTPA ISOMAX Masterbatches™ venture in partnership with RSPTI.",
      hi: "150+ अस्पताल नेटवर्क को सेवा देने वाले AERB-अधिकृत न्यूक्लियर मेडिसिन इकोसिस्टम और RSPTI साझेदारी में 24,000 MTPA ISOMAX Masterbatches™ उद्यम का नेतृत्व।",
    },
    highlights: [
      {
        en: "ISOTOPE IMAGING PRIVATE LIMITED incorporated 2 July 2021 (CIN U51909DL2021PTC383156)",
        hi: "2 जुलाई 2021 को MCA निगमित (CIN U51909DL2021PTC383156)",
      },
      {
        en: "53 named Indian hospital & oncology institutions verified live",
        hi: "53 नामित भारतीय अस्पताल एवं कैंसर संस्थान लाइव सत्यापित",
      },
    ],
    status: "verified",
    verificationNote:
      "Role and July 2021 incorporation are live/MCA verified; earlier Aug 2018 CEO start is tracked separately as pending_review.",
  },
  {
    id: "isomax-pre-inc",
    period: { en: "Aug 2018 – Jul 2021", hi: "अगस्त 2018 – जुलाई 2021" },
    startYear: 2018,
    endYear: 2021,
    role: {
      en: "Founder & CEO (Early Brand Stage — Review)",
      hi: "संस्थापक एवं सीईओ (प्रारंभिक चरण — समीक्षा)",
    },
    organization: "ISOMAX Group",
    location: "Delhi NCR, India",
    venture: "isomax",
    summary: {
      en: "Brief notes brand start / CEO tenure beginning Aug 2018 (and brand origin 2016) prior to July 2021 Private Limited incorporation.",
      hi: "संक्षिप्त विवरण में जुलाई 2021 निगमन से पूर्व अगस्त 2018 (व 2016) से कार्यकाल दर्ज है।",
    },
    status: "pending_review",
    verificationNote: "Verify exact founding/start year on LinkedIn & with Sudhir Verma.",
  },
  {
    id: "nms-india",
    period: { en: "Aug 2018 – Present", hi: "अगस्त 2018 – वर्तमान" },
    startYear: 2018,
    endYear: "present",
    role: { en: "Co-Founder & Co-Owner", hi: "सह-संस्थापक एवं सह-स्वामी" },
    organization: "NMS India Pvt. Ltd.",
    location: "Faridabad / Delhi NCR",
    venture: "personal",
    summary: {
      en: "Nuclear Medsystems India Pvt. Ltd. operates in Faridabad/Delhi NCR within the same sector; direct ownership link and milestones await confirmation.",
      hi: "Nuclear Medsystems India Pvt. Ltd. समान क्षेत्र में कार्यरत है; प्रत्यक्ष संबद्धता व उपलब्धियाँ पुष्टि हेतु लंबित हैं।",
    },
    status: "pending_review",
    verificationNote: "Brief Only — confirm exact role, CIN, website & 2–3 milestones.",
  },
  {
    id: "ge-healthcare",
    period: { en: "Nov 2011 – Aug 2018", hi: "नवंबर 2011 – अगस्त 2018" },
    startYear: 2011,
    endYear: 2018,
    role: {
      en: "Project & Service (Molecular Imaging & CT)",
      hi: "प्रोजेक्ट एवं सर्विस (मॉलिक्यूलर इमेजिंग व CT)",
    },
    organization: "GE HealthCare",
    location: "India",
    venture: "personal",
    summary: {
      en: "Nearly seven years in Molecular Imaging & CT (MICT) engineering, project execution, and customer service excellence.",
      hi: "मॉलिक्यूलर इमेजिंग एवं CT (MICT) इंजीनियरिंग, परियोजना संचालन और ग्राहक सेवा में लगभग सात वर्षों का अनुभव।",
    },
    status: "pending_review",
    verificationNote: "Brief Only — verify exact dates & highlights on LinkedIn (HTTP 999 gated).",
  },
  {
    id: "toshiba-medical",
    period: { en: "Jun 2010 – Nov 2011", hi: "जून 2010 – नवंबर 2011" },
    startYear: 2010,
    endYear: 2011,
    role: {
      en: "Service Application Specialist",
      hi: "सर्विस एप्लिकेशन स्पेशलिस्ट",
    },
    organization: "Toshiba America Medical Systems",
    location: "India",
    venture: "personal",
    summary: {
      en: "Early career technical and clinical applications foundation in diagnostic medical imaging.",
      hi: "डायग्नोस्टिक मेडिकल इमेजिंग में प्रारंभिक तकनीकी एवं क्लिनिकल एप्लिकेशन नींव।",
    },
    status: "pending_review",
    verificationNote: "Brief Only — verify exact dates on LinkedIn (HTTP 999 gated).",
  },
];

export const EDUCATION_AND_CERTS: EducationEntry[] = [
  {
    id: "ge-crotonville-ldp",
    type: "executive",
    institution: "GE Crotonville",
    credential: {
      en: "Leadership Development Program",
      hi: "लीडरशिप डेवलपमेंट प्रोग्राम",
    },
    period: "Aug 2017",
    status: "pending_review",
    verificationNote: "Brief Only — confirm exact date on LinkedIn.",
  },
  {
    id: "ge-crotonville-cx",
    type: "executive",
    institution: "GE Crotonville",
    credential: {
      en: "Designing Customer Experience",
      hi: "डिज़ाइनिंग कस्टमर एक्सपीरियंस",
    },
    period: "2016",
    status: "pending_review",
    verificationNote: "Brief Only — confirm exact date on LinkedIn.",
  },
  {
    id: "ge-crotonville-fol",
    type: "executive",
    institution: "GE Crotonville",
    credential: {
      en: "Foundations of Leadership",
      hi: "फ़ाउंडेशन्स ऑफ़ लीडरशिप",
    },
    period: "Jul 2015",
    status: "pending_review",
    verificationNote: "Brief Only — confirm exact date on LinkedIn.",
  },
  {
    id: "aerb-rso",
    type: "certification",
    institution: "Atomic Energy Regulatory Board (AERB)",
    credential: {
      en: "Radiation Safety Officer (RSO)",
      hi: "रेडिएशन सेफ़्टी ऑफ़िसर (RSO)",
    },
    period: "Jul 2013",
    location: "India",
    status: "pending_review",
    verificationNote: "RSO role confirmed live; exact Jul 2013 issue date pending LinkedIn check.",
  },
  {
    id: "ge-mict-training",
    type: "certification",
    institution: "GE HealthCare",
    credential: {
      en: "Technical Training: Molecular Imaging & CT",
      hi: "तकनीकी प्रशिक्षण: मॉलिक्यूलर इमेजिंग एवं CT",
    },
    period: "Apr 2013",
    status: "pending_review",
    verificationNote: "Brief Only — confirm exact date on LinkedIn.",
  },
  {
    id: "iit-delhi-pmp",
    type: "executive",
    institution: "IIT Delhi",
    credential: {
      en: "Project Management Program (PMP)",
      hi: "प्रोजेक्ट मैनेजमेंट प्रोग्राम (PMP)",
    },
    period: "2012 – 2013",
    location: "New Delhi",
    status: "pending_review",
    verificationNote: "Brief Only — confirm exact dates on LinkedIn.",
  },
  {
    id: "symbiosis-mba",
    type: "degree",
    institution: "Symbiosis International University",
    credential: {
      en: "MBA (PGDBA — Marketing & Operations)",
      hi: "MBA (PGDBA — मार्केटिंग एवं ऑपरेशंस)",
    },
    period: "2009 – 2011",
    location: "Pune",
    status: "pending_review",
    verificationNote: "Brief Only — confirm exact dates on LinkedIn.",
  },
  {
    id: "dcrust-be",
    type: "degree",
    institution: "DCRUST, Murthal",
    credential: {
      en: "B.E. in Medical Electronics (Biomedical Engineering)",
      hi: "बी.ई. मेडिकल इलेक्ट्रॉनिक्स (बायोमेडिकल इंजीनियरिंग)",
    },
    period: "2005 – 2009",
    location: "Murthal, Haryana",
    status: "pending_review",
    verificationNote: "Brief Only — confirm exact dates on LinkedIn.",
  },
];

export const TESTIMONIALS: TestimonialEntry[] = [
  {
    id: "leroy-rebello",
    quote:
      "He is a very hardworking and honest person He has a very good knowledge . I highly recommend him",
    author: "Leroy Rebello",
    source: "LinkedIn",
    status: "pending_review",
    verificationNote: "Brief Only — verify verbatim quote & author role on LinkedIn.",
  },
];
