import type { JournalEntry } from "./types";

export const JOURNAL_ENTRIES: JournalEntry[] = [
  // Pending Review — Dec 2026
  {
    id: "berlin-crystal-2026",
    date: "2026-12-01",
    displayDate: { en: "Dec 2026", hi: "दिसंबर 2026" },
    year: "2026",
    category: "partnership",
    categoryLabel: { en: "International Partnership", hi: "अंतरराष्ट्रीय साझेदारी" },
    venture: "isomax",
    title: {
      en: "Berlin International Partnerships — Crystal Photonics",
      hi: "बर्लिन अंतरराष्ट्रीय साझेदारी — Crystal Photonics",
    },
    location: "Berlin, Germany",
    summary: {
      en: "Focused on Crystal Wireless Gamma Probe collaboration, German calibration source exports, and Discovery IQ 5-ring PET/CT supply.",
      hi: "Crystal वायरलेस गामा प्रोब सहयोग, जर्मन कैलिब्रेशन स्रोत निर्यात और Discovery IQ 5-रिंग PET/CT आपूर्ति पर केंद्रित।",
    },
    image: "/assets/custom/log-berlin.jpg",
    isPlaceholderImage: false,
    status: "pending_review",
    verificationNote: "Brief Only — verify manually on LinkedIn and request photos.",
  },

  // Verified — Masterbatches Insight (Nov 12, 2026)
  {
    id: "mb-blog-spinneret-2026",
    date: "2026-11-12",
    displayDate: { en: "12 Nov 2026", hi: "12 नवंबर 2026" },
    year: "2026",
    category: "publication",
    categoryLabel: { en: "Technical Insight", hi: "तकनीकी लेख" },
    venture: "masterbatches",
    title: {
      en: "Preventing Spinneret & Filter Clogging in Spunbond Non-Woven Extrusion",
      hi: "स्पनबॉन्ड नॉन-वोवन एक्सट्रूज़न में स्पिनरेट और फ़िल्टर क्लॉगिंग को रोकना",
    },
    summary: {
      en: "Engineering notes on ultra-dispersed TiO₂, carrier MFI matching, and FPV screening for continuous non-woven extrusion.",
      hi: "निरंतर नॉन-वोवन एक्सट्रूज़न के लिए अल्ट्रा-डिस्पर्स्ड TiO₂, कैरियर MFI मैचिंग और FPV स्क्रीनिंग पर तकनीकी विश्लेषण।",
    },
    externalUrl: "https://isomaxmb.com/",
    externalLabel: { en: "Read on isomaxmb.com", hi: "isomaxmb.com पर पढ़ें" },
    image: "/assets/custom/venture-masterbatches.jpg",
    isPlaceholderImage: false,
    status: "verified",
  },

  // Pending Review — Nov 2026 HCG
  {
    id: "hcg-kallur-2026",
    date: "2026-11-10",
    displayDate: { en: "Nov 2026", hi: "नवंबर 2026" },
    year: "2026",
    category: "partnership",
    categoryLabel: { en: "Clinical Collaboration", hi: "क्लिनिकल सहयोग" },
    venture: "isomax",
    title: {
      en: "HCG Hospitals Clinical Collaboration",
      hi: "HCG हॉस्पिटल्स क्लिनिकल सहयोग",
    },
    location: "Bangalore, India",
    summary: {
      en: "Clinical dialogue with Dr. Kumar G. Kallur, Director of Molecular Imaging, HCG Bangalore.",
      hi: "Dr. Kumar G. Kallur (निदेशक, मॉलिक्यूलर इमेजिंग, HCG बेंगलुरु) के साथ क्लिनिकल संवाद।",
    },
    image: "/assets/custom/log-hcg.jpg",
    isPlaceholderImage: false,
    status: "pending_review",
    verificationNote: "Brief Only — verify manually on LinkedIn and request photos.",
  },

  // Pending Review — Nov 2026 CNBC-TV18
  {
    id: "cnbc-healthx-2026",
    date: "2026-11-05",
    displayDate: { en: "Nov 2026", hi: "नवंबर 2026" },
    year: "2026",
    category: "media",
    categoryLabel: { en: "Media & Forum", hi: "मीडिया एवं मंच" },
    venture: "isomax",
    title: {
      en: "CNBC-TV18 #HealthX Forum, New Delhi",
      hi: "CNBC-TV18 #HealthX फ़ोरम, नई दिल्ली",
    },
    location: "Taj Hotels, New Delhi",
    summary: {
      en: "Represented ISOMAX at the national healthcare leadership forum alongside Indian hospital leaders.",
      hi: "प्रमुख भारतीय स्वास्थ्य नेतृत्व के साथ राष्ट्रीय फ़ोरम में ISOMAX का प्रतिनिधित्व।",
    },
    image: "/assets/custom/log-healthx.jpg",
    isPlaceholderImage: false,
    status: "pending_review",
    verificationNote: "Brief Only — verify manually on LinkedIn and request event photos.",
  },

  // Verified — Masterbatches Insight (Oct 28, 2026)
  {
    id: "mb-blog-biopolymer-2026",
    date: "2026-10-28",
    displayDate: { en: "28 Oct 2026", hi: "28 अक्टूबर 2026" },
    year: "2026",
    category: "publication",
    categoryLabel: { en: "Technical Insight", hi: "तकनीकी लेख" },
    venture: "masterbatches",
    title: {
      en: "Coloring PLA, PBAT, PBS & PCL Without Compromising Compostability",
      hi: "कम्पोस्टेबिलिटी से समझौता किए बिना PLA, PBAT, PBS और PCL को रंगना",
    },
    summary: {
      en: "Formulation practices for bio-compatible carriers and heavy-metal-free pigments in compostable packaging.",
      hi: "कम्पोस्टेबल पैकेजिंग में बायो-अनुकूल कैरियर और हेवी-मेटल-फ़्री पिगमेंट के निर्माण सिद्धांत।",
    },
    externalUrl: "https://isomaxmb.com/",
    externalLabel: { en: "Read on isomaxmb.com", hi: "isomaxmb.com पर पढ़ें" },
    image: "/assets/custom/venture-masterbatches.jpg",
    isPlaceholderImage: false,
    status: "verified",
  },

  // Verified — EANM 2026 Congress, Vienna (with stale API status note)
  {
    id: "eanm-2026",
    date: "2026-10-17",
    displayDate: { en: "17–21 Oct 2026", hi: "17–21 अक्टूबर 2026" },
    year: "2026",
    category: "conference",
    categoryLabel: { en: "International Congress", hi: "अंतरराष्ट्रीय सम्मेलन" },
    venture: "isomax",
    title: {
      en: "EANM 2026 Congress, Vienna",
      hi: "EANM 2026 कांग्रेस, वियना",
    },
    location: "Vienna, Austria",
    booth: "Booth 305",
    summary: {
      en: "Listed in ISOMAX's live conference registry (isotopeimaging.com/api/conferences) at Booth 305 — European Association of Nuclear Medicine annual congress.",
      hi: "ISOMAX की लाइव कॉन्फ़्रेंस रजिस्ट्री (बूथ 305) में सूचीबद्ध — यूरोपीय एसोसिएशन ऑफ़ न्यूक्लियर मेडिसिन का वार्षिक सम्मेलन।",
    },
    badgeNote: {
      en: "CMS Note: API still shows status \"upcoming\" / attendanceConfirmed: false — awaiting Booth 305 photo & status update.",
      hi: "CMS नोट: API में अभी भी स्थिति \"upcoming\" है — बूथ 305 फ़ोटो एवं स्थिति अपडेट लंबित।",
    },
    image: "/assets/custom/log-eanm.jpg",
    isPlaceholderImage: false,
    status: "verified",
    verificationNote:
      "Verified in isotopeimaging.com/api/conferences; CMS flag needs updating from upcoming to attended.",
  },

  // Verified — Masterbatches Insight (Oct 5, 2026)
  {
    id: "mb-blog-ldr-2026",
    date: "2026-10-05",
    displayDate: { en: "5 Oct 2026", hi: "5 अक्टूबर 2026" },
    year: "2026",
    category: "publication",
    categoryLabel: { en: "Technical Insight", hi: "तकनीकी लेख" },
    venture: "masterbatches",
    title: {
      en: "Optimizing Let-Down Ratio (LDR) for Film Opacity and Resin Economics",
      hi: "फ़िल्म अपारदर्शिता और रेज़िन लागत दक्षता हेतु लेट-डाउन अनुपात (LDR) का अनुकूलन",
    },
    summary: {
      en: "Dosage optimization guidelines balancing hiding power, surface quality, and concentrate consumption.",
      hi: "अपारदर्शिता, सतह गुणवत्ता और कंसंट्रेट खपत के बीच संतुलन स्थापित करने हेतु डोज़िंग दिशानिर्देश।",
    },
    externalUrl: "https://isomaxmb.com/",
    externalLabel: { en: "Read on isomaxmb.com", hi: "isomaxmb.com पर पढ़ें" },
    image: "/assets/custom/venture-masterbatches.jpg",
    isPlaceholderImage: false,
    status: "verified",
  },

  // Verified — Masterbatches Insight (Sep 19, 2026)
  {
    id: "mb-blog-hals-2026",
    date: "2026-09-19",
    displayDate: { en: "19 Sep 2026", hi: "19 सितंबर 2026" },
    year: "2026",
    category: "publication",
    categoryLabel: { en: "Technical Insight", hi: "तकनीकी लेख" },
    venture: "masterbatches",
    title: {
      en: "Extending Crop Cover & Mulch Film Lifespan with HALS UV Masterbatches",
      hi: "HALS UV मास्टरबैच के साथ फ़सल कवर और मल्च फ़िल्म का जीवनकाल बढ़ाना",
    },
    summary: {
      en: "Protecting outdoor agricultural films and non-woven covers from photodegradation across harsh Indian seasons.",
      hi: "कठोर मौसम में कृषि फ़िल्मों और नॉन-वोवन कवर को UV क्षरण से सुरक्षित रखने की तकनीक।",
    },
    externalUrl: "https://isomaxmb.com/",
    externalLabel: { en: "Read on isomaxmb.com", hi: "isomaxmb.com पर पढ़ें" },
    image: "/assets/custom/venture-masterbatches.jpg",
    isPlaceholderImage: false,
    status: "verified",
  },

  // Pending Review — Sep 2026 SIP Vision 2050
  {
    id: "sip-vision-2050",
    date: "2026-09-01",
    displayDate: { en: "Sep 2026", hi: "सितंबर 2026" },
    year: "2026",
    category: "foundation",
    categoryLabel: { en: "Foundation Milestone", hi: "फ़ाउंडेशन पहल" },
    venture: "sip",
    title: {
      en: 'SIP Foundation "Vision 2050"',
      hi: 'SIP फ़ाउंडेशन "विज़न 2050"',
    },
    location: "New Delhi, India",
    summary: {
      en: "Long-term blueprint uniting inner peace awareness with sustained humanitarian service.",
      hi: "आंतरिक शांति जागरूकता को दीर्घकालिक मानव सेवा से जोड़ने की दूरदर्शी रूपरेखा।",
    },
    image: "/assets/custom/log-vision2050.jpg",
    isPlaceholderImage: false,
    status: "pending_review",
    verificationNote: "Brief Only — verify post/announcement on LinkedIn.",
  },

  // Verified — SNMI Northern Chapter 2026 (Jun 6, 2026)
  {
    id: "snmi-north-2026",
    date: "2026-06-06",
    displayDate: { en: "6 Jun 2026", hi: "6 जून 2026" },
    year: "2026",
    category: "conference",
    categoryLabel: { en: "Annual Conference", hi: "वार्षिक सम्मेलन" },
    venture: "isomax",
    title: {
      en: "SNMI Northern Chapter Annual Conference 2026",
      hi: "SNMI नॉर्दर्न चैप्टर वार्षिक सम्मेलन 2026",
    },
    location: "Radisson Blu, Kaushambi, Delhi NCR",
    summary: {
      en: "Attendance confirmed via ISOMAX conference API and cross-verified with Sudhir Verma's LinkedIn post.",
      hi: "ISOMAX कॉन्फ़्रेंस API और लिंक्डइन पोस्ट द्वारा उपस्थिति सत्यापित।",
    },
    externalUrl:
      "https://www.linkedin.com/posts/sudhir-verma-9a946b17_snmi-northern-chapter-activity-7469395391491280901-8l1Z",
    externalLabel: { en: "View LinkedIn Post", hi: "लिंक्डइन पोस्ट देखें" },
    image: "/assets/custom/log-berlin.jpg",
    isPlaceholderImage: false,
    status: "verified",
  },

  // Verified — AOCNMB 2025 · 57th SNMICON (Dec 4–7, 2025)
  {
    id: "aocnmb-2025",
    date: "2025-12-04",
    displayDate: { en: "4–7 Dec 2025", hi: "4–7 दिसंबर 2025" },
    year: "2025",
    category: "conference",
    categoryLabel: { en: "International Congress", hi: "अंतरराष्ट्रीय सम्मेलन" },
    venture: "isomax",
    title: {
      en: "AOCNMB 2025 · 57th SNMICON, Chennai",
      hi: "AOCNMB 2025 · 57वाँ SNMICON, चेन्नई",
    },
    location: "ITC Grand Chola, Chennai",
    booth: "Booth P19",
    summary: {
      en: "Exhibited ISOMAX's end-to-end nuclear medicine capabilities at Booth P19 during the Asia Oceania Congress of Nuclear Medicine and Biology.",
      hi: "एशिया ओशिनिया कांग्रेस ऑफ़ न्यूक्लियर मेडिसिन एंड बायोलॉजी में बूथ P19 पर ISOMAX की संपूर्ण क्षमताओं का प्रदर्शन।",
    },
    externalUrl:
      "https://www.linkedin.com/posts/sudhir-verma-9a946b17_booth-p19-asiaoceaniacongressofnuclearmedicine-activity-7397889482647248896-38VB",
    externalLabel: { en: "View LinkedIn Post", hi: "लिंक्डइन पोस्ट देखें" },
    image: "/assets/custom/log-berlin.jpg",
    isPlaceholderImage: false,
    status: "verified",
  },
];
