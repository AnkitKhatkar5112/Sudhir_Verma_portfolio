import type {
  HospitalGroup,
  HospitalInstitution,
  HospitalLogo,
} from "./types";

export const HOSPITAL_LOGOS: HospitalLogo[] = [
  {
    id: "manipal",
    name: "Manipal Hospitals",
    src: "/assets/hospitals/logo-manipal.png",
    alt: { en: "Manipal Hospitals logo", hi: "मणिपाल हॉस्पिटल्स लोगो" },
    websiteUrl: "https://www.manipalhospitals.com",
  },
  {
    id: "aoi",
    name: "American Oncology Institute",
    src: "/assets/hospitals/logo-aoi.png",
    alt: {
      en: "American Oncology Institute logo",
      hi: "अमेरिकन ऑन्कोलॉजी इंस्टीट्यूट लोगो",
    },
    websiteUrl: "https://www.americanoncology.com",
  },
  {
    id: "hcg",
    name: "HCG Cancer Centre",
    src: "/assets/hospitals/logo-hcg.png",
    alt: { en: "HCG Cancer Centre logo", hi: "HCG कैंसर सेंटर लोगो" },
    websiteUrl: "https://www.hcghospitals.com",
  },
  {
    id: "narayana",
    name: "Narayana Health",
    src: "/assets/hospitals/logo-narayana.png",
    alt: { en: "Narayana Health logo", hi: "नारायण हेल्थ लोगो" },
    websiteUrl: "https://www.narayanahealth.org",
  },
  {
    id: "cytecare",
    name: "Cytecare Hospitals",
    src: "/assets/hospitals/logo-cytecare.png",
    alt: { en: "Cytecare Hospitals logo", hi: "साइटकेयर हॉस्पिटल्स लोगो" },
    websiteUrl: "https://cytecare.com",
  },
  {
    id: "kims",
    name: "KIMS Healthcare",
    src: "/assets/hospitals/logo-kims.png",
    alt: { en: "KIMS Healthcare logo", hi: "KIMS हेल्थकेयर लोगो" },
    websiteUrl: "https://www.kimshospitals.com",
  },
  {
    id: "aster",
    name: "Aster DM Healthcare",
    src: "/assets/hospitals/logo-aster.png",
    alt: { en: "Aster DM Healthcare logo", hi: "एस्टर डीएम हेल्थकेयर लोगो" },
    websiteUrl: "https://www.asterhospitals.in",
  },
  {
    id: "blk-max",
    name: "BLK-Max Super Speciality Hospital",
    src: "/assets/hospitals/logo-blk-max.png",
    alt: {
      en: "BLK-Max Super Speciality Hospital logo",
      hi: "BLK-मैक्स सुपर स्पेशियलिटी हॉस्पिटल लोगो",
    },
    websiteUrl: "https://www.blkmaxhospital.com",
  },
  {
    id: "artemis",
    name: "Artemis Hospital",
    src: "/assets/hospitals/logo-artemis.png",
    alt: { en: "Artemis Hospital logo", hi: "आर्टेमिस हॉस्पिटल लोगो" },
    websiteUrl: "https://www.artemishospitals.com",
  },
  {
    id: "aditya-birla",
    name: "Aditya Birla Memorial Hospital",
    src: "/assets/hospitals/logo-aditya-birla.png",
    alt: {
      en: "Aditya Birla Memorial Hospital logo",
      hi: "आदित्य बिड़ला मेमोरियल हॉस्पिटल लोगो",
    },
    websiteUrl: "https://adityabirlahospital.com",
  },
];

const CORPORATE_LABEL = {
  en: "Corporate Hospital Group",
  hi: "कॉर्पोरेट अस्पताल समूह",
};
const COLLEGE_LABEL = {
  en: "Medical College & Apex Teaching Hospital",
  hi: "मेडिकल कॉलेज एवं शीर्ष शिक्षण अस्पताल",
};
const PRIVATE_LABEL = {
  en: "Private Diagnostic & Cancer Centre",
  hi: "निजी डायग्नोस्टिक एवं कैंसर केंद्र",
};

export const CORPORATE_HOSPITALS: HospitalInstitution[] = [
  { id: "corp-01", name: "Manipal Corporate Group", category: "corporate", categoryLabel: CORPORATE_LABEL, isNemaReference: true, status: "verified" },
  { id: "corp-02", name: "Cancer Centre of America (CCA)", category: "corporate", categoryLabel: CORPORATE_LABEL, status: "verified" },
  { id: "corp-03", name: "American Oncology Institute (AOI)", category: "corporate", categoryLabel: CORPORATE_LABEL, status: "verified" },
  { id: "corp-04", name: "HCG Corporate Group", category: "corporate", categoryLabel: CORPORATE_LABEL, status: "verified" },
  { id: "corp-05", name: "Nuclear Healthcare Limited (Thyrocare)", category: "corporate", categoryLabel: CORPORATE_LABEL, isNemaReference: true, status: "verified" },
  { id: "corp-06", name: "Narayana Hrudayalaya Ltd.", city: "Bangalore", category: "corporate", categoryLabel: CORPORATE_LABEL, status: "verified" },
  { id: "corp-07", name: "Aster DM Healthcare", city: "Kochi", category: "corporate", categoryLabel: CORPORATE_LABEL, isNemaReference: true, status: "verified" },
  { id: "corp-08", name: "Aditya Birla Hospital", city: "Pune", category: "corporate", categoryLabel: CORPORATE_LABEL, status: "verified" },
  { id: "corp-09", name: "Sahrudaya Health Care / Medicover", city: "Kakinada", category: "corporate", categoryLabel: CORPORATE_LABEL, status: "verified" },
  { id: "corp-10", name: "Cytecare Hospitals", city: "Bangalore", category: "corporate", categoryLabel: CORPORATE_LABEL, status: "verified" },
];

export const MEDICAL_COLLEGES: HospitalInstitution[] = [
  { id: "med-01", name: "AIIMS New Delhi", city: "New Delhi", category: "medical_college", categoryLabel: COLLEGE_LABEL, status: "verified" },
  { id: "med-02", name: "AIIMS Bhubaneshwar", city: "Bhubaneshwar", category: "medical_college", categoryLabel: COLLEGE_LABEL, status: "verified" },
  { id: "med-03", name: "Bhandari Medical College", city: "Indore", category: "medical_college", categoryLabel: COLLEGE_LABEL, status: "verified" },
  { id: "med-04", name: "Mahatma Gandhi Medical College", city: "Jaipur", category: "medical_college", categoryLabel: COLLEGE_LABEL, status: "verified" },
  { id: "med-05", name: "State Cancer Institute / SMS Medical College", city: "Jaipur", category: "medical_college", categoryLabel: COLLEGE_LABEL, status: "verified" },
  { id: "med-06", name: "Chirayu Medical College", city: "Bhopal", category: "medical_college", categoryLabel: COLLEGE_LABEL, status: "verified" },
  { id: "med-07", name: "Shree Balaji Medical College", city: "Chennai", category: "medical_college", categoryLabel: COLLEGE_LABEL, status: "verified" },
  { id: "med-08", name: "PSG Hospital", city: "Coimbatore", category: "medical_college", categoryLabel: COLLEGE_LABEL, status: "verified" },
  { id: "med-09", name: "CIIGMA / Emerald Hospital", city: "Aurangabad", category: "medical_college", categoryLabel: COLLEGE_LABEL, status: "verified" },
];

export const PRIVATE_CENTRES: HospitalInstitution[] = [
  { id: "priv-01", name: "Venkateshwara Hospital", city: "Dwarka", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-02", name: "EmRALD Medical Research / CIIGMA", city: "Aurangabad", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-03", name: "Rajiv Gandhi Cancer Institute & Research Centre", city: "Rohini, Delhi", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-04", name: "Max Super Specialty Hospital", city: "Mohali", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-05", name: "Mallareddy Narayana", city: "Hyderabad", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-06", name: "Sanya Diagnostic Centre", city: "Indore", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-07", name: "Siddhivinayak Cancer Hospital", city: "Miraj", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-08", name: "Homi Bhabha Cancer Hospital & Research Centre", city: "Visakhapatnam", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-09", name: "St Gregorios Medical Mission", city: "Pathanamthitta", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-10", name: "Kiran Nuclear Medicine", city: "Solapur", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-11", name: "Netaji Subhash Chandra Bose Cancer Hospital", city: "Kolkata", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-12", name: "Max Super Speciality Hospital", city: "Shalimar Bagh", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-13", name: "Shree Maata Vaishno Devi Narayana", city: "Katra", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-14", name: "Doctors' Molecular & Imaging Sciences", city: "Trichy", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-15", name: "KIMS Healthcare Management Ltd.", city: "Trivandrum", category: "private_centre", categoryLabel: PRIVATE_LABEL, isNemaReference: true, status: "verified" },
  { id: "priv-16", name: "BLK-Max Super Speciality Hospital", city: "Delhi", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-17", name: "CAPITOL Hospital", city: "Jalandhar", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-18", name: "Health City Hospital", city: "Guwahati", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-19", name: "Shanya Global & Research", city: "Lucknow", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-20", name: "Kalpana Advanced Imaging", city: "Patna", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-21", name: "Nayati Hospital", city: "Delhi", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-22", name: "Carcinova Cancer Hospital", city: "Cuttack", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-23", name: "Nucleus Solapur Cancer Centre", city: "Solapur", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-24", name: "Navasari Cancer Care Foundation", city: "Gujarat", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-25", name: "Artemis Hospital", city: "Gurgaon", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-26", name: "Malabar Institute", city: "Kerala", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-27", name: "AMRI Hospitals", city: "Guwahati", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-28", name: "Molecular Imaging Diagnostic Centre", city: "Delhi-NCR", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-29", name: "Sparemachines", city: "Delhi", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-30", name: "KK Medicare Spiral PET CT", city: "Chandigarh", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-31", name: "Solaris Medicare", city: "Aurangabad", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-32", name: "SPECT Lab Nuclear Medicine Services", city: "Pune", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-33", name: "Sri Ramakrishna Hospital", city: "Coimbatore", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
  { id: "priv-34", name: "NucleoMed Diagnostics", city: "Guwahati", category: "private_centre", categoryLabel: PRIVATE_LABEL, status: "verified" },
];

export const ALL_HOSPITALS: HospitalInstitution[] = [
  ...CORPORATE_HOSPITALS,
  ...MEDICAL_COLLEGES,
  ...PRIVATE_CENTRES,
];

export const HOSPITAL_GROUPS: HospitalGroup[] = [
  {
    id: "corporate",
    title: {
      en: "Corporate Hospital Groups",
      hi: "कॉर्पोरेट अस्पताल समूह",
    },
    description: {
      en: "Pan-India multi-specialty and oncology chains supported across calibration, QA, and turnkey nuclear medicine.",
      hi: "कैलिब्रेशन, गुणवत्ता आश्वासन और टर्नकी न्यूक्लियर मेडिसिन में सेवित अखिल भारतीय अस्पताल श्रृंखलाएँ।",
    },
    count: CORPORATE_HOSPITALS.length,
    institutions: CORPORATE_HOSPITALS,
  },
  {
    id: "medical_college",
    title: {
      en: "Medical Colleges & Apex Teaching Hospitals",
      hi: "मेडिकल कॉलेज एवं शीर्ष शिक्षण अस्पताल",
    },
    description: {
      en: "Premier public and teaching institutions including AIIMS New Delhi and AIIMS Bhubaneshwar.",
      hi: "AIIMS नई दिल्ली और AIIMS भुवनेश्वर सहित प्रमुख सरकारी एवं शिक्षण संस्थान।",
    },
    count: MEDICAL_COLLEGES.length,
    institutions: MEDICAL_COLLEGES,
  },
  {
    id: "private_centre",
    title: {
      en: "Private Diagnostic & Cancer Centres",
      hi: "निजी डायग्नोस्टिक एवं कैंसर केंद्र",
    },
    description: {
      en: "Regional molecular imaging hubs, standalone PET/CT centres, and specialist oncology hospitals.",
      hi: "क्षेत्रीय मॉलिक्यूलर इमेजिंग हब, PET/CT केंद्र और विशेषज्ञ ऑन्कोलॉजी अस्पताल।",
    },
    count: PRIVATE_CENTRES.length,
    institutions: PRIVATE_CENTRES,
  },
];

export const TOTAL_VERIFIED_INSTITUTIONS = ALL_HOSPITALS.length; // 53
