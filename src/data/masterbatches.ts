import type {
  BiText,
  MasterbatchInsight,
  PolymerCategory,
  PolymerGrade,
} from "./types";

export const MASTERBATCHES_OVERVIEW = {
  id: "masterbatches",
  name: "ISOMAX Masterbatches™",
  parentEntity: "Isomax Innovations & Isotope Imaging Pvt. Ltd.",
  partnerName: "R.S. PolyTech India (RSPTI Masterbatches)",
  partnerMeta: {
    en: "Bhiwadi, Rajasthan · Est. 2009 · ISO 9001:2015",
    hi: "भिवाड़ी, राजस्थान · स्थापित 2009 · ISO 9001:2015",
  } satisfies BiText,
  website: "https://isomaxmb.com/",
  logo: "/assets/logos/isomaxmb-logo.jpg",
  icon: "/assets/logos/isomaxmb-icon.svg",
  placeholderPlantImage: "/assets/custom/venture-masterbatches.jpg",
  capacityMtpa: 24000,
  capacityLabel: "24,000 MTPA",
  taglines: [
    {
      en: "Innovating Polymer Solutions Globally",
      hi: "वैश्विक स्तर पर पॉलिमर समाधानों में नवाचार",
    },
    {
      en: "ISOMAX = Innovation in Every Granule.",
      hi: "ISOMAX = हर दाने में नवाचार।",
    },
    {
      en: "Innovate. Elevate. Sustain",
      hi: "नवाचार। उन्नयन। स्थिरता।",
    },
  ] satisfies BiText[],
  summary: {
    en: "A 24,000 MTPA twin-screw polymer and non-woven fabric masterbatch venture in North India in strategic partnership with R.S. PolyTech India (RSPTI, Bhiwadi). Built around spectrophotometer color matching, MFI validation, dispersion screening, and thermal stability QC.",
    hi: "R.S. PolyTech India (RSPTI, भिवाड़ी) के साथ रणनीतिक साझेदारी में उत्तर भारत का 24,000 MTPA ट्विन-स्क्रू पॉलिमर एवं नॉन-वोवन फ़ैब्रिक मास्टरबैच उद्यम। स्पेक्ट्रोफ़ोटोमीटर कलर मैचिंग, MFI सत्यापन, डिस्पर्शन स्क्रीनिंग और थर्मल स्थिरता QC से सुसज्जित।",
  } satisfies BiText,
  units: [
    {
      id: "unit-1",
      name: "Unit I — Mfg. & QC Lab",
      address:
        "H-390, RIICO Industrial Area, Khushkhera, Bhiwadi, Tehsil Tijara, Distt. Alwar, Rajasthan – 301707",
    },
    {
      id: "unit-2",
      name: "Unit II — Mfg. & Compounding",
      address:
        "G1-383, G1-384 & G1-508, RIICO Industrial Area, Khushkhera, Tehsil Tijara, Distt. Alwar, Rajasthan – 301707",
    },
  ],
  qcCapabilities: [
    { en: "Spectrophotometer Color Matching", hi: "स्पेक्ट्रोफ़ोटोमीटर कलर मैचिंग" },
    { en: "Melt Flow Index (MFI) Validation", hi: "मेल्ट फ़्लो इंडेक्स (MFI) सत्यापन" },
    { en: "Dispersion & Filter Pressure Screening", hi: "डिस्पर्शन एवं फ़िल्टर प्रेशर स्क्रीनिंग" },
    { en: "Thermal Stability Testing", hi: "थर्मल स्थिरता परीक्षण" },
  ] satisfies BiText[],
  packaging: [
    {
      en: "25 kg moisture-barrier bags",
      hi: "25 किग्रा मॉइश्चर-बैरियर बैग",
    },
    {
      en: "1,000 kg palletized jumbo bags",
      hi: "1,000 किग्रा पैलेटाइज़्ड जंबो बैग",
    },
  ] satisfies BiText[],
  founderAttributionNote: {
    en: "isomaxmb.com does not yet list Sudhir Verma by name or show plant photography; photo plate uses an architectural SVG placeholder until real Bhiwadi imagery is supplied.",
    hi: "isomaxmb.com पर अभी सुधीर वर्मा का नाम या फ़ैक्टरी फ़ोटो उपलब्ध नहीं है; वास्तविक भिवाड़ी फ़ोटो मिलने तक आर्किटेक्चरल SVG प्लेसहोल्डर दिखाया गया है।",
  } satisfies BiText,
} as const;

export const POLYMER_CATEGORIES: Array<{
  id: PolymerCategory;
  label: BiText;
}> = [
  { id: "White", label: { en: "White", hi: "व्हाइट (सफ़ेद)" } },
  { id: "Black", label: { en: "Black", hi: "ब्लैक (काला)" } },
  { id: "Colour", label: { en: "Colour", hi: "कलर (रंगीन)" } },
  { id: "Additive", label: { en: "Additive", hi: "एडिटिव" } },
  { id: "UV Stabilizers", label: { en: "UV Stabilizers", hi: "UV स्टेबलाइज़र" } },
  {
    id: "Biodegradable & Compostable",
    label: { en: "Biodegradable & Compostable", hi: "बायोडिग्रेडेबल व कम्पोस्टेबल" },
  },
  { id: "Filler", label: { en: "Filler", hi: "फ़िलर" } },
  {
    id: "PET & Multi-Filament",
    label: { en: "PET & Multi-Filament", hi: "PET एवं मल्टी-फ़िलामेंट" },
  },
];

export const POLYMER_GRADES: PolymerGrade[] = [
  {
    code: "ISO-WHT-NW70",
    name: { en: "Rutile TiO₂ 70% Non-Woven White", hi: "रूटाइल TiO₂ 70% नॉन-वोवन व्हाइट" },
    category: "White",
    categoryLabel: { en: "White", hi: "व्हाइट" },
    carriers: ["PP", "PE"],
    processes: ["Spunbond Non-Woven", "Meltblown", "Composite"],
    ldrMin: 1.5,
    ldrMax: 4.0,
    ldrDefault: 2.5,
    isNonWoven: true,
    loadingNote: "70% Rutile TiO₂",
    description: {
      en: "Ultra-dispersed 70% rutile titanium dioxide white masterbatch engineered for zero spinneret clogging in high-speed spunbond and meltblown lines.",
      hi: "उच्च-गति स्पनबॉन्ड और मेल्टब्लोन लाइनों में शून्य स्पिनरेट क्लॉगिंग हेतु निर्मित अल्ट्रा-डिस्पर्स्ड 70% रूटाइल टाइटेनियम डाइऑक्साइड व्हाइट मास्टरबैच।",
    },
    applications: [
      { en: "Medical & hygiene non-wovens", hi: "मेडिकल व हाइजीन नॉन-वोवन" },
      { en: "Surgical gowns & masks", hi: "सर्जिकल गाउन एवं मास्क" },
      { en: "Carry bags & wraps", hi: "कैरी बैग व रैप्स" },
    ],
    status: "verified",
  },
  {
    code: "ISO-WHT-FL65",
    name: { en: "High-Opacity Film White", hi: "हाई-ओपेसिटी फ़िल्म व्हाइट" },
    category: "White",
    categoryLabel: { en: "White", hi: "व्हाइट" },
    carriers: ["PE", "LLDPE", "LDPE", "HDPE"],
    processes: ["Blown Film", "Cast Film", "Extrusion Coating"],
    ldrMin: 2.0,
    ldrMax: 6.0,
    ldrDefault: 3.5,
    isNonWoven: false,
    loadingNote: "65% TiO₂",
    description: {
      en: "High-opacity white concentrate balancing bright whiteness, smooth bubble stability, and resin economics for flexible packaging films.",
      hi: "लचीली पैकेजिंग फ़िल्मों के लिए उज्ज्वल सफ़ेदी, स्थिर बबल प्रोसेसिंग और लागत दक्षता का संतुलन देने वाला हाई-ओपेसिटी व्हाइट कंसंट्रेट।",
    },
    applications: [
      { en: "Milk & dairy pouches", hi: "दूध व डेयरी पाउच" },
      { en: "Courier & lamination films", hi: "कूरियर व लैमिनेशन फ़िल्में" },
      { en: "Shopping liners", hi: "शॉपिंग लाइनर" },
    ],
    status: "verified",
  },
  {
    code: "ISO-BLK-CB40",
    name: { en: "High-Jet Carbon Black UV Grade", hi: "हाई-जेट कार्बन ब्लैक UV ग्रेड" },
    category: "Black",
    categoryLabel: { en: "Black", hi: "ब्लैक" },
    carriers: ["PE", "PP", "LDPE", "HDPE"],
    processes: ["Blown Film", "Pipe Extrusion", "Injection Molding", "Non-Woven"],
    ldrMin: 1.5,
    ldrMax: 5.0,
    ldrDefault: 2.5,
    isNonWoven: true,
    loadingNote: "40% Carbon Black",
    description: {
      en: "Fine-particle carbon black concentrate delivering deep jetness, natural UV screening, and smooth surface finish across films, pipes, and fabrics.",
      hi: "फ़िल्मों, पाइपों और फ़ैब्रिक में गहरा कालापन, प्राकृतिक UV सुरक्षा और चिकनी सतह प्रदान करने वाला फ़ाइन-पार्टिकल कार्बन ब्लैक कंसंट्रेट।",
    },
    applications: [
      { en: "Agriculture mulch films", hi: "कृषि मल्च फ़िल्में" },
      { en: "HDPE/Drip irrigation pipes", hi: "HDPE/ड्रिप सिंचाई पाइप" },
      { en: "Geotextiles & industrial liners", hi: "जियोटेक्सटाइल व औद्योगिक लाइनर" },
    ],
    status: "verified",
  },
  {
    code: "ISO-COL-NW100",
    name: {
      en: "Custom Shade Non-Woven & Fiber",
      hi: "कस्टम शेड नॉन-वोवन एवं फ़ाइबर",
    },
    category: "Colour",
    categoryLabel: { en: "Colour", hi: "कलर" },
    carriers: ["PP", "PE", "PET"],
    processes: ["Spunbond Non-Woven", "Meltblown", "Fiber Spinning", "BCF"],
    ldrMin: 1.0,
    ldrMax: 4.0,
    ldrDefault: 2.0,
    isNonWoven: true,
    description: {
      en: "Spectrophotometer-matched custom colour masterbatches formulated for tight Delta-E tolerance and uninterrupted fine-denier spinning.",
      hi: "सटीक Delta-E टॉलरेंस और निर्बाध फ़ाइन-डेनियर स्पिनिंग हेतु स्पेक्ट्रोफ़ोटोमीटर से मैच किए गए कस्टम कलर मास्टरबैच।",
    },
    applications: [
      { en: "Brand-coded non-woven carry bags", hi: "ब्रांडेड नॉन-वोवन कैरी बैग" },
      { en: "Home furnishings & upholstery", hi: "होम फ़र्निशिंग व अपहोल्स्ट्री" },
      { en: "Apparel & hygiene accents", hi: "परिधान व हाइजीन उत्पाद" },
    ],
    status: "verified",
  },
  {
    code: "ISO-ADD-AM25",
    name: {
      en: "Anti-Microbial & Anti-Static Additive",
      hi: "एंटी-माइक्रोबियल एवं एंटी-स्टैटिक एडिटिव",
    },
    category: "Additive",
    categoryLabel: { en: "Additive", hi: "एडिटिव" },
    carriers: ["PP", "PE"],
    processes: ["Spunbond Non-Woven", "Meltblown", "Injection Molding", "Film"],
    ldrMin: 1.0,
    ldrMax: 3.0,
    ldrDefault: 1.5,
    isNonWoven: true,
    description: {
      en: "Dual-function performance additive reducing static buildup on high-speed lines while providing hygienic anti-microbial surface protection.",
      hi: "उच्च-गति लाइनों पर स्टैटिक बिल्डअप घटाने और स्वच्छ एंटी-माइक्रोबियल सतह सुरक्षा देने वाला दोहरा प्रदर्शन एडिटिव।",
    },
    applications: [
      { en: "Medical gowns, drapes & wipes", hi: "मेडिकल गाउन, ड्रेप्स व वाइप्स" },
      { en: "Cleanroom packaging", hi: "क्लीनरूम पैकेजिंग" },
      { en: "Consumer hygiene products", hi: "उपभोक्ता हाइजीन उत्पाद" },
    ],
    status: "verified",
  },
  {
    code: "ISO-ADD-FR30",
    name: {
      en: "Halogen-Free Flame Retardant",
      hi: "हैलोजन-फ़्री फ़्लेम रिटार्डेंट",
    },
    category: "Additive",
    categoryLabel: { en: "Additive", hi: "एडिटिव" },
    carriers: ["PP", "PE", "PA"],
    processes: ["Injection Molding", "Extrusion", "Non-Woven", "Cable Sheathing"],
    ldrMin: 4.0,
    ldrMax: 12.0,
    ldrDefault: 8.0,
    isNonWoven: true,
    description: {
      en: "Low-smoke, halogen-free flame retardant additive formulated for safer electrical, mobility, and industrial non-woven components.",
      hi: "सुरक्षित इलेक्ट्रिकल, मोबिलिटी और औद्योगिक नॉन-वोवन घटकों हेतु लो-स्मोक, हैलोजन-फ़्री फ़्लेम रिटार्डेंट एडिटिव।",
    },
    applications: [
      { en: "Electrical housings & conduits", hi: "इलेक्ट्रिकल हाउसिंग व कंड्यूट" },
      { en: "Automotive & transit fabrics", hi: "ऑटोमोटिव व ट्रांज़िट फ़ैब्रिक" },
      { en: "Industrial protective sheets", hi: "औद्योगिक सुरक्षात्मक शीट" },
    ],
    status: "verified",
  },
  {
    code: "ISO-UV-AG20",
    name: {
      en: "HALS Outdoor UV Shield",
      hi: "HALS आउटडोर UV शील्ड",
    },
    category: "UV Stabilizers",
    categoryLabel: { en: "UV Stabilizers", hi: "UV स्टेबलाइज़र" },
    carriers: ["PE", "PP", "LDPE", "LLDPE"],
    processes: ["Blown Film", "Raffia / Tape", "Non-Woven", "Roto Molding"],
    ldrMin: 1.0,
    ldrMax: 3.5,
    ldrDefault: 2.0,
    isNonWoven: true,
    description: {
      en: "Hindered Amine Light Stabilizer (HALS) concentrate protecting crop covers, greenhouse films, and outdoor textiles against photodegradation.",
      hi: "फ़सल कवर, ग्रीनहाउस फ़िल्मों और आउटडोर टेक्सटाइल को धूप से क्षरण से बचाने वाला हिंडर्ड अमीन लाइट स्टेबलाइज़र (HALS) कंसंट्रेट।",
    },
    applications: [
      { en: "Agricultural crop covers & mulch", hi: "कृषि फ़सल कवर व मल्च" },
      { en: "FIBC jumbo bags & woven sacks", hi: "FIBC जंबो बैग व वोवन सैक" },
      { en: "Shade nets & outdoor furniture", hi: "शेड नेट व आउटडोर फ़र्नीचर" },
    ],
    status: "verified",
  },
  {
    code: "ISO-BIO-PLA01",
    name: {
      en: "Biodegradable & Compostable Bio-Carrier",
      hi: "बायोडिग्रेडेबल व कम्पोस्टेबल बायो-कैरियर",
    },
    category: "Biodegradable & Compostable",
    categoryLabel: {
      en: "Biodegradable & Compostable",
      hi: "बायोडिग्रेडेबल व कम्पोस्टेबल",
    },
    carriers: ["PLA", "PBAT", "PBS", "PCL"],
    processes: ["Blown Film", "Injection Molding", "Sheet Extrusion", "Non-Woven"],
    ldrMin: 1.5,
    ldrMax: 4.0,
    ldrDefault: 2.5,
    isNonWoven: true,
    description: {
      en: "Bio-polymer compatible masterbatch formulated on PLA, PBAT, PBS, and PCL carriers so colour and additives never compromise compostability.",
      hi: "PLA, PBAT, PBS और PCL कैरियर पर निर्मित बायो-पॉलिमर मास्टरबैच, जो रंग व गुण देते हुए कम्पोस्टेबिलिटी को सुरक्षित रखता है।",
    },
    applications: [
      { en: "Compostable carry & garbage bags", hi: "कम्पोस्टेबल कैरी व कचरा बैग" },
      { en: "Sustainable food packaging", hi: "टिकाऊ खाद्य पैकेजिंग" },
      { en: "Eco-friendly mulch films", hi: "पर्यावरण-अनुकूल मल्च फ़िल्में" },
    ],
    status: "verified",
  },
  {
    code: "ISO-FIL-CC80",
    name: {
      en: "High-Loading CaCO₃ Filler",
      hi: "हाई-लोडिंग CaCO₃ फ़िलर",
    },
    category: "Filler",
    categoryLabel: { en: "Filler", hi: "फ़िलर" },
    carriers: ["PP", "PE", "LLDPE", "HDPE"],
    processes: ["Blown Film", "Raffia / Tape", "Non-Woven", "Injection Molding"],
    ldrMin: 5.0,
    ldrMax: 25.0,
    ldrDefault: 12.0,
    isNonWoven: true,
    loadingNote: "Up to 80% CaCO₃",
    description: {
      en: "Fine coated calcium carbonate filler masterbatch improving stiffness, dimensional stability, printability, and resin cost efficiency.",
      hi: "मज़बूती, आयामी स्थिरता, प्रिंटेबिलिटी और रेज़िन लागत दक्षता में सुधार करने वाला फ़ाइन कोटेड कैल्शियम कार्बोनेट फ़िलर मास्टरबैच।",
    },
    applications: [
      { en: "Woven sacks & raffia tapes", hi: "वोवन सैक व राफ़िया टेप" },
      { en: "Non-woven carry bags", hi: "नॉन-वोवन कैरी बैग" },
      { en: "Carry liners & thermoforming", hi: "कैरी लाइनर व थर्मोफ़ॉर्मिंग" },
    ],
    status: "verified",
  },
  {
    code: "ISO-PET-MF50",
    name: {
      en: "PET & Multi-Filament Spinning Concentrate",
      hi: "PET एवं मल्टी-फ़िलामेंट स्पिनिंग कंसंट्रेट",
    },
    category: "PET & Multi-Filament",
    categoryLabel: { en: "PET & Multi-Filament", hi: "PET एवं मल्टी-फ़िलामेंट" },
    carriers: ["PET", "PP", "PA"],
    processes: ["POY / FDY Spinning", "Multi-Filament", "BCF", "Non-Woven"],
    ldrMin: 1.0,
    ldrMax: 3.5,
    ldrDefault: 2.0,
    isNonWoven: true,
    description: {
      en: "High-temperature, low-filter-pressure spinning concentrate engineered for continuous PET, PP, and PA multi-filament yarn production.",
      hi: "निरंतर PET, PP और PA मल्टी-फ़िलामेंट यार्न उत्पादन के लिए निर्मित उच्च-तापमान, कम फ़िल्टर-प्रेशर स्पिनिंग कंसंट्रेट।",
    },
    applications: [
      { en: "Industrial yarns & webbing", hi: "औद्योगिक यार्न व वेबिंग" },
      { en: "Technical textiles & ropes", hi: "टेक्निकल टेक्सटाइल व रस्सियाँ" },
      { en: "Automotive carpets & fibers", hi: "ऑटोमोटिव कालीन व फ़ाइबर" },
    ],
    status: "verified",
  },
];

export const NON_WOVEN_SECTORS: Array<{
  id: string;
  title: BiText;
  description: BiText;
}> = [
  {
    id: "medical-hygiene",
    title: { en: "Medical & Hygiene", hi: "मेडिकल एवं हाइजीन" },
    description: {
      en: "Masks, surgical gowns, drapes, wipes, and absorbent topsheets with zero spinneret clogging.",
      hi: "मास्क, सर्जिकल गाउन, ड्रेप्स, वाइप्स और हाइजीन उत्पाद — शून्य स्पिनरेट क्लॉगिंग के साथ।",
    },
  },
  {
    id: "packaging-bags",
    title: { en: "Packaging & Carry Bags", hi: "पैकेजिंग एवं कैरी बैग" },
    description: {
      en: "High-opacity white, vibrant custom colours, and cost-effective CaCO₃ filler grades.",
      hi: "उच्च-अपारदर्शिता व्हाइट, आकर्षक कस्टम रंग और लागत-कुशल CaCO₃ फ़िलर ग्रेड।",
    },
  },
  {
    id: "agriculture",
    title: { en: "Agriculture", hi: "कृषि" },
    description: {
      en: "HALS UV-stabilized crop covers, frost blankets, and mulch films built for field longevity.",
      hi: "दीर्घायु हेतु HALS UV-स्टेबलाइज़्ड फ़सल कवर, फ़्रॉस्ट ब्लैंकेट और मल्च फ़िल्में।",
    },
  },
  {
    id: "industrial-geotextiles",
    title: { en: "Industrial & Geotextiles", hi: "औद्योगिक एवं जियोटेक्सटाइल" },
    description: {
      en: "High-jet black UV grades, flame-retardant additives, and durable civil engineering fabrics.",
      hi: "हाई-जेट ब्लैक UV ग्रेड, फ़्लेम-रिटार्डेंट एडिटिव और टिकाऊ सिविल इंजीनियरिंग फ़ैब्रिक।",
    },
  },
  {
    id: "household-furnishings",
    title: { en: "Household & Furnishings", hi: "घरेलू एवं फ़र्निशिंग" },
    description: {
      en: "Mattress ticking, sofa interlinings, and home décor fabrics in tight Delta-E shades.",
      hi: "मैट्रेस टिकिंग, सोफ़ा इंटरलाइनिंग और सटीक Delta-E शेड्स में होम डेकोर फ़ैब्रिक।",
    },
  },
];

export const MASTERBATCH_APPLICATIONS: BiText[] = [
  { en: "Spunbond Non-Woven Fabrics", hi: "स्पनबॉन्ड नॉन-वोवन फ़ैब्रिक" },
  { en: "Meltblown Filtration Fabrics", hi: "मेल्टब्लोन फ़िल्ट्रेशन फ़ैब्रिक" },
  { en: "Composite SMS / SMMS Fabrics", hi: "कम्पोज़िट SMS / SMMS फ़ैब्रिक" },
  { en: "Blown Packaging Films", hi: "ब्लोन पैकेजिंग फ़िल्में" },
  { en: "Cast & Lamination Films", hi: "कास्ट व लैमिनेशन फ़िल्में" },
  { en: "Raffia Tapes & Woven Sacks", hi: "राफ़िया टेप व वोवन सैक" },
  { en: "FIBC / Jumbo Bags", hi: "FIBC / जंबो बैग" },
  { en: "Injection Molded Components", hi: "इंजेक्शन मोल्डेड घटक" },
  { en: "HDPE & Irrigation Pipes", hi: "HDPE एवं सिंचाई पाइप" },
  { en: "Multi-Filament Yarns (POY/FDY)", hi: "मल्टी-फ़िलामेंट यार्न (POY/FDY)" },
  { en: "Sheet Extrusion & Thermoforming", hi: "शीट एक्सट्रूज़न व थर्मोफ़ॉर्मिंग" },
  { en: "Compostable Bio-Polymer Bags", hi: "कम्पोस्टेबल बायो-पॉलिमर बैग" },
  { en: "Agricultural Mulch & Crop Covers", hi: "कृषि मल्च व फ़सल कवर" },
  { en: "Geotextiles & Civil Liners", hi: "जियोटेक्सटाइल व सिविल लाइनर" },
];

export const MASTERBATCH_INSIGHTS: MasterbatchInsight[] = [
  {
    id: "mb-insight-spinneret",
    title: {
      en: "Preventing Spinneret & Filter Clogging in Spunbond Non-Woven Extrusion",
      hi: "स्पनबॉन्ड नॉन-वोवन एक्सट्रूज़न में स्पिनरेट और फ़िल्टर क्लॉगिंग को रोकना",
    },
    date: "2026-11-12",
    displayDate: { en: "12 Nov 2026", hi: "12 नवंबर 2026" },
    category: { en: "Non-Woven Engineering", hi: "नॉन-वोवन इंजीनियरिंग" },
    summary: {
      en: "How ultra-dispersed TiO₂, carrier MFI matching, and filter pressure value (FPV) screening sustain high-speed spinning uptime.",
      hi: "अल्ट्रा-डिस्पर्स्ड TiO₂, कैरियर MFI मैचिंग और FPV स्क्रीनिंग कैसे उच्च-गति स्पिनिंग अपटाइम बनाए रखते हैं।",
    },
    url: "https://isomaxmb.com/",
    readMinutes: 6,
    status: "verified",
  },
  {
    id: "mb-insight-biopolymer",
    title: {
      en: "Coloring PLA, PBAT, PBS & PCL Without Compromising Compostability",
      hi: "कम्पोस्टेबिलिटी से समझौता किए बिना PLA, PBAT, PBS और PCL को रंगना",
    },
    date: "2026-10-28",
    displayDate: { en: "28 Oct 2026", hi: "28 अक्टूबर 2026" },
    category: { en: "Sustainable Polymers", hi: "टिकाऊ पॉलिमर" },
    summary: {
      en: "Selecting bio-compatible carriers and heavy-metal-free pigments that preserve biodegradation performance in eco-packaging.",
      hi: "बायो-अनुकूल कैरियर और हेवी-मेटल-फ़्री पिगमेंट का चयन जो इको-पैकेजिंग में बायोडिग्रेडेशन बनाए रखते हैं।",
    },
    url: "https://isomaxmb.com/",
    readMinutes: 5,
    status: "verified",
  },
  {
    id: "mb-insight-ldr",
    title: {
      en: "Optimizing Let-Down Ratio (LDR) for Film Opacity and Resin Economics",
      hi: "फ़िल्म अपारदर्शिता और रेज़िन लागत दक्षता हेतु लेट-डाउन अनुपात (LDR) का अनुकूलन",
    },
    date: "2026-10-05",
    displayDate: { en: "5 Oct 2026", hi: "5 अक्टूबर 2026" },
    category: { en: "Process Optimization", hi: "प्रक्रिया अनुकूलन" },
    summary: {
      en: "Practical dosage calculation methods to achieve target opacity and colour uniformity without over-dosing concentrate.",
      hi: "अतिरिक्त कंसंट्रेट डोज़िंग के बिना वांछित अपारदर्शिता और रंग एकरूपता प्राप्त करने की व्यावहारिक गणना विधियाँ।",
    },
    url: "https://isomaxmb.com/",
    readMinutes: 5,
    status: "verified",
  },
  {
    id: "mb-insight-hals",
    title: {
      en: "Extending Crop Cover & Mulch Film Lifespan with HALS UV Masterbatches",
      hi: "HALS UV मास्टरबैच के साथ फ़सल कवर और मल्च फ़िल्म का जीवनकाल बढ़ाना",
    },
    date: "2026-09-19",
    displayDate: { en: "19 Sep 2026", hi: "19 सितंबर 2026" },
    category: { en: "UV Stabilization", hi: "UV स्थिरीकरण" },
    summary: {
      en: "Mitigating outdoor UV degradation and agro-chemical exposure across multi-season agricultural films and non-woven covers.",
      hi: "बहु-मौसमी कृषि फ़िल्मों और नॉन-वोवन कवर में आउटडोर UV क्षरण और कृषि-रसायन प्रभाव को कम करना।",
    },
    url: "https://isomaxmb.com/",
    readMinutes: 4,
    status: "verified",
  },
];
