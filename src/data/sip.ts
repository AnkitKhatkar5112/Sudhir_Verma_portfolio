import type { BiText, SipInitiative, YouTubeVideo } from "./types";

export const SIP_OVERVIEW = {
  id: "sip",
  name: "SIP Foundation",
  fullName: "SIP Foundation — Science of Inner Peace",
  hindiName: "SIP फ़ाउंडेशन — आंतरिक शांति का विज्ञान",
  establishedYear: 2024,
  city: "New Delhi, India",
  founder: "Sudhir Verma",
  website: "https://sipfoundation.org/",
  youtubeChannelUrl: "https://www.youtube.com/@ScienceofInnerPeace",
  instagramUrl: "https://www.instagram.com/science.of.inner.peace",
  linkedinUrl:
    "https://www.linkedin.com/company/sip-foundation-science-of-inner-peace/home/",
  phoneDisplay: "+91 93057 22257",
  phoneHref: "tel:+919305722257",
  logo: "/assets/logos/sip-logo.jpg",
  icon: "/assets/logos/sip-icon.png",
  tagline: {
    en: "Peace Doesn't Come From Outside. It Begins Within.",
    hi: "शांति बाहर से नहीं आती। यह भीतर से शुरू होती है।",
  } satisfies BiText,
  rationalMotto: {
    en: "Faith Without Blind Superstition",
    hi: "बिना अंधविश्वास की आस्था",
  } satisfies BiText,
  missionScaleReference: {
    en: "1 Billion People Mission — For Inner Peace & Global Healing",
    hi: "1 Billion लोगों का मिशन.. Inner Peace, और Global Healing के लिए",
  } satisfies BiText,
  philosophy: {
    en: "Founded in 2024 in New Delhi, SIP Foundation explores timeless Santmat wisdom and Surat Shabad Yoga (the yoga of the divine inner sound current) as an experiential inner science—pairing deep reverence with rational inquiry, compassion, and practical daily service.",
    hi: "वर्ष 2024 में नई दिल्ली में स्थापित SIP फ़ाउंडेशन कालजयी संतमत ज्ञान और सूरत शब्द योग (आंतरिक दिव्य ध्वनि धारा का योग) को एक अनुभवात्मक आंतरिक विज्ञान के रूप में प्रस्तुत करता है—जहाँ गहरी श्रद्धा तार्किक चिंतन, करुणा और व्यावहारिक सेवा से मिलती है।",
  } satisfies BiText,
  atmosphericImages: {
    dawnSanctuary: "/assets/custom/venture-sip.jpg",
    innerLamp: "/assets/custom/log-vision2050.jpg",
    morningMist: "/assets/custom/log-vision2050.jpg",
    sevaPlaceholder: "/assets/custom/venture-sip.jpg",
  },
  transparencyNote: {
    en: "Transparency Notice: As stated on sipfoundation.org/about, SIP Foundation currently publishes no 12A/80G/registration numbers, donation channels, or quantified impact counts until official documents are verified. Zero figures on this page are estimated or invented.",
    hi: "पारदर्शिता सूचना: sipfoundation.org/about के अनुसार, आधिकारिक दस्तावेज़ सत्यापित होने तक SIP फ़ाउंडेशन वर्तमान में कोई 12A/80G/पंजीकरण संख्या, दान लिंक या अनुमानित सेवा आँकड़े प्रकाशित नहीं करता है। इस पृष्ठ पर कोई भी आँकड़ा काल्पनिक नहीं है।",
  } satisfies BiText,
} as const;

export const SIP_VALUES: Array<{
  id: string;
  label: BiText;
  description: BiText;
}> = [
  {
    id: "service",
    label: { en: "Service", hi: "सेवा" },
    description: {
      en: "Selfless community outreach rooted in humility and human dignity.",
      hi: "विनम्रता और मानव गरिमा में निहित निःस्वार्थ सामाजिक सेवा।",
    },
  },
  {
    id: "peace",
    label: { en: "Peace", hi: "शांति" },
    description: {
      en: "Cultivating stillness within before seeking harmony outside.",
      hi: "बाहरी सामंजस्य से पूर्व भीतर स्थिरता और शांति का विकास।",
    },
  },
  {
    id: "happiness",
    label: { en: "Happiness", hi: "आनंद" },
    description: {
      en: "Lasting contentment born from balance, gratitude, and clarity.",
      hi: "संतुलन, कृतज्ञता और स्पष्टता से उत्पन्न स्थायी संतोष।",
    },
  },
  {
    id: "spirituality",
    label: { en: "Spirituality", hi: "अध्यात्म" },
    description: {
      en: "Experiential inner science uniting Santmat wisdom with rational inquiry.",
      hi: "संतमत ज्ञान और तार्किक चिंतन को जोड़ने वाला अनुभवात्मक आंतरिक विज्ञान।",
    },
  },
  {
    id: "oneness",
    label: { en: "Oneness", hi: "एकात्मता" },
    description: {
      en: "Recognizing the shared human spirit beyond labels and boundaries.",
      hi: "सीमाओं और भेदभाव से परे साझा मानवीय चेतना की पहचान।",
    },
  },
];

export const SIP_INITIATIVES: SipInitiative[] = [
  {
    id: "spiritual-awareness",
    index: "01",
    title: {
      en: "Spiritual Awareness & Inner Science",
      hi: "आध्यात्मिक जागरूकता एवं आंतरिक विज्ञान",
    },
    subtitle: {
      en: "Bilingual discourses & video series",
      hi: "द्विभाषी प्रवचन व वीडियो श्रृंखला",
    },
    description: {
      en: "Accessible English & Hindi reflections via @ScienceofInnerPeace spanning Santmat Series, Rational Faith, Youth & Character, and Healing & Harmony.",
      hi: "@ScienceofInnerPeace के माध्यम से संतमत श्रृंखला, तार्किक आस्था, युवा एवं चरित्र, और हीलिंग व सामंजस्य पर सुलभ अंग्रेज़ी व हिंदी संवाद।",
    },
    image: "/assets/custom/log-vision2050.jpg",
    isPlaceholder: false,
    status: "verified",
  },
  {
    id: "free-meal-seva",
    index: "02",
    title: {
      en: "Free Meal Services (Seva)",
      hi: "निःशुल्क भोजन सेवा",
    },
    subtitle: {
      en: "New Delhi community food outreach",
      hi: "नई दिल्ली सामुदायिक भोजन पहल",
    },
    description: {
      en: "Compassionate, dignity-first community meal initiatives in New Delhi. Verified meal counts are withheld until official audited records are published.",
      hi: "नई दिल्ली में संवेदनशील और सम्मानजनक सामुदायिक भोजन पहल। आधिकारिक ऑडिट रिकॉर्ड प्रकाशित होने तक संख्यात्मक आँकड़े प्रकाशित नहीं किए जाते।",
    },
    image: "/assets/custom/venture-sip.jpg",
    isPlaceholder: false,
    status: "verified",
  },
  {
    id: "medical-camps",
    index: "03",
    title: {
      en: "Affordable Healthcare & Medical Camps",
      hi: "सुलभ स्वास्थ्य सेवा एवं चिकित्सा शिविर",
    },
    subtitle: {
      en: "Preventive awareness & pro-bono clinician support",
      hi: "निवारक जागरूकता व स्वैच्छिक चिकित्सकीय सहयोग",
    },
    description: {
      en: "Preventive health literacy and community-focused clinical camps aimed at bringing attentive care closer to underserved families.",
      hi: "वंचित परिवारों तक सुलभ देखभाल पहुँचाने हेतु निवारक स्वास्थ्य जागरूकता और सामुदायिक चिकित्सा शिविर।",
    },
    image: "/assets/custom/venture-sip.jpg",
    isPlaceholder: false,
    status: "verified",
  },
  {
    id: "youth-empowerment",
    index: "04",
    title: {
      en: "Awareness & Youth Empowerment",
      hi: "जागरूकता एवं युवा सशक्तिकरण",
    },
    subtitle: {
      en: "Careers & Character · Strong Body, Calm Mind",
      hi: "करियर और चरित्र · सशक्त शरीर, शांत मन",
    },
    description: {
      en: "Mentorship encouraging young Indians to pair academic and career ambition with self-discipline, inner poise, and ethical character.",
      hi: "युवाओं को शैक्षणिक व व्यावसायिक लक्ष्यों के साथ आत्म-अनुशासन, मानसिक शांति और नैतिक चरित्र विकसित करने के लिए मार्गदर्शन।",
    },
    image: "/assets/custom/log-vision2050.jpg",
    isPlaceholder: false,
    status: "verified",
  },
];

export const SIP_VIDEO_SERIES = [
  "All",
  "Santmat Series",
  "Rational Faith",
  "Youth & Character",
  "Healing & Harmony",
] as const;

export const SIP_YOUTUBE_VIDEOS: YouTubeVideo[] = [
  {
    id: "8SJkZt-YR1U",
    title:
      "1 Billion लोगों का मिशन..Inner Peace, और Global Healing के लिए | 🌿प्रकृति से जुड़ें, खुद से जुड़ें |",
    displayTitle: {
      en: "Mission for 1 Billion People: Inner Peace & Global Healing",
      hi: "1 Billion लोगों का मिशन..Inner Peace, और Global Healing के लिए",
    },
    series: "Healing & Harmony",
    seriesLabel: { en: "Healing & Harmony", hi: "हीलिंग एवं सामंजस्य" },
    languageTag: "EN / HI",
    watchUrl: "https://www.youtube.com/watch?v=8SJkZt-YR1U",
    embedUrl: "https://www.youtube-nocookie.com/embed/8SJkZt-YR1U",
    thumbnailUrl: "https://i.ytimg.com/vi/8SJkZt-YR1U/hqdefault.jpg",
    summary: {
      en: "Reconnecting with nature and inner stillness as the foundation of global healing.",
      hi: "वैश्विक शांति और उपचार की नींव के रूप में प्रकृति और भीतर की स्थिरता से जुड़ना।",
    },
    status: "verified",
  },
  {
    id: "0hxssVoq4Xo",
    title:
      "Is this the beginning of India's Education Revolution? 🇮🇳 should build both Careers & Character.",
    displayTitle: {
      en: "Building Both Careers & Character: India's Education Vision",
      hi: "करियर और चरित्र दोनों का निर्माण: भारत की शिक्षा दृष्टि",
    },
    series: "Youth & Character",
    seriesLabel: { en: "Youth & Character", hi: "युवा एवं चरित्र" },
    languageTag: "EN",
    watchUrl: "https://www.youtube.com/watch?v=0hxssVoq4Xo",
    embedUrl: "https://www.youtube-nocookie.com/embed/0hxssVoq4Xo",
    thumbnailUrl: "https://i.ytimg.com/vi/0hxssVoq4Xo/hqdefault.jpg",
    summary: {
      en: "Why meaningful education must nurture ethical strength alongside professional capability.",
      hi: "सार्थक शिक्षा को व्यावसायिक कौशल के साथ नैतिक दृढ़ता का भी पोषण क्यों करना चाहिए।",
    },
    status: "verified",
  },
  {
    id: "Atr853U3gcU",
    title: '"रूह का उजाला, सबसे निराला।" The soul\'s light is ultimate.',
    displayTitle: {
      en: "The Soul's Light Is Ultimate",
      hi: '"रूह का उजाला, सबसे निराला।"',
    },
    series: "Santmat Series",
    seriesLabel: { en: "Santmat Series", hi: "संतमत श्रृंखला" },
    languageTag: "EN / HI",
    watchUrl: "https://www.youtube.com/watch?v=Atr853U3gcU",
    embedUrl: "https://www.youtube-nocookie.com/embed/Atr853U3gcU",
    thumbnailUrl: "https://i.ytimg.com/vi/Atr853U3gcU/hqdefault.jpg",
    summary: {
      en: "A contemplative reflection on inner illumination drawn from timeless Santmat teachings.",
      hi: "कालजयी संतमत शिक्षाओं से प्रेरित आंतरिक प्रकाश पर एक चिंतनशील संदेश।",
    },
    status: "verified",
  },
  {
    id: "Pvf-gyeLmTI",
    title:
      "LOST IN NATURE, FOUND WITHIN. When the world becomes quiet, we can finally hear what is within.",
    displayTitle: {
      en: "Lost in Nature, Found Within",
      hi: "प्रकृति में खो जाना, भीतर स्वयं को पाना",
    },
    series: "Healing & Harmony",
    seriesLabel: { en: "Healing & Harmony", hi: "हीलिंग एवं सामंजस्य" },
    languageTag: "EN",
    watchUrl: "https://www.youtube.com/watch?v=Pvf-gyeLmTI",
    embedUrl: "https://www.youtube-nocookie.com/embed/Pvf-gyeLmTI",
    thumbnailUrl: "https://i.ytimg.com/vi/Pvf-gyeLmTI/hqdefault.jpg",
    summary: {
      en: "When external noise softens, clarity and inner awareness naturally emerge.",
      hi: "जब बाहरी शोर थमता है, तो स्पष्टता और आंतरिक जागरूकता स्वाभाविक रूप से प्रकट होती है।",
    },
    status: "verified",
  },
  {
    id: "Ve52CO8EnPk",
    title:
      "Strong Body • Calm Mind 🧘‍♂️ ब्रह्मचर्य की शुरुआत त्याग से नहीं, संकल्प और self-control से होती है।",
    displayTitle: {
      en: "Strong Body · Calm Mind: Self-Control & Resolve",
      hi: "सशक्त शरीर · शांत मन: संकल्प और आत्म-नियंत्रण",
    },
    series: "Youth & Character",
    seriesLabel: { en: "Youth & Character", hi: "युवा एवं चरित्र" },
    languageTag: "EN / HI",
    watchUrl: "https://www.youtube.com/watch?v=Ve52CO8EnPk",
    embedUrl: "https://www.youtube-nocookie.com/embed/Ve52CO8EnPk",
    thumbnailUrl: "https://i.ytimg.com/vi/Ve52CO8EnPk/hqdefault.jpg",
    summary: {
      en: "Framing discipline and self-mastery as conscious strength rather than deprivation.",
      hi: "आत्म-अनुशासन और संयम को त्याग नहीं, बल्कि जागरूक शक्ति व संकल्प के रूप में समझना।",
    },
    status: "verified",
  },
  {
    id: "zILQ_xwTOGU",
    title:
      'शिव को खोजो नहीं… भीतर अनुभव करो।" ⭐ When the mind is pure, the Divine is not far away.',
    displayTitle: {
      en: "Don't Just Search Outside — Experience Within",
      hi: 'शिव को खोजो नहीं… भीतर अनुभव करो।"',
    },
    series: "Rational Faith",
    seriesLabel: { en: "Rational Faith", hi: "तार्किक आस्था" },
    languageTag: "EN / HI",
    watchUrl: "https://www.youtube.com/watch?v=zILQ_xwTOGU",
    embedUrl: "https://www.youtube-nocookie.com/embed/zILQ_xwTOGU",
    thumbnailUrl: "https://i.ytimg.com/vi/zILQ_xwTOGU/hqdefault.jpg",
    summary: {
      en: "An invitation to move from outward searching to direct inner clarity and stillness.",
      hi: "बाहरी खोज से आगे बढ़कर प्रत्यक्ष आंतरिक स्पष्टता और अनुभव की ओर आमंत्रण।",
    },
    status: "verified",
  },
];
