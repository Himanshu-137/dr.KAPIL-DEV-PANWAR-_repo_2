/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Calendar, Stethoscope, Compass, HeartPulse, Sparkles, Smile } from 'lucide-react';
import { ScrollReveal, ScrollRevealItem } from './PremiumEffects';
import { useLanguage } from '../context/LanguageContext';

export default function PatientJourney() {
  const { language } = useLanguage();

  const steps = [
    {
      number: '01',
      title: language === 'en' ? 'Priority Intake & Scheduling' : 'अपॉइंटमेंट व शेड्यूलिंग',
      icon: Calendar,
      desc: language === 'en' 
        ? 'Seamlessly schedule your consultation online or request an immediate gastro callback. Our clinic concierge coordinates your records pre-visit.'
        : 'ऑनलाइन माध्यम से आसानी से अपना अपॉइंटमेंट बुक करें या तत्काल कॉल-बैक का अनुरोध करें। हमारे सहायक आने से पूर्व ही आपकी जानकारी व्यवस्थित करते हैं।',
      color: 'bg-blue-50 text-soft-blue',
      badge: language === 'en' ? 'Step 1' : 'चरण 1'
    },
    {
      number: '02',
      title: language === 'en' ? 'Detailed Clinical Examination' : 'विस्तृत शारीरिक जाँच',
      icon: Stethoscope,
      desc: language === 'en'
        ? 'A calm, dedicated physical evaluation where Dr. Panwar conducts a rigorous clinical review of your gastrointestinal history and active symptoms.'
        : 'शांतिपूर्ण वातावरण में डॉ. पंवार द्वारा आपके पेट, आंत और लिवर के इतिहास और लक्षणों की अत्यंत बारीकी से चिकित्सकीय जाँच की जाती है।',
      color: 'bg-amber-50 text-luxury-gold',
      badge: language === 'en' ? 'Step 2' : 'चरण 2'
    },
    {
      number: '03',
      title: language === 'en' ? 'Advanced Diagnosis' : 'अत्याधुनिक रोग निदान (जाँच)',
      icon: Compass,
      desc: language === 'en'
        ? 'If necessary, standard-setting procedures (HD Endoscopy, painless Colonoscopy, or non-invasive FibroScan) are administered under comfortable, sterile sedation.'
        : 'आवश्यकता होने पर, हमारे अत्याधुनिक लैब में आरामदायक बेहोशी व स्वच्छता प्रोटोकॉल के तहत दर्द रहित एंडोस्कोपी, कोलोनोस्कोपी या फाइब्रोस्कैन की जाती है।',
      color: 'bg-indigo-50 text-indigo-600',
      badge: language === 'en' ? 'Step 3' : 'चरण 3'
    },
    {
      number: '04',
      title: language === 'en' ? 'Personalized Treatment Design' : 'व्यक्तिगत उपचार और डाइट चार्ट',
      icon: HeartPulse,
      desc: language === 'en'
        ? 'Receive an evidence-based medical regimen paired with a customized digestive diet chart (low-FODMAP, liver healing, or colitis stabilization charts).'
        : 'एक प्रामाणिक और वैज्ञानिक चिकित्सा पर्चे के साथ-साथ आपके रोग के अनुसार व्यक्तिगत पाचन आहार तालिका (लिवर हीलिंग, कोलाइटिस आहार आदि) प्राप्त करें।',
      color: 'bg-emerald-50 text-emerald-600',
      badge: language === 'en' ? 'Step 4' : 'चरण 4'
    },
    {
      number: '05',
      title: language === 'en' ? 'Supervised Wellness & Re-evaluation' : 'सतत स्वास्थ्य और परामर्श',
      icon: Smile,
      desc: language === 'en'
        ? 'Continuous virtual and clinical check-ins to monitor symptom recovery, adjust therapeutics, and maintain permanent digestive peace and health.'
        : 'लक्षणों में सुधार की निरंतर निगरानी, दवाओं में आवश्यक बदलाव, और आपके पाचन तंत्र को जीवनभर स्वस्थ रखने के लिए निरंतर ऑनलाइन एवं ऑफलाइन डॉक्टर सहयोग।',
      color: 'bg-rose-50 text-rose-500',
      badge: language === 'en' ? 'Step 5' : 'चरण 5'
    }
  ];

  return (
    <section className="py-24 premium-bg-gradient-light relative overflow-hidden border-b border-gray-100/80">
      <div className="absolute top-1/2 left-0 w-[200px] h-[200px] bg-blue-50/20 rounded-full blur-[60px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header - 700ms Smooth Blur & Opacity */}
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-blue-50 text-soft-blue text-xs font-semibold rounded-full uppercase tracking-wider animate-pulse-slow">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{language === 'en' ? 'PATIENT-FIRST DESIGN' : 'रोगी-प्रथम दृष्टिकोण'}</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-premium-navy tracking-tight">
            {language === 'en' ? 'Your Journey To Complete Digestive Health' : 'आपकी स्वस्थ होने की यात्रा'}
          </h2>
          <p className="font-sans text-gray-500 text-sm leading-relaxed">
            {language === 'en' 
              ? 'Every patient pathway is optimized for absolute safety, clarity, and exceptional recovery. Here is what to expect.'
              : 'मरीजों के लिए प्रत्येक मार्ग अत्यंत सुरक्षा, स्पष्टता और उत्कृष्ट सुधार के लिए तैयार किया गया है।'}
          </p>
        </ScrollReveal>

        {/* Timeline representation */}
        <div className="relative mt-12">
          {/* Central connecting line for desktop */}
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: "easeInOut" }}
            className="hidden lg:block absolute top-[40px] left-8 right-8 h-0.5 bg-gradient-to-r from-blue-100 via-amber-100 to-emerald-100 origin-left"
          ></motion.div>

          <ScrollReveal staggerChildren={0.08} className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6 relative">
            {steps.map((step, idx) => (
              <ScrollRevealItem 
                key={idx}
                className="space-y-6 relative group text-center lg:text-left"
              >
                
                {/* Visual Circle Node */}
                <div className="flex justify-center lg:justify-start">
                  <motion.div 
                    whileHover={{ scale: 1.05, rotate: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="relative z-10 w-20 h-20 bg-white rounded-[22px] border border-[rgba(37,99,235,0.08)] shadow-[0_12px_40px_rgba(30,60,120,0.06)] hover:shadow-[0_20px_48px_rgba(30,60,120,0.12)] flex items-center justify-center transition-all duration-300"
                  >
                    <div className={`w-14 h-14 rounded-2xl ${step.color} flex items-center justify-center`}>
                      <step.icon className="w-6 h-6" />
                    </div>
                    {/* Step tag */}
                    <span className="absolute -top-2.5 -right-2.5 px-2 py-0.5 bg-premium-navy text-white font-mono text-[9px] font-bold rounded-lg uppercase">
                      {step.number}
                    </span>
                  </motion.div>
                </div>

                {/* Text Block */}
                <div className="space-y-2">
                  <div className="inline-block px-2.5 py-0.5 bg-gray-50 text-gray-400 font-semibold text-[10px] rounded-md tracking-wider uppercase">
                    {step.badge}
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-premium-navy leading-snug">
                    {step.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

              </ScrollRevealItem>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
