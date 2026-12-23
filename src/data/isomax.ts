import type {
  BiText,
  CertificationBadge,
  DeckSlide,
  InventoryUnit,
  PdfCatalogue,
  PicoradCategoryRow,
  ProductSpecRow,
  ServicePillar,
} from "./types";

export const ISOMAX_OVERVIEW = {
  id: "isomax",
  name: "ISOMAX",
  legalName: "ISOTOPE IMAGING PRIVATE LIMITED",
  shortName: "Isotope Imaging",
  website: "https://isotopeimaging.com/",
  logoLight: "/assets/logos/isomax-logo-light.png",
  logoDark: "/assets/logos/isomax-logo-dark.png",
  icon: "/assets/logos/isomax-icon.png",
  heroImage: "/assets/custom/venture-isomax.jpg",
  taglines: [
    {
      en: "Nuclear medicine, end to end connected.",
      hi: "न्यूक्लियर मेडिसिन, शुरू से अंत तक जुड़ा हुआ।",
    },
    {
      en: "Precision in Products. Confidence in Compliance. Excellence in Service.",
      hi: "उत्पादों में सटीकता। अनुपालन में विश्वास। सेवा में उत्कृष्टता।",
    },
    {
      en: "Delivering Solutions. Enabling Better Care.",
      hi: "समाधान प्रदान करना। बेहतर देखभाल को सक्षम बनाना।",
    },
  ] satisfies BiText[],
  summary: {
    en: "An AERB-authorized, ISO 13485:2016-, CE-, and CDSCO-compliant nuclear medicine ecosystem serving 150+ hospital networks across calibration sources, NEMA testing, wireless surgical probes, pre-owned PET/CT & SPECT/CT systems, turnkey relocations, and compliant radioactive source disposal.",
    hi: "AERB-अधिकृत, ISO 13485:2016, CE और CDSCO-अनुपालक न्यूक्लियर मेडिसिन इकोसिस्टम, जो कैलिब्रेशन स्रोत, NEMA परीक्षण, वायरलेस सर्जिकल प्रोब, प्री-ओन्ड PET/CT व SPECT/CT, टर्नकी रिलोकेशन और सुरक्षित स्रोत निपटान में 150+ अस्पताल नेटवर्क को सेवाएँ प्रदान करता है।",
  } satisfies BiText,
  founderLetterQuote: {
    en: "At ISOMAX, our journey has always been driven by innovation, integrity, and an unwavering commitment to excellence… Our goal is to revolutionize healthcare technology and bring advanced solutions to the forefront, empowering medical professionals with precision tools and reliable services.",
    hi: "ISOMAX में हमारी यात्रा हमेशा नवाचार, ईमानदारी और उत्कृष्टता के प्रति अटूट प्रतिबद्धता से प्रेरित रही है… हमारा लक्ष्य स्वास्थ्य तकनीक में क्रांति लाना और चिकित्सा विशेषज्ञों को सटीक उपकरण व विश्वसनीय सेवाएँ प्रदान करना है।",
  } satisfies BiText,
  founderLetterSource: "isotopeimaging.com/about",
  incorporatedDate: "2 July 2021",
  estDisplay: {
    en: "Est. 2021 (MCA Incorporated)",
    hi: "स्थापित 2021 (MCA निगमित)",
  } satisfies BiText,
} as const;

export const ISOMAX_METRICS = [
  {
    id: "uptime",
    value: "99.4%",
    label: { en: "Department Uptime", hi: "विभाग अपटाइम" },
    detail: { en: "Certified pre-owned scanners", hi: "प्रमाणित प्री-ओन्ड स्कैनर" },
  },
  {
    id: "market-capture",
    value: "60%",
    label: { en: "Market Capture", hi: "बाज़ार हिस्सेदारी" },
    detail: { en: "Claimed on /about", hi: "/about पर उल्लिखित" },
  },
  {
    id: "calibration-share",
    value: "40%+",
    label: { en: "Calibration Source Share", hi: "कैलिब्रेशन स्रोत हिस्सेदारी" },
    detail: { en: "India nuclear medicine", hi: "भारत न्यूक्लियर मेडिसिन" },
  },
  {
    id: "gantries",
    value: "150+",
    label: { en: "Gantries Tested & Qualified", hi: "परीक्षित व प्रमाणित गैंट्री" },
    detail: { en: "NEMA NU 1 & NU 2", hi: "NEMA NU 1 एवं NU 2" },
  },
  {
    id: "aerb-acceptance",
    value: "100%",
    label: { en: "AERB / e-LORA Acceptance", hi: "AERB / e-LORA स्वीकृति" },
    detail: { en: "Regulatory renewal rate", hi: "नियामक नवीनीकरण दर" },
  },
  {
    id: "relocations",
    value: "40+",
    label: { en: "PET/CT Relocations", hi: "PET/CT रिलोकेशन" },
    detail: { en: "Turnkey installations", hi: "टर्नकी इंस्टॉलेशन" },
  },
  {
    id: "shock-accidents",
    value: "0",
    label: { en: "Detector Shock Accidents", hi: "डिटेक्टर शॉक दुर्घटनाएँ" },
    detail: { en: "Zero-incident track record", hi: "शून्य-दुर्घटना रिकॉर्ड" },
  },
] as const;

export const ISOMAX_CERTIFICATIONS: CertificationBadge[] = [
  {
    id: "aerb",
    code: "AERB",
    name: { en: "AERB Approved", hi: "AERB अनुमोदित" },
    description: {
      en: "Atomic Energy Regulatory Board authorized (Institute No. DL-101166).",
      hi: "परमाणु ऊर्जा नियामक बोर्ड द्वारा अधिकृत (संस्थान सं. DL-101166)।",
    },
    status: "verified",
  },
  {
    id: "cdsco",
    code: "CDSCO",
    name: { en: "CDSCO Compliant", hi: "CDSCO अनुपालक" },
    description: {
      en: "Aligned with India's Central Drugs Standard Control Organisation medical device norms.",
      hi: "भारत के केंद्रीय औषधि मानक नियंत्रण संगठन के चिकित्सा उपकरण मानकों के अनुरूप।",
    },
    status: "verified",
  },
  {
    id: "iso13485",
    code: "ISO 13485:2016",
    name: { en: "ISO 13485:2016 Certified", hi: "ISO 13485:2016 प्रमाणित" },
    description: {
      en: "Quality Management System certified for medical devices and regulatory services.",
      hi: "चिकित्सा उपकरणों एवं नियामक सेवाओं हेतु प्रमाणित गुणवत्ता प्रबंधन प्रणाली।",
    },
    status: "verified",
  },
  {
    id: "ce",
    code: "CE",
    name: { en: "CE Certified", hi: "CE प्रमाणित" },
    description: {
      en: "European conformity standards across partner medical imaging technologies.",
      hi: "भागीदार मेडिकल इमेजिंग तकनीकों में यूरोपीय अनुरूपता मानक।",
    },
    status: "verified",
  },
];

export const PICORAD_SUMMARY_TABLE: PicoradCategoryRow[] = [
  {
    id: "phantoms",
    category: { en: "Phantoms", hi: "फ़ैंटम" },
    models: 12,
    isotopes: "Ge-68",
    highlights: {
      en: "Uniformity, flood & PET/CT calibration phantoms",
      hi: "यूनिफ़ॉर्मिटी, फ़्लड और PET/CT कैलिब्रेशन फ़ैंटम",
    },
  },
  {
    id: "line-sources",
    category: { en: "Line Sources", hi: "लाइन सोर्स" },
    models: 9,
    isotopes: "Ge-68 / Co-57",
    highlights: {
      en: "Laser-welded stainless steel, ±5% uniformity",
      hi: "लेज़र-वेल्डेड स्टेनलेस स्टील, ±5% एकरूपता",
    },
  },
  {
    id: "dose-calibrator",
    category: { en: "Dose Calibrator Sources", hi: "डोज़ कैलिब्रेटर स्रोत" },
    models: 10,
    isotopes: "Co-57 · Cs-137 · Ba-133 · Ge-68",
    highlights: {
      en: "Reference standards for daily constancy & linearity",
      hi: "दैनिक स्थिरता व लीनियरिटी हेतु मानक संदर्भ",
    },
  },
  {
    id: "spot-markers",
    category: { en: "Spot Markers", hi: "स्पॉट मार्कर" },
    models: 15,
    isotopes: "Co-57 · Ba-133",
    highlights: {
      en: "Anatomical localization markers for gamma imaging",
      hi: "गामा इमेजिंग हेतु एनाटॉमिकल लोकेलाइज़ेशन मार्कर",
    },
  },
  {
    id: "rod-sources",
    category: { en: "Rod Sources", hi: "रॉड सोर्स" },
    models: 16,
    isotopes: "Ge-68 · Cs-137 · Co-57",
    highlights: {
      en: "76 mm & 127 mm NIST-traceable reference rods",
      hi: "76 मिमी व 127 मिमी NIST-ट्रेसेबल संदर्भ रॉड",
    },
  },
  {
    id: "pen-markers",
    category: { en: "Pen Point Markers", hi: "पेन पॉइंट मार्कर" },
    models: 6,
    isotopes: "Co-57",
    highlights: {
      en: "Precision handheld anatomical marking pens",
      hi: "सटीक हैंडहेल्ड एनाटॉमिकल मार्किंग पेन",
    },
  },
];

export const PICORAD_TOTAL_MODELS = PICORAD_SUMMARY_TABLE.reduce(
  (sum, r) => sum + r.models,
  0
); // 68

export const NEMA_REFERENCE_SITES = [
  "Kasturba Hospital, Manipal",
  "Aster DM Healthcare, Kochi (Unit I)",
  "Aster DM Healthcare, Kochi (Unit II)",
  "KIMS Healthcare, Trivandrum",
  "Manglam Diagnostics, Hisar",
  "Sum Ultimate Medicare, Bhubaneshwar",
  "Nueclear Healthcare, Vellore",
  "Nueclear Healthcare, Vashi",
  "Omega Group, Guntur",
] as const;

export const CRYSTAL_GAMMA_PROBE_SPECS: ProductSpecRow[] = [
  { label: { en: "Article Number", hi: "आर्टिकल संख्या" }, value: "#200103" },
  {
    label: { en: "Manufacturer", hi: "निर्माता" },
    value: "Crystal Photonics GmbH (Germany)",
  },
  { label: { en: "Scintillator Crystal", hi: "सिंटिलेटर क्रिस्टल" }, value: "GAGG:Ce" },
  {
    label: { en: "Dual-Isotope Mode", hi: "डुअल-आइसोटोप मोड" },
    value: "Simultaneous ¹²⁵I + ⁹⁹ᵐTc",
  },
  {
    label: { en: "Sensitivity", hi: "संवेदनशीलता" },
    value: "> 25,000 cps/MBq",
  },
  {
    label: { en: "Energy Range", hi: "ऊर्जा सीमा" },
    value: "20 – 600 keV",
  },
  {
    label: { en: "Energy Resolution", hi: "ऊर्जा रिज़ॉल्यूशन" },
    value: "< 15 keV FWHM",
  },
  {
    label: { en: "Side Shielding (140 keV)", hi: "साइड शील्डिंग (140 keV)" },
    value: "99.9%",
  },
  {
    label: { en: "Field of View", hi: "फ़ील्ड ऑफ़ व्यू" },
    value: "45°",
  },
  {
    label: { en: "Dimensions & Weight", hi: "आकार एवं वज़न" },
    value: "240 × 23 mm · 210 g",
  },
  {
    label: { en: "Detector Head Diameter", hi: "डिटेक्टर हेड व्यास" },
    value: "15 mm (factory spec table)",
    note: "Product hero card badge shows 12mm/14mm tip; factory spec table specifies 15 mm.",
  },
  {
    label: { en: "Wireless Link", hi: "वायरलेस कनेक्टिविटी" },
    value: "10 m Bluetooth",
  },
  {
    label: { en: "Battery Runtime", hi: "बैटरी क्षमता" },
    value: "≤ 12 hours (CR123A)",
    note: "Product hero card badge shows 15h+; factory spec table specifies up to 12 hours (CR123A).",
  },
  {
    label: { en: "Available Formats (5)", hi: "उपलब्ध प्रारूप (5)" },
    value: "Straight · Angled · Midi · Laparoscopic · Robotic Drop-In (Autoclave-safe)",
  },
];

export const ISOMAX_PILLARS: ServicePillar[] = [
  {
    id: "calibration-sources",
    slug: "calibration-sources",
    index: "01",
    title: {
      en: "Radioactive Calibration Sources",
      hi: "रेडियोएक्टिव कैलिब्रेशन स्रोत",
    },
    shortTitle: { en: "Calibration Sources", hi: "कैलिब्रेशन स्रोत" },
    partner: "ISOMAX + PICORAD (Istanbul, Turkey)",
    summary: {
      en: "68 NIST-traceable models across 6 categories with UN2910/UN2915 Type «A» transport and one-for-one safe disposal support.",
      hi: "6 श्रेणियों में 68 NIST-ट्रेसेबल मॉडल, UN2910/UN2915 टाइप «A» परिवहन और वन-फ़ॉर-वन सुरक्षित निपटान सुविधा के साथ।",
    },
    image: "/assets/isomax/calibration-phantom-and-line-source.png",
    highlights: [
      { en: "68 models across Phantoms, Line, Dose Calibrator, Spot, Rod & Pen Markers", hi: "फ़ैंटम, लाइन, डोज़ कैलिब्रेटर, स्पॉट, रॉड और पेन मार्कर में 68 मॉडल" },
      { en: "Laser-welded stainless steel line sources (±5% uniformity)", hi: "लेज़र-वेल्डेड स्टेनलेस स्टील लाइन सोर्स (±5% एकरूपता)" },
      { en: "Type «A» UN2910/UN2915 compliant global shipping", hi: "टाइप «A» UN2910/UN2915 अनुपालक वैश्विक शिपिंग" },
    ],
    catalogueId: "picorad-catalogue",
    status: "verified",
  },
  {
    id: "nema-testing",
    slug: "nema-testing",
    index: "02",
    title: {
      en: "NEMA NU 1 & NU 2 Performance Testing",
      hi: "NEMA NU 1 एवं NU 2 प्रदर्शन परीक्षण",
    },
    shortTitle: { en: "NEMA QA Testing", hi: "NEMA QA परीक्षण" },
    summary: {
      en: "Vendor-agnostic acceptance & mandatory 5-year AERB e-LORA renewal testing for GE, Siemens, Philips, and United Imaging scanners.",
      hi: "GE, Siemens, Philips और United Imaging स्कैनर हेतु वेंडर-एग्नॉस्टिक स्वीकृति एवं अनिवार्य 5-वर्षीय AERB e-LORA नवीनीकरण परीक्षण।",
    },
    image: "/assets/isomax/nema-testing-overview.jpg",
    highlights: [
      { en: "150+ gantries tested with 100% AERB / e-LORA acceptance rate", hi: "100% AERB / e-LORA स्वीकृति दर के साथ 150+ गैंट्री परीक्षित" },
      { en: "SUV quantification audits across 9 verified reference sites", hi: "9 सत्यापित संदर्भ स्थलों पर SUV क्वांटिफ़िकेशन ऑडिट" },
      { en: "All major OEMs: GE, Siemens, Philips, United Imaging", hi: "सभी प्रमुख OEM: GE, Siemens, Philips, United Imaging" },
    ],
    catalogueId: "nema-catalogue",
    status: "verified",
  },
  {
    id: "pre-owned-systems",
    slug: "pre-owned-systems",
    index: "03",
    title: {
      en: "Pre-Owned PET/CT & SPECT/CT Marketplace",
      hi: "प्री-ओन्ड PET/CT एवं SPECT/CT बाज़ार",
    },
    shortTitle: { en: "Pre-Owned Systems", hi: "प्री-ओन्ड सिस्टम" },
    summary: {
      en: "Quality-audited GE Discovery PET/CT and Infinia / Millennium SPECT systems engineered for 99.4% clinical department uptime.",
      hi: "99.4% क्लिनिकल विभाग अपटाइम हेतु गुणवत्ता-ऑडिटेड GE Discovery PET/CT और Infinia / Millennium SPECT सिस्टम।",
    },
    image: "/assets/isomax/equip-discovery-iq.jpg",
    highlights: [
      { en: "GE Discovery 600/610, 690/710, IQ, ST, Infinia Hawkeye & Millennium MG", hi: "GE Discovery 600/610, 690/710, IQ, ST, Infinia Hawkeye एवं Millennium MG" },
      { en: "Live inventory spanning Mumbai, Delhi NCR, Pune & Istanbul", hi: "मुंबई, दिल्ली एनसीआर, पुणे और इस्तांबुल में लाइव इन्वेंटरी" },
      { en: "End-to-end e-LORA Import NOC guidance", hi: "शुरू से अंत तक e-LORA आयात NOC मार्गदर्शन" },
    ],
    catalogueId: "elora-noc-guidelines",
    status: "verified",
  },
  {
    id: "gamma-probe",
    slug: "gamma-probe",
    index: "04",
    title: {
      en: "Crystal GAGG Dual-Mode Wireless Gamma Probe",
      hi: "क्रिस्टल GAGG डुअल-मोड वायरलेस गामा प्रोब",
    },
    shortTitle: { en: "Gamma Probe", hi: "गामा प्रोब" },
    partner: "Crystal Photonics GmbH (Germany)",
    summary: {
      en: "Wireless Bluetooth surgical gamma probe (Art. #200103) delivering simultaneous ¹²⁵I + ⁹⁹ᵐTc detection across 5 surgical formats.",
      hi: "5 सर्जिकल प्रारूपों में एक साथ ¹²⁵I + ⁹⁹ᵐTc डिटेक्शन प्रदान करने वाला वायरलेस ब्लूटूथ सर्जिकल गामा प्रोब (Art. #200103)।",
    },
    image: "/assets/isomax/crystal-gamma-probe.png",
    highlights: [
      { en: "GAGG:Ce scintillator, >25,000 cps/MBq, 99.9% side shielding", hi: "GAGG:Ce सिंटिलेटर, >25,000 cps/MBq, 99.9% साइड शील्डिंग" },
      { en: "210 g ultra-light body, 10 m wireless Bluetooth, ≤12 h CR123A", hi: "210 ग्राम हल्का डिज़ाइन, 10 मीटर वायरलेस ब्लूटूथ, ≤12 घंटे CR123A" },
      { en: "Includes autoclave-safe Robotic Drop-In probe format", hi: "ऑटोक्लेव-सुरक्षित रोबोटिक ड्रॉप-इन प्रोब प्रारूप शामिल" },
    ],
    catalogueId: "gamma-probe-catalogue",
    status: "verified",
  },
  {
    id: "relocation-commissioning",
    slug: "relocation-commissioning",
    index: "05",
    title: {
      en: "Turnkey Relocation, Installation & Commissioning",
      hi: "टर्नकी रिलोकेशन, इंस्टॉलेशन एवं कमीशनिंग",
    },
    shortTitle: { en: "Relocation & Install", hi: "रिलोकेशन व इंस्टॉलेशन" },
    summary: {
      en: "Ex-OEM trained engineering teams executing 6-stage scanner moves with 40+ completed relocations and zero detector shock accidents.",
      hi: "पूर्व-OEM प्रशिक्षित इंजीनियरिंग टीमों द्वारा 6-चरणीय स्कैनर रिलोकेशन — 40+ सफल परियोजनाएँ और शून्य डिटेक्टर शॉक दुर्घटनाएँ।",
    },
    image: "/assets/isomax/system-petct.png",
    highlights: [
      { en: "6-stage pathway: Site Readiness → Receipt → Assembly → Checks → Commissioning → Handover", hi: "6-चरणीय प्रक्रिया: साइट तैयारी → प्राप्ति → असेंबली → जाँच → कमीशनिंग → हैंडओवर" },
      { en: "40+ PET/CT & SPECT relocations completed", hi: "40+ PET/CT और SPECT रिलोकेशन पूर्ण" },
      { en: "0 detector shock accidents", hi: "0 डिटेक्टर शॉक दुर्घटनाएँ" },
    ],
    catalogueId: "relocation-catalogue",
    status: "verified",
  },
  {
    id: "safe-disposal",
    slug: "safe-disposal",
    index: "06",
    title: {
      en: "Disused Radioactive Source Safe Disposal & Re-Export",
      hi: "निष्क्रिय रेडियोएक्टिव स्रोतों का सुरक्षित निपटान एवं पुनः निर्यात",
    },
    shortTitle: { en: "Safe Disposal", hi: "सुरक्षित निपटान" },
    summary: {
      en: "End-to-end e-LORA Non-Compliance clearance using certified Type-A / Type-B(U) shielded containers and concurrent Siemens 3-NOC filings.",
      hi: "प्रमाणित टाइप-A / टाइप-B(U) शील्डेड कंटेनरों और Siemens 3-NOC फ़ाइलिंग के साथ संपूर्ण e-LORA अनुपालन समाधान।",
    },
    image: "/assets/isomax/safe-disposal-overview.jpg",
    highlights: [
      { en: "Clears AERB e-LORA Non-Compliance (NC) flags", hi: "AERB e-LORA गैर-अनुपालन (NC) टिप्पणियों का निवारण" },
      { en: "Type-A / Type-B(U) shielded transport & DG customs logistics", hi: "टाइप-A / टाइप-B(U) शील्डेड परिवहन व DG कस्टम्स लॉजिस्टिक्स" },
      { en: "Handles concurrent Siemens 3-NOC regulatory filings", hi: "Siemens 3-NOC समवर्ती नियामक फ़ाइलिंग का संचालन" },
    ],
    catalogueId: "elora-noc-guidelines",
    status: "verified",
  },
];

export const ISOMAX_INVENTORY: InventoryUnit[] = [
  {
    id: "pet-001",
    sku: "ISOMAX-PET-001",
    modality: "PET/CT",
    oem: "GE HealthCare",
    model: "Discovery IQ",
    location: "Mumbai, India",
    availability: "available",
    availabilityLabel: { en: "Available", hi: "उपलब्ध" },
    image: "/assets/isomax/equip-discovery-iq.jpg",
    fallbackImage: "/assets/isomax/system-petct.png",
    highlights: [
      { en: "High-sensitivity oncology PET/CT platform", hi: "उच्च-संवेदनशीलता ऑन्कोलॉजी PET/CT प्लेटफ़ॉर्म" },
      { en: "Turnkey AERB e-LORA & NEMA commissioning support", hi: "टर्नकी AERB e-LORA व NEMA कमीशनिंग सहायता" },
    ],
    status: "verified",
  },
  {
    id: "pet-002",
    sku: "ISOMAX-PET-002",
    modality: "PET/CT",
    oem: "GE HealthCare",
    model: "Discovery 690 / 710",
    location: "Delhi NCR, India",
    availability: "reserved",
    availabilityLabel: { en: "Reserved", hi: "आरक्षित" },
    image: "/assets/isomax/equip-discovery-690.jpg",
    fallbackImage: "/assets/isomax/system-petct.png",
    highlights: [
      { en: "Time-of-Flight (ToF) molecular imaging system", hi: "टाइम-ऑफ़-फ़्लाइट (ToF) मॉलिक्यूलर इमेजिंग सिस्टम" },
      { en: "Currently reserved — inquire for equivalent pipeline units", hi: "वर्तमान में आरक्षित — समकक्ष विकल्प हेतु संपर्क करें" },
    ],
    status: "verified",
  },
  {
    id: "gc-001",
    sku: "ISOMAX-GC-001",
    modality: "SPECT / Gamma Camera",
    oem: "GE HealthCare",
    model: "Infinia Hawkeye",
    location: "Pune, India",
    availability: "available",
    availabilityLabel: { en: "Available", hi: "उपलब्ध" },
    image: "/assets/isomax/system-gammacamera.png",
    fallbackImage: "/assets/isomax/equip-infinia-hawkeye.jpg",
    imageQualityNote:
      "Primary visual uses system-gammacamera.png because equip-infinia-hawkeye.jpg is a small 4.6 KB source JPEG.",
    highlights: [
      { en: "Dual-head SPECT/CT hybrid gamma camera", hi: "डुअल-हेड SPECT/CT हाइब्रिड गामा कैमरा" },
      { en: "Ideal for cardiac, bone & whole-body nuclear medicine", hi: "कार्डियक, बोन व संपूर्ण शरीर न्यूक्लियर मेडिसिन हेतु उपयुक्त" },
    ],
    status: "verified",
  },
  {
    id: "gc-002",
    sku: "ISOMAX-GC-002",
    modality: "SPECT / Gamma Camera",
    oem: "GE HealthCare",
    model: "Millennium MG",
    location: "Istanbul, Turkey",
    availability: "available",
    availabilityLabel: { en: "Available", hi: "उपलब्ध" },
    image: "/assets/isomax/equip-millennium-mg.jpg",
    fallbackImage: "/assets/isomax/system-gammacamera.png",
    highlights: [
      { en: "Versatile dual-detector gamma camera", hi: "बहुउपयोगी डुअल-डिटेक्टर गामा कैमरा" },
      { en: "International dispatch & import NOC support", hi: "अंतरराष्ट्रीय डिस्पैच व आयात NOC सहायता" },
    ],
    status: "verified",
  },
];

export const ISOMAX_PRODUCT_GALLERY = {
  doseCalibrator: "/assets/isomax/calibration-dose-calibrator.webp",
  lineSources: "/assets/isomax/calibration-line-sources.webp",
  phantoms: "/assets/isomax/calibration-phantoms.webp",
  phantomAndLine: "/assets/isomax/calibration-phantom-and-line-source.png",
  gammaProbe: "/assets/isomax/crystal-gamma-probe.png",
  nemaOverview: "/assets/isomax/nema-testing-overview.jpg",
  safeDisposal: "/assets/isomax/safe-disposal-overview.jpg",
  petCt: "/assets/isomax/system-petct.png",
  gammaCamera: "/assets/isomax/system-gammacamera.png",
} as const;

export const ISOMAX_PDF_CATALOGUES: PdfCatalogue[] = [
  {
    id: "picorad-catalogue",
    title: {
      en: "PICORAD Calibration Sources Catalogue",
      hi: "PICORAD कैलिब्रेशन स्रोत कैटलॉग",
    },
    shortTitle: { en: "PICORAD Sources", hi: "PICORAD स्रोत" },
    description: {
      en: "Full specification sheet across 68 Ge-68, Co-57, Cs-137 & Ba-133 calibration source models.",
      hi: "68 Ge-68, Co-57, Cs-137 और Ba-133 कैलिब्रेशन स्रोत मॉडलों की पूर्ण तकनीकी पुस्तिका।",
    },
    filename: "isomax-picorad-calibration-sources-catalogue.pdf",
    href: "/assets/pdfs/isomax-picorad-calibration-sources-catalogue.pdf",
    sizeBytes: 2199291,
    sizeLabel: "2.20 MB",
    category: "Calibration Sources",
    status: "verified",
  },
  {
    id: "elora-noc-guidelines",
    title: {
      en: "AERB e-LORA Import NOC Guidelines",
      hi: "AERB e-LORA आयात NOC दिशानिर्देश",
    },
    shortTitle: { en: "e-LORA NOC Guide", hi: "e-LORA NOC गाइड" },
    description: {
      en: "Step-by-step regulatory checklist for importing and clearing radioactive sources & equipment in India.",
      hi: "भारत में रेडियोएक्टिव स्रोतों व उपकरणों के आयात व निकासी हेतु चरण-दर-चरण नियामक मार्गदर्शिका।",
    },
    filename: "isomax-elora-import-noc-guidelines.pdf",
    href: "/assets/pdfs/isomax-elora-import-noc-guidelines.pdf",
    sizeBytes: 433266,
    sizeLabel: "433 KB",
    category: "Regulatory & Compliance",
    status: "verified",
  },
  {
    id: "nema-catalogue",
    title: {
      en: "NEMA Testing & QA Catalogue",
      hi: "NEMA परीक्षण एवं QA कैटलॉग",
    },
    shortTitle: { en: "NEMA QA Catalogue", hi: "NEMA QA कैटलॉग" },
    description: {
      en: "NEMA NU 1 & NU 2 acceptance protocols, SUV audit methodology, and 5-year renewal workflows.",
      hi: "NEMA NU 1 एवं NU 2 स्वीकृति प्रोटोकॉल, SUV ऑडिट पद्धति और 5-वर्षीय नवीनीकरण प्रक्रियाएँ।",
    },
    filename: "isomax-nema-testing-catalogue.pdf",
    href: "/assets/pdfs/isomax-nema-testing-catalogue.pdf",
    sizeBytes: 396970,
    sizeLabel: "397 KB",
    category: "Quality Assurance",
    status: "verified",
  },
  {
    id: "gamma-probe-catalogue",
    title: {
      en: "Crystal Gamma Probe Catalogue",
      hi: "क्रिस्टल गामा प्रोब कैटलॉग",
    },
    shortTitle: { en: "Gamma Probe Specs", hi: "गामा प्रोब स्पेक्स" },
    description: {
      en: "Factory technical brochure for Crystal Photonics GAGG:Ce dual-mode wireless probe (Art. #200103).",
      hi: "Crystal Photonics GAGG:Ce डुअल-मोड वायरलेस प्रोब (Art. #200103) की तकनीकी पुस्तिका।",
    },
    filename: "isomax-crystal-gamma-probe-catalogue.pdf",
    href: "/assets/pdfs/isomax-crystal-gamma-probe-catalogue.pdf",
    sizeBytes: 258849,
    sizeLabel: "259 KB",
    category: "Surgical Devices",
    status: "verified",
  },
  {
    id: "relocation-catalogue",
    title: {
      en: "Relocation & Commissioning Catalogue",
      hi: "रिलोकेशन एवं कमीशनिंग कैटलॉग",
    },
    shortTitle: { en: "Relocation Guide", hi: "रिलोकेशन गाइड" },
    description: {
      en: "6-stage turnkey de-installation, rigging, transit, re-installation, and clinical handover overview.",
      hi: "6-चरणीय टर्नकी डी-इंस्टॉलेशन, रिगिंग, परिवहन, री-इंस्टॉलेशन और क्लिनिकल हैंडओवर विवरण।",
    },
    filename: "isomax-relocation-commissioning-catalogue.pdf",
    href: "/assets/pdfs/isomax-relocation-commissioning-catalogue.pdf",
    sizeBytes: 123871,
    sizeLabel: "124 KB",
    category: "Field Engineering",
    status: "verified",
  },
];

const SLIDE_META: Array<{
  title: BiText;
  caption: BiText;
  isFounderMessage?: boolean;
}> = [
  {
    title: { en: "Corporate Overview & Cover", hi: "कॉर्पोरेट परिचय एवं आवरण" },
    caption: {
      en: "ISOMAX (Isotope Imaging Pvt. Ltd.) corporate capability deck cover.",
      hi: "ISOMAX (Isotope Imaging Pvt. Ltd.) कॉर्पोरेट प्रस्तुति का आवरण पृष्ठ।",
    },
  },
  {
    title: { en: "Founder & CEO Message", hi: "संस्थापक एवं सीईओ का संदेश" },
    caption: {
      en: "Sudhir Verma's vision for innovation, integrity, and precision nuclear medicine.",
      hi: "नवाचार, ईमानदारी और सटीक न्यूक्लियर मेडिसिन के प्रति सुधीर वर्मा का दृष्टिकोण।",
    },
    isFounderMessage: true,
  },
  {
    title: { en: "Mission, Vision & Core Pillars", hi: "लक्ष्य, दृष्टिकोण एवं मुख्य स्तंभ" },
    caption: {
      en: "End-to-end commitment to clinical accuracy and regulatory trust.",
      hi: "क्लिनिकल सटीकता और नियामक विश्वास के प्रति समग्र प्रतिबद्धता।",
    },
  },
  {
    title: { en: "Regulatory Certifications & Compliance", hi: "नियामक प्रमाणन एवं अनुपालन" },
    caption: {
      en: "AERB, CDSCO, ISO 13485:2016, and CE credentials supporting hospital safety.",
      hi: "अस्पताल सुरक्षा का समर्थन करने वाले AERB, CDSCO, ISO 13485:2016 और CE प्रमाणन।",
    },
  },
  {
    title: { en: "National Presence & Service Reach", hi: "राष्ट्रीय उपस्थिति एवं सेवा विस्तार" },
    caption: {
      en: "Multi-region operational footprint anchored in Delhi NCR, Pune, and global hubs.",
      hi: "दिल्ली एनसीआर, पुणे और वैश्विक केंद्रों पर आधारित बहु-क्षेत्रीय परिचालन।",
    },
  },
  {
    title: { en: "Calibration Sources Portfolio", hi: "कैलिब्रेशन स्रोत पोर्टफ़ोलियो" },
    caption: {
      en: "Partnership overview with PICORAD covering 68 precision source models.",
      hi: "68 सटीक स्रोत मॉडलों हेतु PICORAD साझेदारी का अवलोकन।",
    },
  },
  {
    title: { en: "Phantoms & Line Source Solutions", hi: "फ़ैंटम एवं लाइन सोर्स समाधान" },
    caption: {
      en: "Ge-68 and Co-57 sources engineered for PET/CT and SPECT quality control.",
      hi: "PET/CT और SPECT गुणवत्ता नियंत्रण हेतु Ge-68 और Co-57 स्रोत।",
    },
  },
  {
    title: { en: "Dose Calibrator, Rod & Marker Series", hi: "डोज़ कैलिब्रेटर, रॉड एवं मार्कर श्रृंखला" },
    caption: {
      en: "NIST-traceable reference standards for daily nuclear medicine constancy.",
      hi: "दैनिक न्यूक्लियर मेडिसिन स्थिरता हेतु NIST-ट्रेसेबल संदर्भ मानक।",
    },
  },
  {
    title: { en: "NEMA NU 1 & NU 2 Performance Audits", hi: "NEMA NU 1 एवं NU 2 प्रदर्शन ऑडिट" },
    caption: {
      en: "Independent acceptance testing and 5-year AERB e-LORA renewals.",
      hi: "स्वतंत्र स्वीकृति परीक्षण एवं 5-वर्षीय AERB e-LORA नवीनीकरण।",
    },
  },
  {
    title: { en: "Crystal GAGG Wireless Gamma Probe", hi: "क्रिस्टल GAGG वायरलेस गामा प्रोब" },
    caption: {
      en: "Dual-isotope surgical guidance engineered by Crystal Photonics Germany.",
      hi: "Crystal Photonics जर्मनी द्वारा निर्मित डुअल-आइसोटोप सर्जिकल गाइडेंस।",
    },
  },
  {
    title: { en: "Pre-Owned PET/CT & SPECT/CT Systems", hi: "प्री-ओन्ड PET/CT एवं SPECT/CT सिस्टम" },
    caption: {
      en: "Audited molecular imaging scanners built for 99.4% clinical uptime.",
      hi: "99.4% क्लिनिकल अपटाइम के लिए ऑडिट किए गए मॉलिक्यूलर इमेजिंग स्कैनर।",
    },
  },
  {
    title: { en: "Turnkey Relocation & Rigging Pathway", hi: "टर्नकी रिलोकेशन एवं रिगिंग प्रक्रिया" },
    caption: {
      en: "6-stage engineering methodology delivering zero detector shock accidents.",
      hi: "शून्य डिटेक्टर शॉक दुर्घटना वाली 6-चरणीय इंजीनियरिंग कार्यप्रणाली।",
    },
  },
  {
    title: { en: "Disused Source Disposal & Re-Export", hi: "निष्क्रिय स्रोत निपटान एवं पुनः निर्यात" },
    caption: {
      en: "Compliant Type-A / Type-B(U) shielded logistics clearing e-LORA NC items.",
      hi: "e-LORA NC निवारण हेतु अनुपालक टाइप-A / टाइप-B(U) शील्डेड लॉजिस्टिक्स।",
    },
  },
  {
    title: { en: "Hospital & Healthcare Network Trust", hi: "अस्पताल एवं स्वास्थ्य नेटवर्क का विश्वास" },
    caption: {
      en: "Serving corporate groups, apex medical colleges, and oncology centres.",
      hi: "कॉर्पोरेट समूहों, शीर्ष मेडिकल कॉलेजों और कैंसर केंद्रों की सेवा।",
    },
  },
  {
    title: { en: "Verified NEMA Reference Sites", hi: "सत्यापित NEMA संदर्भ स्थल" },
    caption: {
      en: "Representative multi-OEM performance testing engagements across India.",
      hi: "भारत भर में प्रतिनिधि बहु-OEM प्रदर्शन परीक्षण परियोजनाएँ।",
    },
  },
  {
    title: { en: "Technical Support & Uptime Assurance", hi: "तकनीकी सहायता एवं अपटाइम आश्वासन" },
    caption: {
      en: "Responsive field engineers supporting uninterrupted patient imaging.",
      hi: "निर्बाध रोगी इमेजिंग का समर्थन करने वाली सक्रिय फ़ील्ड इंजीनियरिंग टीम।",
    },
  },
  {
    title: { en: "Global Partnerships & Logistics", hi: "वैश्विक साझेदारियाँ एवं लॉजिस्टिक्स" },
    caption: {
      en: "Connecting India, Europe, and Turkey for nuclear medicine supply continuity.",
      hi: "न्यूक्लियर मेडिसिन आपूर्ति हेतु भारत, यूरोप और तुर्की का संयोजन।",
    },
  },
  {
    title: { en: "Contact, Offices & Enquiries", hi: "संपर्क, कार्यालय एवं पूछताछ" },
    caption: {
      en: "Direct regulatory, sales, and engineering desks across Faridabad, Delhi & Pune.",
      hi: "फ़रीदाबाद, दिल्ली और पुणे में प्रत्यक्ष नियामक, बिक्री एवं इंजीनियरिंग डेस्क।",
    },
  },
];

export const ISOMAX_DECK_SLIDES: DeckSlide[] = SLIDE_META.map((meta, idx) => {
  const num = idx + 1;
  const padded = String(num).padStart(2, "0");
  return {
    index: num,
    paddedIndex: padded,
    src: `/assets/deck/slide-page-${padded}.png`,
    title: meta.title,
    caption: meta.caption,
    isFounderMessage: meta.isFounderMessage,
  };
});
