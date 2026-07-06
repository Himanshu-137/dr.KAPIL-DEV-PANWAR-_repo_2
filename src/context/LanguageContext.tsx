/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations['en']) => string;
}

const translations = {
  en: {
    // Navbar & Common
    navHome: "Home",
    navAbout: "About Dr. Panwar",
    navSpecialties: "Specialties",
    navBlog: "Education & Blog",
    navGallery: "Clinic Lab & Gallery",
    navContact: "Book & Contact",
    adminDesk: "Admin Desk",
    exitAdmin: "Exit Admin Portal",
    erHotline: "24/7 ER",
    scheduleConsultation: "Schedule Consultation",
    clinicTimings: "Today's Consultation Timings",
    timingsValue: "10:00 AM - 02:00 PM, 05:00 PM - 08:00 PM",
    emergencyGuidelines: "Emergency Guidelines",
    criticalCare: "24/7 critical gastrointestinal care hotline",
    bookPriority: "Book Priority Appointment",
    consultWhatsapp: "Consult on WhatsApp",
    callClinic: "Call Clinic",

    // Hero Section
    badgeText: "Premier Gastroenterology & Liver Center",
    heroTitle1: "Precision Gastro Care.",
    heroTitle2: "Award-Winning Healing.",
    heroDesc: "Consult with Dr. Kapil Dev Panwar, Senior Gastroenterologist & Hepatologist. Introducing western UP to advanced therapeutic endoscopy, non-invasive liver FibroScans, and personalized digestive wellness.",
    nmcBadge: "NMC Certified Practice",
    labBadge: "Hygienic Endoscopy Lab",
    hipaaBadge: "100% HIPAA Patient Safety",
    experienceLabel: "Clinical Experience",
    experienceValue: "15+ Years",
    experienceDetail: "Super-specialty gastroenterology care",
    patientsLabel: "Happy Patients",
    patientsDetail: "In Muzaffarnagar & western UP",
    endoscopyLabel: "Endoscopy Performed",
    endoscopyDetail: "Safe & painless therapeutic procedures",
    successLabel: "Success Rate",
    successDetail: "In advanced diagnostic screenings",

    // Doctor profile & cards
    verifiedSpecialist: "Verified Specialist",
    superSpecialty: "Super-Specialty Care",
    gastroDeg: "DM - GASTRO",
    drName: "Dr. Kapil Dev Panwar",
    drTitle: "Senior Consultant Gastroenterologist & Hepatologist",
    drBio: "Dr. Kapil Dev Panwar is a highly acclaimed, award-winning Senior Gastroenterologist based in Muzaffarnagar. Renowned for clinical excellence and compassionate patient care, he has pioneered modern therapeutic endoscopy, advanced liver diagnostics, and comprehensive inflammatory bowel disease (IBD) management in the region. Over his distinguished career of 15+ years, he has successfully performed thousands of complex colonoscopies, endoscopies, and ERCP procedures, saving countless lives with a philosophy of strict clinical safety and state-of-the-art technological adaptation.",

    // Patient Journey
    journeyTitle: "Your Healing Journey",
    journeySub: "A seamless, professional pathway from initial consultation to complete gut and liver wellness.",
    journeyStep1Title: "1. Advanced Consultation",
    journeyStep1Desc: "Meet Dr. Panwar for a comprehensive evaluation of your symptoms, medical history, and lifestyle.",
    journeyStep2Title: "2. Precise Diagnostics",
    journeyStep2Desc: "Undergo painless, high-definition screenings like Endoscopy, Colonoscopy, or FibroScan in our hygienic lab.",
    journeyStep3Title: "3. Targeted Therapeutics",
    journeyStep3Desc: "Receive a personalized, evidence-based medical treatment, diet guide, and therapeutic regimen.",
    journeyStep4Title: "4. Lasting Wellness",
    journeyStep4Desc: "Benefit from structured follow-ups, lifestyle counseling, and ongoing support to maintain optimal digestive health.",

    // Tech Section
    techTitle: "Pioneering Diagnostics & Medical Technology",
    techSub: "We combine world-class medical equipment with clinical expertise to offer painless, ultra-precise digestive diagnostics right here in Muzaffarnagar.",
    techFibroscan: "Transient Elastography (FibroScan)",
    techFibroscanDesc: "Non-invasive, painless assessment of liver stiffness and fatty change, avoiding the need for a liver biopsy in most cases.",
    techEndoscopy: "HD Narrow Band Imaging (NBI) Endoscopy",
    techEndoscopyDesc: "Advanced optical technology that enhances visual clarity of blood vessels and mucosal surfaces, enabling early detection of cancers.",
    techColonoscopy: "High-Definition Colonoscopy",
    techColonoscopyDesc: "Screening of the entire colon with instant polyp removal (polypectomy), preventing the development of colorectal cancers.",

    // Appointments / Contact Section
    contactTitle: "Plan Your Consultation",
    contactSub: "Schedule a secure, priority appointment with Dr. Kapil Dev Panwar. Our medical desk will confirm your slot within minutes.",
    fullName: "Patient's Full Name",
    phone: "Contact Mobile Number",
    phonePlaceholder: "Enter 10-digit mobile number",
    preferredDate: "Preferred Appointment Date",
    preferredTime: "Preferred Consultation Time",
    morningSlot: "Morning Session (10:00 AM - 02:00 PM)",
    eveningSlot: "Evening Session (05:00 PM - 08:00 PM)",
    selectConcern: "Primary Medical Concern",
    concernGeneral: "General Stomach Pain / Acidity",
    concernLiver: "Fatty Liver / Jaundice / Liver Disease",
    concernEndo: "Requires Endoscopy / Colonoscopy",
    concernIbd: "Colitis / Chronic Diarrhea / IBD",
    concernOther: "Other Gastrointestinal Concern",
    patientMessage: "Additional Patient Message (Optional)",
    patientMsgPlaceholder: "Describe any symptoms, past history, or special requests...",
    submitApp: "Confirm & Request Appointment",
    submitting: "Requesting Appointment...",
    appSuccess: "Appointment Request Submitted Successfully!",
    appSuccessDesc: "Our clinic desk will contact you shortly to verify your medical status and confirm your time slot.",
    emergencyNotice: "Critical Emergency Notice",
    emergencyNoticeDesc: "If the patient is experiencing active gastrointestinal bleeding, severe acute abdominal pain, or continuous vomiting, please directly call our emergency desk immediately.",

    // Footer
    footerDesc: "Providing world-class, super-specialty Gastroenterology, Hepatology, and therapeutic Endoscopy services in Muzaffarnagar, UP. Dedicated to patient safety, clinical excellence, and pain-free diagnostics.",
    quickLinks: "Quick Navigation",
    contactDetails: "Contact & Address",
    allRightsReserved: "All rights reserved. Muzaffarnagar Gastro & Liver Care Centre.",
    nmcNotice: "Certified and registered under National Medical Commission guidelines."
  },
  hi: {
    // Navbar & Common
    navHome: "मुख्य पृष्ठ",
    navAbout: "डॉ. पंवार के बारे में",
    navSpecialties: "विशेषताएं",
    navBlog: "स्वास्थ्य ब्लॉग",
    navGallery: "क्लिनिक लैब और गैलरी",
    navContact: "अपॉइंटमेंट और संपर्क",
    adminDesk: "एडमिन पोर्टल",
    exitAdmin: "एडमिन से बाहर निकलें",
    erHotline: "24/7 आपातकालीन",
    scheduleConsultation: "परामर्श का समय लें",
    clinicTimings: "आज के परामर्श का समय",
    timingsValue: "सुबह 10:00 बजे - दोपहर 02:00 बजे, शाम 05:00 बजे - रात 08:00 बजे",
    emergencyGuidelines: "आपातकालीन दिशानिर्देश",
    criticalCare: "24/7 आपातकालीन पेट और लिवर देखभाल हेल्पलाइन",
    bookPriority: "प्राथमिकता अपॉइंटमेंट बुक करें",
    consultWhatsapp: "व्हाट्सएप पर संपर्क करें",
    callClinic: "क्लिनिक को कॉल करें",

    // Hero Section
    badgeText: "अग्रणी गैस्ट्रोएंटरोलॉजी एवं लिवर सेंटर",
    heroTitle1: "सटीक पेट और लिवर उपचार।",
    heroTitle2: "भरोसेमंद और सफल इलाज।",
    heroDesc: "डॉ. कपिल देव पंवार, वरिष्ठ गैस्ट्रोएंट्रोलॉजिस्ट और हेपेटोलॉजिस्ट से परामर्श लें। पश्चिमी उत्तर प्रदेश में अत्याधुनिक एंडोस्कोपी, बिना चीड़-फाड़ के लिवर फाइब्रोस्कैन और पेट के रोगों का सटीक इलाज उपलब्ध है।",
    nmcBadge: "NMC प्रमाणित चिकित्सा",
    labBadge: "स्वच्छ एंडोस्कोपी लैब",
    hipaaBadge: "100% रोगी सुरक्षा व गोपनीयता",
    experienceLabel: "चिकित्सकीय अनुभव",
    experienceValue: "15+ वर्ष",
    experienceDetail: "सुपर-स्पेशियलिटी पेट और लिवर देखभाल",
    patientsLabel: "स्वस्थ व खुशहाल मरीज",
    patientsDetail: "मुजफ्फरनगर और पश्चिमी यूपी में",
    endoscopyLabel: "सफल एंडोस्कोपी",
    endoscopyDetail: "सुरक्षित और दर्द रहित आधुनिक प्रक्रियाएं",
    successLabel: "सफलता की दर",
    successDetail: "सटीक डायग्नोस्टिक स्क्रीनिंग और निदान में",

    // Doctor profile & cards
    verifiedSpecialist: "सत्यापित विशेषज्ञ",
    superSpecialty: "सुपर-स्पेशियलिटी देखभाल",
    gastroDeg: "DM - गैस्ट्रो",
    drName: "डॉ. कपिल देव पंवार",
    drTitle: "वरिष्ठ पेट, आंत एवं लिवर रोग विशेषज्ञ",
    drBio: "डॉ. कपिल देव पंवार मुजफ्फरनगर के एक अत्यधिक प्रशंसित, पुरस्कार विजेता वरिष्ठ गैस्ट्रोएंट्रोलॉजिस्ट हैं। वह अपनी चिकित्सकीय उत्कृष्टता और मरीजों के प्रति सेवा भाव के लिए जाने जाते हैं। उन्होंने क्षेत्र में आधुनिक एंडोस्कोपी और लिवर फाइब्रोस्कैन की शुरुआत की है।",

    // Patient Journey
    journeyTitle: "आपकी स्वस्थ होने की यात्रा",
    journeySub: "प्रारंभिक परामर्श से लेकर पेट और लिवर के पूर्ण स्वास्थ्य तक का एक आसान और पेशेवर मार्ग।",
    journeyStep1Title: "1. विस्तृत परामर्श",
    journeyStep1Desc: "अपने लक्षणों, चिकित्सा इतिहास और जीवनशैली के व्यापक मूल्यांकन के लिए डॉ. पंवार से मिलें।",
    journeyStep2Title: "2. सटीक जाँच",
    journeyStep2Desc: "हमारी आधुनिक लैब में दर्द रहित एंडोस्कोपी, कोलोनोस्कोपी या फाइब्रोस्कैन जैसी अत्याधुनिक जाँच कराएं।",
    journeyStep3Title: "3. सही इलाज व थेरेपी",
    journeyStep3Desc: "साक्ष्यों पर आधारित व्यक्तिगत दवाएं, उचित खान-पान की सलाह और उपचार योजना प्राप्त करें।",
    journeyStep4Title: "4. दीर्घकालिक स्वास्थ्य",
    journeyStep4Desc: "भविष्य में भी स्वस्थ रहने के लिए नियमित फॉलो-अप, जीवनशैली में सुधार की सलाह और निरंतर सहयोग पाएं।",

    // Tech Section
    techTitle: "अत्याधुनिक जाँच और चिकित्सा तकनीक",
    techSub: "हम मुजफ्फरनगर में ही दर्द रहित और सटीक डायग्नोस्टिक्स प्रदान करने के लिए चिकित्सकीय विशेषज्ञता के साथ विश्व स्तरीय उपकरणों का उपयोग करते हैं।",
    techFibroscan: "फाइब्रोस्कैन (FibroScan)",
    techFibroscanDesc: "लिवर की बीमारी और फैटी लिवर की बिना चीड़-फाड़, बिना दर्द के सटीक जाँच, जिससे अधिकांश मामलों में लिवर बायोप्सी की आवश्यकता नहीं होती।",
    techEndoscopy: "एचडी नैरो बैंड इमेजिंग एंडोस्कोपी",
    techEndoscopyDesc: "उन्नत ऑप्टिकल तकनीक जो रक्त वाहिकाओं और पेट की अंदरूनी सतह को स्पष्ट रूप से दिखाती है, जिससे कैंसर का शुरुआती स्तर पर पता चलता है।",
    techColonoscopy: "हाई-डेफिनिशन कोलोनोस्कोपी",
    techColonoscopyDesc: "बड़ी आंत की पूर्ण जाँच और पॉलीप्स को तुरंत हटाने की प्रक्रिया (पॉलीपेक्टॉमी), जो आंत के कैंसर से बचाती है।",

    // Appointments / Contact Section
    contactTitle: "परामर्श के लिए अपॉइंटमेंट लें",
    contactSub: "डॉ. कपिल देव पंवार के साथ अपनी प्राथमिकता अपॉइंटमेंट बुक करें। हमारी टीम कुछ ही समय में आपके समय की पुष्टि करेगी।",
    fullName: "मरीज का पूरा नाम",
    phone: "मोबाइल नंबर",
    phonePlaceholder: "10-अंकों का मोबाइल नंबर दर्ज करें",
    preferredDate: "अपॉइंटमेंट की पसंदीदा तारीख",
    preferredTime: "अपॉइंटमेंट का पसंदीदा समय",
    morningSlot: "सुबह का सत्र (10:00 AM - 02:00 PM)",
    eveningSlot: "शाम का सत्र (05:00 PM - 08:00 PM)",
    selectConcern: "मुख्य शारीरिक समस्या",
    concernGeneral: "पेट दर्द / गैस / एसिडिटी",
    concernLiver: "फैटी लिवर / पीलिया / लिवर की बीमारी",
    concernEndo: "एंडोस्कोपी / कोलोनोस्कोपी की आवश्यकता है",
    concernIbd: "कोलाइटिस / पुरानी दस्त / आंतों की सूजन (IBD)",
    concernOther: "पेट या पाचन तंत्र संबंधी अन्य समस्या",
    patientMessage: "अतिरिक्त जानकारी या लक्षण (वैकल्पिक)",
    patientMsgPlaceholder: "कृपया अपने लक्षण, पुराना इतिहास या कोई विशेष अनुरोध यहाँ लिखें...",
    submitApp: "अपॉइंटमेंट बुक करें",
    submitting: "अपॉइंटमेंट बुक किया जा रहा है...",
    appSuccess: "अपॉइंटमेंट का अनुरोध सफलतापूर्वक प्राप्त हुआ!",
    appSuccessDesc: "हमारी टीम जल्द ही आपसे संपर्क कर आपके चिकित्सकीय विवरण की जाँच करेगी और आपके समय की पुष्टि करेगी।",
    emergencyNotice: "अति-आपातकालीन सूचना",
    emergencyNoticeDesc: "यदि मरीज को पेट या उल्टी में खून आ रहा है, तेज असहनीय पेट दर्द है, या लगातार उल्टी हो रही है, तो कृपया तुरंत हमारे आपातकालीन नंबर पर सीधे कॉल करें।",

    // Footer
    footerDesc: "मुजफ्फरनगर, उत्तर प्रदेश में विश्व स्तरीय, सुपर-स्पेशियलिटी गैस्ट्रोएंटरोलॉजी, हेपेटोलॉजी और एंडोस्कोपी सेवाएं प्रदान करना। रोगी सुरक्षा, उत्कृष्ट इलाज और दर्द रहित जाँच के प्रति समर्पित।",
    quickLinks: "महत्वपूर्ण लिंक्स",
    contactDetails: "संपर्क और पता",
    allRightsReserved: "सर्वाधिकार सुरक्षित। मुजफ्फरनगर गैस्ट्रो एवं लिवर केयर सेंटर।",
    nmcNotice: "राष्ट्रीय चिकित्सा आयोग (NMC) के दिशानिर्देशों के तहत प्रमाणित और पंजीकृत।"
  }
} as const;

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('site-lang');
    return (saved === 'hi' || saved === 'en') ? saved : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('site-lang', lang);
  };

  const t = (key: keyof typeof translations['en']): string => {
    const activeDict = translations[language] || translations['en'];
    return activeDict[key] || translations['en'][key] || String(key);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
