/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, BookOpen, Microscope, Zap, HeartPulse, Sparkles, Activity } from 'lucide-react';
import { Card3DTilt, ScrollReveal, ScrollRevealItem } from './PremiumEffects';
import { useLanguage } from '../context/LanguageContext';

interface TreatmentsSectionProps {
  onOpenBooking: (conditionName?: string) => void;
  onOpenEmergency?: () => void;
}

export default function TreatmentsSection({ onOpenBooking, onOpenEmergency }: TreatmentsSectionProps) {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'all' | 'diagnostic' | 'upper-gi' | 'lower-gi' | 'hepatology'>('all');

  const categories = language === 'en' 
    ? [
        { id: 'all', label: 'All Treatments' },
        { id: 'diagnostic', label: 'Advanced Endoscopy Procedures' },
        { id: 'upper-gi', label: 'Esophagus & Stomach (Upper GI)' },
        { id: 'lower-gi', label: 'Intestinal & Colonic Health' },
        { id: 'hepatology', label: 'Liver & Pancreatic Care' },
      ]
    : [
        { id: 'all', label: 'सभी उपचार व विशेषताएँ' },
        { id: 'diagnostic', label: 'एंडोस्कोपी जाँच व प्रक्रियाएं' },
        { id: 'upper-gi', label: 'पेट और ग्रास नली (Upper GI)' },
        { id: 'lower-gi', label: 'बड़ी व छोटी आंत का स्वास्थ्य' },
        { id: 'hepatology', label: 'लिवर एवं अग्नाशय रोग' },
      ];

  const treatments = [
    {
      id: 'endoscopy',
      name: language === 'en' ? 'Diagnostic & Therapeutic Endoscopy' : 'डायग्नोस्टिक एवं थेराप्यूटिक एंडोस्कोपी',
      category: 'diagnostic',
      desc: language === 'en' 
        ? 'Advanced high-definition upper GI endoscopy to evaluate the esophagus, stomach, and duodenum. Includes biopsy and precise therapy for bleeders or strictures.'
        : 'ग्रास नली, आंत और पेट की बीमारी का उच्च-परिभाषा (HD) एंडोस्कोपी द्वारा सटीक निदान और उपचार। इसमें आवश्यकतानुसार बायोप्सी और रक्तस्राव नियंत्रण शामिल है।',
      symptoms: language === 'en'
        ? ['Persistent chest burning', 'Difficulty swallowing (dysphagia)', 'Vomiting blood or dark black stool', 'Unexplained upper abdominal pain']
        : ['सीने में लगातार जलन व दर्द (एसिडिटी)', 'भोजन निगलने में कठिनाई होना', 'उल्टी में रक्त या काले रंग का मल आना', 'पेट के ऊपरी हिस्से में असहनीय दर्द'],
      features: language === 'en'
        ? ['Narrow Band Imaging (NBI)', 'Comfortable Sedation', 'Painless biopsy retrieval', 'Instant HD reporting']
        : ['नैरो बैंड इमेजिंग (NBI)', 'हल्की बेहोशी (दर्द रहित)', 'दर्द रहित बायोप्सी जाँच', 'तुरंत एचडी रिपोर्टिंग'],
      highlight: true
    },
    {
      id: 'colonoscopy',
      name: language === 'en' ? 'Full Colonoscopy & Polypectomy' : 'कोलोनोस्कोपी और पॉलीपेक्टॉमी',
      category: 'diagnostic',
      desc: language === 'en'
        ? 'Gold-standard screening of the large intestine to identify polyps, source of bleeding, or inflammatory changes. Immediate polyp removal (polypectomy) reduces colon cancer risks.'
        : 'बड़ी आंत की पूर्ण जाँच और पॉलीप्स का निदान। जाँच के दौरान ही पॉलीप्स को बिना ऑपरेशन हटाया जाना संभव है, जो आंत के कैंसर से बचाता है।',
      symptoms: language === 'en'
        ? ['Chronic diarrhea or constipation', 'Rectal bleeding or blood in stool', 'Unexplained weight loss', 'Chronic iron deficiency anemia']
        : ['पुरानी दस्त या कब्ज की समस्या', 'मल के साथ खून आना', 'अचानक वजन कम होना व कमजोरी', 'शरीर में खून की गंभीर कमी'],
      features: language === 'en'
        ? ['Advanced video scope mapping', 'Same-day polyp removal', 'Painless outpatient procedures', 'Strict WHO hygiene sterilization']
        : ['आधुनिक वीडियो स्कोप मैपिंग', 'उसी दिन पॉलीप को हटाना', 'दर्द रहित डे-केयर प्रक्रिया', 'WHO द्वारा निर्धारित कीटाणुशोधन प्रोटोकॉल'],
      highlight: true
    },
    {
      id: 'gerd',
      name: language === 'en' ? 'Acidity, Reflux & GERD Management' : 'एसिडिटी, रिफ्लक्स और जीईआरडी (GERD) उपचार',
      category: 'upper-gi',
      desc: language === 'en'
        ? 'Expert care for severe Gastroesophageal Reflux Disease. Moving beyond temporary antacid dependency to address lower esophageal sphincter valve integrity.'
        : 'गंभीर एसिड रिफ्लक्स और सीने में जलन का स्थायी इलाज, जिससे एंटासिड दवाओं पर निर्भरता समाप्त होती है।',
      symptoms: language === 'en'
        ? ['Severe chest heartburn', 'Sour liquid regurgitation', 'Chronic morning sore throat', 'Globus throat sensation']
        : ['सीने में तेज जलन व दर्द', 'मुंह में खट्टा पानी या एसिड आना', 'सुबह के समय गला खराब होना', 'गले में कुछ फंसा हुआ महसूस होना'],
      features: language === 'en'
        ? ['LES sphincter diagnostic', 'Custom acid-blocking design', 'Complication prevention protocols']
        : ['LES वाल्व का चिकित्सकीय परीक्षण', 'अनुकूलित एसिड-ब्लॉकिंग उपचार', 'जटिलताओं से बचाव प्रोटोकॉल'],
      highlight: false
    },
    {
      id: 'ulcers',
      name: language === 'en' ? 'Peptic Ulcers & Gastritis' : 'पेप्टिक अल्सर और गैस्ट्राइटिस',
      category: 'upper-gi',
      desc: language === 'en'
        ? 'Curing painful stomach or duodenal ulcers. Targeted diagnostics to rule out H. pylori bacterial infections and prevent serious ulcer perforation and bleeding.'
        : 'पेट और आंतों के दर्दनाक अल्सर का इलाज। H. pylori जीवाणु संक्रमण की जाँच व पूर्ण निवारण।',
      symptoms: language === 'en'
        ? ['Burning stomach pain after eating', 'Frequent bloating & nausea', 'Acid belching & loss of appetite', 'Dark stools']
        : ['भोजन के बाद पेट में तेज जलन व दर्द', 'बार-बार पेट फूलना व उल्टी आना', 'खट्टी डकारें व भूख न लगना', 'काले रंग का मल आना'],
      features: language === 'en'
        ? ['H. Pylori breath/biopsy test', 'Targeted mucosal healing', 'Acid suppression therapies']
        : ['H. Pylori बैक्टीरिया की जाँच', 'म्यूकोसल घाव भरने का इलाज', 'सटीक एसिड नियंत्रण थेरेपी'],
      highlight: false
    },
    {
      id: 'ibd',
      name: language === 'en' ? 'Inflammatory Bowel Disease (IBD)' : 'इन्फ्लेमेटरी बॉवेल डिजीज (IBD - कोलाइटिस)',
      category: 'lower-gi',
      desc: language === 'en'
        ? 'Comprehensive management of Ulcerative Colitis and Crohn’s Disease. Introducing patients to advanced biological therapeutics and dietary immunosuppression strategies.'
        : 'अल्सरेटिव कोलाइटिस और क्रोहन रोग का व्यापक इलाज व आधुनिक बायोलॉजिक्स थेरेपी।',
      symptoms: language === 'en'
        ? ['Frequent bowel calls with mucus/blood', 'Severe abdominal cramps', 'Chronic fatigue', 'Recurrent low-grade fever']
        : ['मल में मवाद या खून आना', 'पेट में गंभीर मरोड़ व दर्द', 'लगातार थकान व कमजोरी', 'बार-बार हल्का बुखार आना'],
      features: language === 'en'
        ? ['Biological therapies', 'Mucosal healing mapping', 'Long-term drug safety control']
        : ['बायोलॉजिकल थेरेपी', 'म्यूकोसल हीलिंग मैपिंग', 'दीर्घकालिक सुरक्षित दवा नियंत्रण'],
      highlight: true
    },
    {
      id: 'ibs',
      name: language === 'en' ? 'Irritable Bowel Syndrome (IBS) & Bloating' : 'आईबीएस (IBS - इरिटेबल बॉवेल सिंड्रोम)',
      category: 'lower-gi',
      desc: language === 'en'
        ? 'Therapeutics for functional gut motility disorders. Tailoring dietary pathways, low-FODMAP food regimens, and gut-brain axis stabilization treatments.'
        : 'आंतों की संवेदनशीलता और गैस का इलाज। लो-FODMAP डाइट प्लान और तनाव-आंत संतुलन थेरेपी।',
      symptoms: language === 'en'
        ? ['Alternating constipation & diarrhea', 'Abdominal gas and distention', 'Cramping relieved by bowel passage', 'Food intolerances']
        : ['बारी-बारी से दस्त और कब्ज होना', 'पेट में अत्यधिक गैस व अफारा', 'मल त्याग के बाद पेट दर्द में राहत', 'विशेष खाद्य पदार्थों से एलर्जी'],
      features: language === 'en'
        ? ['Custom Low-FODMAP dietary chart', 'Spasmolytic bowel therapies', 'Gut microbiota management']
        : ['लो-FODMAP डाइट चार्ट', 'एंटीस्पास्मोडिक उपचार', 'पेट के बैक्टीरिया (माइक्रोबायोटा) प्रबंधन'],
      highlight: false
    },
    {
      id: 'liver',
      name: language === 'en' ? 'Liver Diseases & Hepatology' : 'लिवर रोग एवं हेपेटोलॉजी',
      category: 'hepatology',
      desc: language === 'en'
        ? 'Advanced care for Fatty Liver (NAFLD/NASH), Hepatitis B/C infections, and early-stage Liver Cirrhosis. Incorporating FibroScan analysis for non-invasive fibrosis grading.'
        : 'फैटी लिवर, पीलिया, हेपेटाइटिस B और C, और लिवर सिरोसिस का आधुनिक उपचार। बिना सुई/दर्द के फाइब्रोस्कैन जाँच।',
      symptoms: language === 'en'
        ? ['Right upper quadrant heavy feeling', 'Jaundice (yellow eyes/skin)', 'Fatigue and mental fog', 'Dark amber urine']
        : ['पेट के दाहिने ऊपरी हिस्से में भारीपन', 'पीलिया (त्वचा व आँखों का पीला होना)', 'अत्यधिक थकान व मानसिक सुस्ती', 'गहरे पीले रंग का पेशाब आना'],
      features: language === 'en'
        ? ['FibroScan non-invasive grade', 'Antiviral suppressants', 'Hepatic regeneration guidance']
        : ['फाइब्रोस्कैन बिना दर्द की जाँच', 'हेपेटाइटिस रोधी दवाएं', 'लिवर स्वास्थ्य पुनर्जनन सलाह'],
      highlight: true
    },
    {
      id: 'pancreas',
      name: language === 'en' ? 'Pancreatic & Biliary Disorders' : 'अग्नाशय एवं पित्त की थैली के रोग',
      category: 'hepatology',
      desc: language === 'en'
        ? 'Diagnosis and clinical supervision of Acute/Chronic Pancreatitis, pancreatic cysts, and gallstones blocking bile ducts. Seamless clinical correlation.'
        : 'पैनक्रियाटाइटिस (अग्नाशय में सूजन), पित्त नली की पथरी, और पीलिया जैसी जटिल समस्याओं का प्रबंधन।',
      symptoms: language === 'en'
        ? ['Severe back-radiating pain', 'Oily, foul-smelling stools', 'Nausea and persistent vomiting', 'Sudden fat malabsorption']
        : ['पेट में तेज दर्द जो पीठ तक जाता है', 'चिकना और बदबूदार मल आना', 'लगातार जी मिचलाना व उल्टी आना', 'अचानक चर्बी न पचना व वजन घटना'],
      features: language === 'en'
        ? ['Advanced amylase/lipase tracking', 'Pancreatic enzyme replacement therapy', 'Biliary decompression coordination']
        : ['एमिलेज/लाइपेज एंजाइम ट्रैकिंग', 'अग्नाशय एंजाइम रिप्लेसमेंट', 'पित्त नली के उपचार का समन्वय'],
      highlight: false
    },
    {
      id: 'constipation',
      name: language === 'en' ? 'Chronic Constipation & Motility' : 'पुरानी गंभीर कब्ज का उपचार',
      category: 'lower-gi',
      desc: language === 'en'
        ? 'In-depth assessment of persistent constipation that fails to respond to common laxatives. Evaluating pelvic floor coordination and colonic inertia.'
        : 'साधारण चूर्ण या जुलाब से ठीक न होने वाली गंभीर कब्ज की जाँच व आंतों की सक्रियता बढ़ाना।',
      symptoms: language === 'en'
        ? ['Fewer than 3 bowel movements per week', 'Hard, painful or lumpy stools', 'Incomplete bowel evacuation feeling', 'Need for manual pressure']
        : ['हफ्ते में ३ बार से कम मल त्याग', 'कड़ा और दर्दनाक मल आना', 'पेट साफ न होने का अहसास', 'पेट साफ करने में अत्यधिक जोर लगाना'],
      features: language === 'en'
        ? ['Defecatory coordination guidance', 'Custom high-osmotic therapies', 'Bowel training schedules']
        : ['मल त्याग समन्वय मार्गदर्शन', 'विशेष ऑस्मोटिक थेरेपी', 'आंतों की सक्रियता के प्रशिक्षण'],
      highlight: false
    },
    {
      id: 'pain',
      name: language === 'en' ? 'Chronic Abdominal Pain Evaluation' : 'लगातार रहने वाले पेट दर्द की जाँच',
      category: 'upper-gi',
      desc: language === 'en'
        ? 'Systematic clinical examination to isolate source of obscure chronic stomach pain, ruling out malignancies, ischemia, or structural lesions.'
        : 'लंबे समय से चले आ रहे पेट दर्द के कारणों की विस्तृत जाँच और कैंसर या अन्य गंभीर रोगों की रोकथाम।',
      symptoms: language === 'en'
        ? ['Persistent or recurrent stomach aches', 'Pain unrelated to meals', 'Worsening pain with exertion', 'Localized pain tenderness']
        : ['लगातार रहने वाला या बार-बार होने वाला पेट दर्द', 'दर्द जिसका भोजन से संबंध न हो', 'परिश्रम करने पर दर्द का बढ़ना', 'पेट दबाने पर दर्द व असहजता'],
      features: language === 'en'
        ? ['Diagnostic screening loops', 'Targeted visceral pain modulation', 'Multifactorial pain relief plans']
        : ['व्यवस्थित डायग्नोस्टिक स्क्रीनिंग', 'आंतरिक अंगों के दर्द का नियंत्रण', 'बहु-आयामी दर्द निवारण योजना'],
      highlight: false
    }
  ];

  const filteredTreatments = activeCategory === 'all'
    ? treatments
    : treatments.filter(t => t.category === activeCategory);

  const cardVariants = {
    hidden: { opacity: 0, y: 25, scale: 0.97 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 16
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.96, 
      y: -15,
      transition: { duration: 0.25, ease: "easeOut" } 
    }
  };

  return (
    <section id="treatments" className="py-24 bg-gradient-to-b from-[#F8F9FB] via-white to-[#F8F9FB] relative overflow-hidden border-b border-gray-100/80">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-bl from-blue-50/30 to-transparent opacity-60 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-blue-50 text-soft-blue text-xs font-semibold rounded-full uppercase tracking-wider animate-pulse-slow">
            <Microscope className="w-3.5 h-3.5" />
            <span>{language === 'en' ? 'Clinical Specialties' : 'चिकित्सीय विशेषताएं'}</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-premium-navy tracking-tight">
            {language === 'en' ? 'Advanced Diagnostic & Therapeutic Gastro Care' : 'उन्नत पेट, आंत एवं लिवर रोग विशेषज्ञता'}
          </h2>
          <p className="font-sans text-gray-500 text-sm sm:text-base leading-relaxed">
            {language === 'en' 
              ? 'Dr. Kapil Dev Panwar provides comprehensive care for gastric, hepatic, and intestinal disorders using state-of-the-art diagnostic equipment and safety standards.'
              : 'डॉ. कपिल देव पंवार आधुनिक उपकरणों और उच्चतम सुरक्षा मानकों के साथ पेट, आंतों और लिवर से जुड़ी सभी समस्याओं का व्यापक इलाज प्रदान करते हैं।'}
          </p>
        </ScrollReveal>

        {/* Categories Tab selector */}
        <ScrollReveal className="flex flex-wrap items-center justify-center gap-2.5 mb-14 bg-gray-50/60 p-2 rounded-2xl max-w-4xl mx-auto border border-gray-100/80 backdrop-blur-xs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-semibold transition-all duration-500 cursor-pointer relative ${
                activeCategory === cat.id
                  ? 'text-white'
                  : 'text-gray-500 hover:text-premium-navy hover:bg-white/90 border border-transparent hover:border-gray-100/60'
              }`}
            >
              {activeCategory === cat.id && (
                <motion.div 
                  layoutId="activeCategoryIndicator"
                  className="absolute inset-0 bg-premium-navy rounded-xl shadow-md shadow-premium-navy/15"
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          ))}
        </ScrollReveal>

        {/* Treatments Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredTreatments.map((t) => (
              <ScrollRevealItem key={t.id} className="h-full">
                <Card3DTilt className="h-full">
                  <motion.div
                    layout
                    variants={cardVariants}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    whileHover="hover"
                    className={`p-7 flex flex-col justify-between h-full group relative overflow-hidden transition-all duration-300 rounded-[24px] bg-white border ${
                      t.highlight
                        ? 'border-[#2563EB]/20 shadow-[0_12px_40px_rgba(40,70,120,0.08)]'
                        : 'border-[rgba(59,130,246,0.08)] shadow-[0_12px_40px_rgba(40,70,120,0.06)]'
                    } hover:shadow-[0_20px_48px_rgba(40,70,120,0.12)] hover:-translate-y-2`}
                  >
                  {/* Subtle 'Glow Border' overlay animation on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl border-2 border-transparent pointer-events-none z-20"
                    variants={{
                      hover: {
                        borderColor: t.highlight ? "rgba(58, 134, 200, 0.45)" : "rgba(58, 134, 200, 0.3)",
                        boxShadow: "0 0 20px rgba(58, 134, 200, 0.15), inset 0 0 10px rgba(58, 134, 200, 0.05)",
                        transition: { duration: 0.3, ease: "easeOut" }
                      }
                    }}
                  />

                  {/* Soft ambient glow backdrop on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-soft-blue/8 via-transparent to-luxury-gold/5 opacity-0 pointer-events-none -z-10 blur-xl"
                    variants={{
                      hover: {
                        opacity: 1,
                        scale: 1.03,
                        transition: { duration: 0.4, ease: "easeOut" }
                      }
                    }}
                  />
                {/* Highlight ribbon */}
                {t.highlight && (
                  <div className="absolute top-0 right-0 px-4 py-1.5 bg-gradient-to-r from-soft-blue to-premium-navy rounded-bl-2xl text-white text-[9px] font-bold uppercase tracking-widest flex items-center space-x-1">
                    <Sparkles className="w-2.5 h-2.5 text-luxury-gold-light" />
                    <span>{language === 'en' ? 'Key Specialties' : 'मुख्य विशेषता'}</span>
                  </div>
                )}

                <div className="space-y-4">
                  {/* Header title */}
                  <div className="space-y-2">
                    <div className="w-10 h-10 bg-blue-50/80 text-soft-blue rounded-xl flex items-center justify-center">
                      <Activity className="w-5 h-5 text-soft-blue" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-premium-navy leading-tight pt-1">
                      {t.name}
                    </h3>
                    <p className="font-sans text-xs text-gray-500 leading-relaxed">
                      {t.desc}
                    </p>
                  </div>

                  {/* Alarm Symptoms */}
                  <div className="space-y-2 bg-gray-50 p-4 rounded-2xl border border-gray-100/50">
                    <div className="flex items-center space-x-1.5 text-red-600 text-[10px] font-bold uppercase tracking-wider">
                      <ShieldAlert className="w-3.5 h-3.5 text-red-500" />
                      <span>{language === 'en' ? 'Watch for Signs' : 'इन लक्षणों पर ध्यान दें'}</span>
                    </div>
                    <ul className="space-y-1">
                      {t.symptoms.map((symp, idx) => (
                        <li key={idx} className="text-xs text-gray-600 flex items-start space-x-1.5">
                          <span className="text-red-400 mt-1">•</span>
                          <span>{symp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Clinical Features */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider block">
                      {language === 'en' ? 'Clinical Protocols' : 'चिकित्सीय प्रोटोकॉल'}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {t.features.map((feat, idx) => (
                        <span key={idx} className="text-[10px] font-semibold text-gray-600 bg-white border border-gray-100 px-2 py-1 rounded-md shadow-2xs">
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                 {/* Book/Inquiry CTA */}
                 <div className="pt-6 mt-6 border-t border-gray-50 flex items-center justify-between">
                   <button
                     onClick={() => onOpenBooking(t.name)}
                     className="group w-full py-3 bg-white border border-[#2563EB]/30 hover:border-[#2563EB] text-[#2563EB] font-sans text-xs font-bold rounded-[14px] flex items-center justify-center space-x-2 transition-all duration-300 cursor-pointer hover:bg-[#2563EB]/5 hover:scale-[1.03] active:scale-[0.97]"
                   >
                     <BookOpen className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-12" />
                     <span>{language === 'en' ? 'Request Procedure Consultation' : 'परामर्श व जाँच के लिए अनुरोध करें'}</span>
                   </button>
                 </div>
              </motion.div>
            </Card3DTilt>
          </ScrollRevealItem>
        ))}
        </AnimatePresence>
      </motion.div>

        {/* High end Banner below treatments */}
        <div className="mt-20 p-6 sm:p-10 bg-gradient-to-r from-premium-navy to-premium-navy-light rounded-[32px] text-white flex flex-col md:flex-row items-center justify-between shadow-[0_15px_35px_rgba(11,19,43,0.1)] border border-white/5 relative overflow-hidden">
          {/* Glowing backlights */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-soft-blue/15 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="space-y-4 max-w-2xl relative z-10 text-center md:text-left">
            <span className="text-xs font-bold text-luxury-gold tracking-widest uppercase block">
              {language === 'en' ? 'Urgent Assessment & Endoscopic Control' : 'तत्काल मूल्यांकन और एंडोस्कोपी नियंत्रण'}
            </span>
            <h3 className="font-display font-bold text-xl sm:text-2xl leading-tight">
              {language === 'en' ? 'Suspecting an Ulcer, Bleed or Acute Jaundice?' : 'क्या आपको अल्सर, ब्लीडिंग या गंभीर पीलिया की आशंका है?'}
            </h3>
            <p className="font-sans text-xs sm:text-sm text-gray-300 leading-relaxed">
              {language === 'en' 
                ? 'Our advanced diagnostic labs provide prioritize evaluations for patients presenting with black stools, severe vomiting, or acute biliary blockages. Reach out immediately.'
                : 'काले रंग का मल आना, गंभीर उल्टी होना, या लिवर और पित्त नली में अचानक रुकावट जैसी स्थितियों में त्वरित मूल्यांकन किया जाता है। तुरंत संपर्क करें।'}
            </p>
          </div>

          <div className="mt-6 md:mt-0 flex flex-col sm:flex-row gap-3 relative z-10 w-full md:w-auto">
            <button
              onClick={() => onOpenBooking('Emergency Evaluation')}
              className="px-6 py-3 bg-white hover:bg-blue-50/50 border border-[#2563EB] text-[#2563EB] font-semibold text-xs rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 text-center cursor-pointer"
            >
              {language === 'en' ? 'Request Quick Recall' : 'त्वरित कॉल अनुरोध करें'}
            </button>
            <button
              onClick={onOpenEmergency || (() => window.location.href = 'tel:+919837011400')}
              className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white font-semibold text-xs rounded-2xl shadow-[0_12px_30px_rgba(239,68,68,0.25)] hover:shadow-[0_16px_36px_rgba(239,68,68,0.35)] hover:-translate-y-0.5 transition-all duration-300 text-center cursor-pointer"
            >
              {language === 'en' ? 'Contact Emergency Line' : 'आपातकालीन हेल्पलाइन'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
