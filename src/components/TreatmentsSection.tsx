/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, BookOpen, Microscope, Zap, HeartPulse, Sparkles, Activity } from 'lucide-react';
import { Card3DTilt, ScrollReveal, ScrollRevealItem } from './PremiumEffects';

interface TreatmentsSectionProps {
  onOpenBooking: (conditionName?: string) => void;
  onOpenEmergency?: () => void;
}

export default function TreatmentsSection({ onOpenBooking, onOpenEmergency }: TreatmentsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'diagnostic' | 'upper-gi' | 'lower-gi' | 'hepatology'>('all');

  const categories = [
    { id: 'all', label: 'All Treatments' },
    { id: 'diagnostic', label: 'Advanced Endoscopy Procedures' },
    { id: 'upper-gi', label: 'Esophagus & Stomach (Upper GI)' },
    { id: 'lower-gi', label: 'Intestinal & Colonic Health' },
    { id: 'hepatology', label: 'Liver & Pancreatic Care' },
  ];

  const treatments = [
    {
      id: 'endoscopy',
      name: 'Diagnostic & Therapeutic Endoscopy',
      category: 'diagnostic',
      desc: 'Advanced high-definition upper GI endoscopy to evaluate the esophagus, stomach, and duodenum. Includes biopsy and precise therapy for bleeders or strictures.',
      symptoms: ['Persistent chest burning', 'Difficulty swallowing (dysphagia)', 'Vomiting blood or dark black stool', 'Unexplained upper abdominal pain'],
      features: ['Narrow Band Imaging (NBI)', 'Comfortable Sedation', 'Painless biopsy retrieval', 'Instant HD reporting'],
      highlight: true
    },
    {
      id: 'colonoscopy',
      name: 'Full Colonoscopy & Polypectomy',
      category: 'diagnostic',
      desc: 'Gold-standard screening of the large intestine to identify polyps, source of bleeding, or inflammatory changes. Immediate polyp removal (polypectomy) reduces colon cancer risks.',
      symptoms: ['Chronic diarrhea or constipation', 'Rectal bleeding or blood in stool', 'Unexplained weight loss', 'Chronic iron deficiency anemia'],
      features: ['Advanced video scope mapping', 'Same-day polyp removal', 'Painless outpatient procedures', 'Strict WHO hygiene sterilization'],
      highlight: true
    },
    {
      id: 'gerd',
      name: 'Acidity, Reflux & GERD Management',
      category: 'upper-gi',
      desc: 'Expert care for severe Gastroesophageal Reflux Disease. Moving beyond temporary antacid dependency to address lower esophageal sphincter valve integrity.',
      symptoms: ['Severe chest heartburn', 'Sour liquid regurgitation', 'Chronic morning sore throat', 'Globus throat sensation'],
      features: ['LES sphincter diagnostic', 'Custom acid-blocking design', 'Complication prevention protocols'],
      highlight: false
    },
    {
      id: 'ulcers',
      name: 'Peptic Ulcers & Gastritis',
      category: 'upper-gi',
      desc: 'Curing painful stomach or duodenal ulcers. Targeted diagnostics to rule out H. pylori bacterial infections and prevent serious ulcer perforation and bleeding.',
      symptoms: ['Burning stomach pain after eating', 'Frequent bloating & nausea', 'Acid belching & loss of appetite', 'Dark stools'],
      features: ['H. Pylori breath/biopsy test', 'Targeted mucosal healing', 'Acid suppression therapies'],
      highlight: false
    },
    {
      id: 'ibd',
      name: 'Inflammatory Bowel Disease (IBD)',
      category: 'lower-gi',
      desc: 'Comprehensive management of Ulcerative Colitis and Crohn’s Disease. Introducing patients to advanced biological therapeutics and dietary immunosuppression strategies.',
      symptoms: ['Frequent bowel calls with mucus/blood', 'Severe abdominal cramps', 'Chronic fatigue', 'Recurrent low-grade fever'],
      features: ['Biological therapies', 'Mucosal healing mapping', 'Long-term drug safety control'],
      highlight: true
    },
    {
      id: 'ibs',
      name: 'Irritable Bowel Syndrome (IBS) & Bloating',
      category: 'lower-gi',
      desc: 'Therapeutics for functional gut motility disorders. Tailoring dietary pathways, low-FODMAP food regimens, and gut-brain axis stabilization treatments.',
      symptoms: ['Alternating constipation & diarrhea', 'Abdominal gas and distention', 'Cramping relieved by bowel passage', 'Food intolerances'],
      features: ['Custom Low-FODMAP dietary chart', 'Spasmolytic bowel therapies', 'Gut microbiota management'],
      highlight: false
    },
    {
      id: 'liver',
      name: 'Liver Diseases & Hepatology',
      category: 'hepatology',
      desc: 'Advanced care for Fatty Liver (NAFLD/NASH), Hepatitis B/C infections, and early-stage Liver Cirrhosis. Incorporating FibroScan analysis for non-invasive fibrosis grading.',
      symptoms: ['Right upper quadrant heavy feeling', 'Jaundice (yellow eyes/skin)', 'Fatigue and mental fog', 'Dark amber urine'],
      features: ['FibroScan non-invasive grade', 'Antiviral viral suppressants', 'Hepatic regeneration guidance'],
      highlight: true
    },
    {
      id: 'pancreas',
      name: 'Pancreatic & Biliary Disorders',
      category: 'hepatology',
      desc: 'Diagnosis and clinical supervision of Acute/Chronic Pancreatitis, pancreatic cysts, and gallstones blocking bile ducts. Seamless clinical correlation.',
      symptoms: ['Severe back-radiating pain', 'Oily, foul-smelling stools', 'Nausea and persistent vomiting', 'Sudden fat malabsorption'],
      features: ['Advanced amylase/lipase tracking', 'Pancreatic enzyme replacement therapy', 'Biliary decompression coordination'],
      highlight: false
    },
    {
      id: 'constipation',
      name: 'Chronic Constipation & Motility',
      category: 'lower-gi',
      desc: 'In-depth assessment of persistent constipation that fails to respond to common laxatives. Evaluating pelvic floor coordination and colonic inertia.',
      symptoms: ['Fewer than 3 bowel movements per week', 'Hard, painful or lumpy stools', 'Incomplete bowel evacuation feeling', 'Need for manual pressure'],
      features: ['Defecatory coordination guidance', 'Custom high-osmotic therapies', 'Bowel training schedules'],
      highlight: false
    },
    {
      id: 'pain',
      name: 'Chronic Abdominal Pain Evaluation',
      category: 'upper-gi',
      desc: 'Systematic clinical examination to isolate source of obscure chronic stomach pain, ruling out malignancies, ischemia, or structural lesions.',
      symptoms: ['Persistent or recurrent stomach aches', 'Pain unrelated to meals', 'Worsening pain with exertion', 'Localized pain tenderness'],
      features: ['Diagnostic screening loops', 'Targeted visceral pain modulation', 'Multifactorial pain relief plans'],
      highlight: false
    }
  ];

  const filteredTreatments = activeCategory === 'all'
    ? treatments
    : treatments.filter(t => t.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.05
      }
    }
  };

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
            <span>Clinical Specialties</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-premium-navy tracking-tight">
            Advanced Diagnostic & Therapeutic Gastro Care
          </h2>
          <p className="font-sans text-gray-500 text-sm sm:text-base leading-relaxed">
            Dr. Kapil Dev Panwar provides comprehensive care for gastric, hepatic, and intestinal disorders using state-of-the-art diagnostic equipment and safety standards.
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
                    <span>Key Specialties</span>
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
                      <span>Watch for Signs</span>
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
                    <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider block">Clinical Protocols</span>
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
                     <span>Request Procedure Consultation</span>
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
              Urgent Assessment & Endoscopic Control
            </span>
            <h3 className="font-display font-bold text-xl sm:text-2xl leading-tight">
              Suspecting an Ulcer, Bleed or Acute Jaundice?
            </h3>
            <p className="font-sans text-xs sm:text-sm text-gray-300 leading-relaxed">
              Our advanced diagnostic labs provide prioritize evaluations for patients presenting with black stools, severe vomiting, or acute biliary blockages. Reach out immediately.
            </p>
          </div>

          <div className="mt-6 md:mt-0 flex flex-col sm:flex-row gap-3 relative z-10 w-full md:w-auto">
            <button
              onClick={() => onOpenBooking('Emergency Evaluation')}
              className="px-6 py-3 bg-white hover:bg-blue-50/50 border border-[#2563EB] text-[#2563EB] font-semibold text-xs rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 text-center cursor-pointer"
            >
              Request Quick Recall
            </button>
            <button
              onClick={onOpenEmergency || (() => window.location.href = 'tel:+919837011400')}
              className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white font-semibold text-xs rounded-2xl shadow-[0_12px_30px_rgba(239,68,68,0.25)] hover:shadow-[0_16px_36px_rgba(239,68,68,0.35)] hover:-translate-y-0.5 transition-all duration-300 text-center cursor-pointer"
            >
              Contact Emergency Line
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
