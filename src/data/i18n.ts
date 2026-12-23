import type { BiText } from "./types";

export const UI_DICT = {
  brand: {
    name: { en: "Sudhir Verma", hi: "सुधीर वर्मा" },
    monogram: { en: "SV", hi: "SV" },
    tagline: {
      en: "Precision · Sustainability · Peace",
      hi: "सटीकता · स्थिरता · शांति",
    },
  },
  nav: {
    home: { en: "Overview", hi: "परिचय" },
    isomax: { en: "ISOMAX", hi: "ISOMAX" },
    masterbatches: { en: "Masterbatches", hi: "मास्टरबैच" },
    sip: { en: "SIP Foundation", hi: "SIP फ़ाउंडेशन" },
    journal: { en: "Journal", hi: "जर्नल" },
    contact: { en: "Contact", hi: "संपर्क" },
    inquire: { en: "Inquire", hi: "संपर्क करें" },
    deck: { en: "Deck & PDFs", hi: "डेक एवं PDF" },
    menu: { en: "Menu", hi: "मेन्यू" },
    close: { en: "Close", hi: "बंद करें" },
    langSwitchLabel: { en: "हिं", hi: "EN" },
    themeLight: { en: "Light", hi: "लाइट" },
    themeDark: { en: "Dark", hi: "डार्क" },
  },
  chapters: {
    origin: { en: "01 · Origin & Thesis", hi: "01 · परिचय एवं दृष्टिकोण" },
    isomax: { en: "02 · ISOMAX Nuclear Medicine", hi: "02 · ISOMAX न्यूक्लियर मेडिसिन" },
    hospitals: { en: "03 · Institutional Trust", hi: "03 · संस्थागत विश्वास" },
    masterbatches: { en: "04 · ISOMAX Masterbatches™", hi: "04 · ISOMAX मास्टरबैच™" },
    sip: { en: "05 · SIP Foundation", hi: "05 · SIP फ़ाउंडेशन" },
    timeline: { en: "06 · Journey & Leadership", hi: "06 · यात्रा एवं नेतृत्व" },
    journal: { en: "07 · 2025–2026 Dispatches", hi: "07 · 2025–2026 अपडेट" },
    contact: { en: "08 · Direct Routing", hi: "08 · प्रत्यक्ष संपर्क" },
  },
  cta: {
    exploreIsomax: { en: "Explore ISOMAX", hi: "ISOMAX देखें" },
    exploreMasterbatches: { en: "Explore Masterbatches", hi: "मास्टरबैच देखें" },
    exploreSip: { en: "Explore SIP Foundation", hi: "SIP फ़ाउंडेशन देखें" },
    viewDeck: { en: "Open 18-Slide Deck", hi: "18-स्लाइड डेक खोलें" },
    viewCatalogues: { en: "5 PDF Catalogues", hi: "5 PDF कैटलॉग" },
    downloadPdf: { en: "Download PDF", hi: "PDF डाउनलोड करें" },
    requestQuote: { en: "Request Quote", hi: "कोटेशन मँगाएँ" },
    requestSample: { en: "Request Sample / RFQ", hi: "सैंपल / RFQ मँगाएँ" },
    sendWhatsApp: { en: "Send via WhatsApp", hi: "व्हाट्सऐप पर भेजें" },
    sendEmail: { en: "Send via Email", hi: "ईमेल द्वारा भेजें" },
    watchVideo: { en: "Watch Discourse", hi: "वीडियो देखें" },
    openYoutube: { en: "Open on YouTube", hi: "यूट्यूब पर खोलें" },
    viewAllJournal: { en: "View Full Update Log", hi: "संपूर्ण अपडेट देखें" },
    viewAllHospitals: { en: "Browse All 53 Institutions", hi: "सभी 53 संस्थान देखें" },
    visitWebsite: { en: "Visit Official Site", hi: "आधिकारिक वेबसाइट" },
    copyAddress: { en: "Copy Address", hi: "पता कॉपी करें" },
    copied: { en: "Copied", hi: "कॉपी हो गया" },
  },
  filters: {
    all: { en: "All", hi: "सभी" },
    verifiedOnly: { en: "Verified Only", hi: "केवल सत्यापित" },
    searchHospitals: {
      en: "Search hospital, city, or group…",
      hi: "अस्पताल, शहर या समूह खोजें…",
    },
    searchGrades: {
      en: "Search grade code, carrier, or process…",
      hi: "ग्रेड कोड, कैरियर या प्रक्रिया खोजें…",
    },
    nonWovenOnly: { en: "Non-Woven Compatible", hi: "नॉन-वोवन अनुकूल" },
    allCategories: { en: "All Categories", hi: "सभी श्रेणियाँ" },
    allYears: { en: "All Years", hi: "सभी वर्ष" },
    noResults: {
      en: "No matching records found. Try clearing a filter.",
      hi: "कोई मिलता रिकॉर्ड नहीं मिला। कृपया फ़िल्टर हटाकर पुनः प्रयास करें।",
    },
    showingCount: { en: "Showing", hi: "दिखाए जा रहे हैं" },
  },
  modals: {
    pdfDrawerTitle: {
      en: "ISOMAX Technical Library",
      hi: "ISOMAX तकनीकी लाइब्रेरी",
    },
    tabCatalogues: { en: "PDF Catalogues (5)", hi: "PDF कैटलॉग (5)" },
    tabDeck: { en: "Corporate Deck (18 Slides)", hi: "कॉर्पोरेट डेक (18 स्लाइड)" },
    prevSlide: { en: "Previous", hi: "पिछला" },
    nextSlide: { en: "Next", hi: "अगला" },
    slideLabel: { en: "Slide", hi: "स्लाइड" },
    videoModalSubtitle: {
      en: "SIP Foundation · @ScienceofInnerPeace (privacy-enhanced embed)",
      hi: "SIP फ़ाउंडेशन · @ScienceofInnerPeace (गोपनीयता-सुरक्षित एम्बेड)",
    },
    quickContactTitle: {
      en: "Direct Inquiry Router",
      hi: "प्रत्यक्ष पूछताछ राउटर",
    },
    quickContactSubtitle: {
      en: "Choose the venture desk so your message opens straight in the verified WhatsApp or email channel.",
      hi: "सही उद्यम डेस्क चुनें ताकि आपका संदेश सीधे सत्यापित व्हाट्सऐप या ईमेल चैनल में खुले।",
    },
  },
  contactIntents: {
    hospital: {
      title: { en: "Hospital / Nuclear Medicine", hi: "अस्पताल / न्यूक्लियर मेडिसिन" },
      description: {
        en: "Calibration sources, NEMA QA, Gamma Probe, pre-owned PET/CT, or AERB disposal.",
        hi: "कैलिब्रेशन स्रोत, NEMA QA, गामा प्रोब, प्री-ओन्ड PET/CT या AERB निपटान।",
      },
    },
    polymer: {
      title: { en: "Polymer / Masterbatches RFQ", hi: "पॉलिमर / मास्टरबैच RFQ" },
      description: {
        en: "Non-woven grades, sample kits, export 25 kg / 1,000 kg bags, or Bhiwadi plant supply.",
        hi: "नॉन-वोवन ग्रेड, सैंपल किट, निर्यात 25 किग्रा / 1,000 किग्रा बैग या भिवाड़ी आपूर्ति।",
      },
    },
    speaking: {
      title: { en: "Speaking / Media / Partnerships", hi: "वक्ता / मीडिया / साझेदारी" },
      description: {
        en: "Conferences, healthcare forums, international collaborations, and leadership talks.",
        hi: "सम्मेलन, स्वास्थ्य मंच, अंतरराष्ट्रीय सहयोग और नेतृत्व संवाद।",
      },
    },
    sip: {
      title: { en: "SIP Foundation / Seva", hi: "SIP फ़ाउंडेशन / सेवा" },
      description: {
        en: "Free meal Seva, community medical camps, youth sessions, or discourse inquiries.",
        hi: "निःशुल्क भोजन सेवा, चिकित्सा शिविर, युवा सत्र या सत्संग पूछताछ।",
      },
    },
  },
  contactForm: {
    name: { en: "Full Name", hi: "पूरा नाम" },
    organization: { en: "Hospital / Company / Organization", hi: "अस्पताल / कंपनी / संस्था" },
    email: { en: "Email Address", hi: "ईमेल पता" },
    phone: { en: "Phone / WhatsApp", hi: "फ़ोन / व्हाट्सऐप" },
    topic: { en: "Subject / Reference", hi: "विषय / संदर्भ" },
    message: { en: "Message / Requirements", hi: "संदेश / आवश्यकता" },
    namePlaceholder: { en: "Your name", hi: "आपका नाम" },
    orgPlaceholder: { en: "Institution or firm", hi: "संस्था या कंपनी का नाम" },
    messagePlaceholder: {
      en: "Share system model, grade code, batch size, or inquiry details…",
      hi: "सिस्टम मॉडल, ग्रेड कोड, बैच आकार या अपनी आवश्यकता लिखें…",
    },
    routingNote: {
      en: "No backend form storage — submits straight to verified WhatsApp or your email client.",
      hi: "कोई बैकएंड डेटा संग्रह नहीं — सीधे सत्यापित व्हाट्सऐप या आपके ईमेल ऐप में खुलता है।",
    },
  },
  ldrCalculator: {
    heading: {
      en: "Interactive Let-Down Ratio (LDR) Calculator",
      hi: "इंटरैक्टिव लेट-डाउन अनुपात (LDR) कैलकुलेटर",
    },
    subheading: {
      en: "Estimate exact masterbatch dosage for your base resin batch and send the specification directly to the Bhiwadi export desk.",
      hi: "अपने बेस रेज़िन बैच के लिए सटीक मास्टरबैच मात्रा की गणना करें और सीधे भिवाड़ी निर्यात डेस्क को भेजें।",
    },
    selectGrade: { en: "Select Grade", hi: "ग्रेड चुनें" },
    batchWeight: { en: "Base Resin Batch (kg)", hi: "बेस रेज़िन बैच (किग्रा)" },
    targetLdr: { en: "Target LDR (%)", hi: "लक्षित LDR (%)" },
    recommendedRange: { en: "Recommended Range", hi: "अनुशंसित सीमा" },
    masterbatchRequired: { en: "Masterbatch Required", hi: "आवश्यक मास्टरबैच" },
    totalBlend: { en: "Total Blend Weight", hi: "कुल मिश्रण वज़न" },
    bags25kg: { en: "Approx. 25 kg Bags", hi: "लगभग 25 किग्रा बैग" },
    sendSpec: { en: "Send Batch RFQ", hi: "बैच RFQ भेजें" },
  },
  badges: {
    verified: { en: "Verified Live", hi: "लाइव सत्यापित" },
    pendingReview: { en: "Pending Review", hi: "समीक्षाधीन" },
    placeholder: {
      en: "Architectural Placeholder — Real Photo Requested",
      hi: "आर्किटेक्चरल प्लेसहोल्डर — वास्तविक फ़ोटो प्रतीक्षित",
    },
  },
  footer: {
    rights: {
      en: "Verified public data portfolio for Sudhir Verma. All statutory IDs and metrics reflect live audited sources.",
      hi: "सुधीर वर्मा का सत्यापित सार्वजनिक डेटा पोर्टफ़ोलियो। सभी वैधानिक आईडी और आँकड़े लाइव स्रोतों पर आधारित हैं।",
    },
    venturesHeading: { en: "Ventures & Foundation", hi: "उद्यम एवं फ़ाउंडेशन" },
    officesHeading: { en: "Offices & Plants", hi: "कार्यालय एवं संयंत्र" },
    ecosystemHeading: { en: "Official Channels", hi: "आधिकारिक चैनल" },
    transparencyNote: {
      en: "Transparency: Unverified LinkedIn-only dates, team size estimates, and SIP 12A/80G or impact counts are intentionally excluded until signed off.",
      hi: "पारदर्शिता: असत्यापित तिथियाँ, टीम संख्या अनुमान और SIP के 12A/80G या सेवा आँकड़े पुष्टि होने तक जानबूझकर बाहर रखे गए हैं।",
    },
  },
} as const satisfies Record<string, Record<string, BiText | Record<string, BiText>>>;

export const TRANSPARENCY_NOTES = {
  globalDataPosture: {
    en: "Only publicly verified facts from isotopeimaging.com, isomaxmb.com, sipfoundation.org, YouTube oEmbed, and public MCA records render by default.",
    hi: "डिफ़ॉल्ट रूप से केवल isotopeimaging.com, isomaxmb.com, sipfoundation.org, YouTube oEmbed और सार्वजनिक MCA रिकॉर्ड से सत्यापित तथ्य ही प्रदर्शित होते हैं।",
  } satisfies BiText,
  sipNoDonation: {
    en: "No 12A/80G numbers, donation links, or estimated meal/camp counts are published until officially verified.",
    hi: "आधिकारिक सत्यापन होने तक कोई 12A/80G संख्या, दान लिंक या अनुमानित भोजन/शिविर आँकड़े प्रकाशित नहीं किए गए हैं।",
  } satisfies BiText,
  gammaProbeDiscrepancy: {
    en: "Factory spec table (Art. #200103) lists ≤12 h CR123A battery & 15 mm detector head; the product hero badge displays 15h+ / 12–14 mm.",
    hi: "फ़ैक्टरी स्पेसिफ़िकेशन तालिका (Art. #200103) में ≤12 घंटे CR123A बैटरी और 15 मिमी डिटेक्टर हेड दर्ज है; हीरो बैज पर 15h+ / 12–14 मिमी दिखता है।",
  } satisfies BiText,
  eanmApiNote: {
    en: "EANM 2026 (Booth 305) is verified in ISOMAX's conference API, though its status flag still reads 'upcoming' / attendanceConfirmed: false.",
    hi: "EANM 2026 (बूथ 305) ISOMAX कॉन्फ़्रेंस API में सत्यापित है, यद्यपि उसका स्टेटस फ़्लैग अभी 'upcoming' है।",
  } satisfies BiText,
} as const;
