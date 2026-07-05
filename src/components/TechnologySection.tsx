/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Cpu, Zap, Activity, ShieldCheck, Microscope } from 'lucide-react';
import { Card3DTilt, ScrollReveal, ScrollRevealItem } from './PremiumEffects';

export default function TechnologySection() {
  const techs = [
    {
      title: 'Narrow Band Imaging (NBI)',
      sub: 'Early Mucosal Cancer Detection',
      desc: 'An advanced optical filter technology that significantly improves the visibility of blood vessels and superficial mucosal structures, assisting in the early detection of esophageal and colorectal tumors.',
      benefit: 'Reduces biopsy errors by highlighting microvascular structures.',
      icon: Microscope,
      color: 'bg-teal-50 text-teal-600 border-teal-100'
    },
    {
      title: 'Non-Invasive Liver FibroScan',
      sub: 'Painless Shear-Wave Elastography',
      desc: 'The gold standard for assessing liver health without a physical needle biopsy. Measures shear-wave velocity to instantly calculate liver stiffness, scarring, and fat percentage (steatosis).',
      benefit: 'Takes only 5 minutes in-clinic with zero recovery time.',
      icon: Activity,
      color: 'bg-blue-50 text-soft-blue border-blue-100'
    },
    {
      title: 'HD Video Endoscopes & Colonoscopes',
      sub: 'Crisp 1080p Mucosal Visualizer',
      desc: 'Advanced medical imaging systems equipped with high-performance CCD sensors that transmit ultra-high-definition, clear-focus video feeds, leaving no lesion or polyp undetected.',
      benefit: 'Increases Adenoma Detection Rate (ADR) by 40%.',
      icon: Cpu,
      color: 'bg-indigo-50 text-indigo-600 border-indigo-100'
    },
    {
      title: 'Smart CO2 Insufflation Systems',
      sub: '95% Less Post-Procedure Bloating',
      desc: 'Replaces traditional room-air insufflation with carbon dioxide gas during colonoscopies. CO2 is absorbed by the body 150 times faster than air, eliminating post-procedural cramping.',
      benefit: 'Delivers a highly comfortable and rapid recovery.',
      icon: Zap,
      color: 'bg-amber-50 text-luxury-gold border-amber-100'
    }
  ];

  return (
    <section id="technology" className="py-24 premium-bg-gradient-light relative overflow-hidden border-y border-slate-100/80">
      <div className="absolute top-1/2 left-1/10 w-[400px] h-[400px] bg-[#FAF9F5] rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header - Smooth Reveal with Blur & Slide */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-blue-50 text-soft-blue text-xs font-semibold rounded-full uppercase tracking-wider animate-pulse-slow">
            <Cpu className="w-3.5 h-3.5 text-soft-blue" />
            <span>Advanced Clinical Tech</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-premium-navy tracking-tight">
            Advanced Clinical Technologies in Muzaffarnagar
          </h2>
          <p className="font-sans text-gray-500 text-sm sm:text-base leading-relaxed">
            We invest in international-grade diagnostics platforms to guarantee clinical precision, maximum patient comfort, and early cancer prevention.
          </p>
        </ScrollReveal>

        {/* Tech Grid - 80ms Staggered Reveal */}
        <ScrollReveal staggerChildren={0.08} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {techs.map((tech, idx) => (
            <ScrollRevealItem key={idx} className="h-full">
              <Card3DTilt className="h-full">
                <div
                  className="bg-white p-6 sm:p-8 rounded-[24px] border border-[rgba(59,130,246,0.08)] shadow-[0_12px_40px_rgba(40,70,120,0.06)] hover:shadow-[0_20px_48px_rgba(40,70,120,0.12)] hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between h-full"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`p-3 rounded-2xl ${tech.color.split(' ')[0]} ${tech.color.split(' ')[1]} border ${tech.color.split(' ')[2]}`}>
                        <tech.icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                        Advanced standard
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-soft-blue uppercase tracking-widest block leading-none">
                        {tech.sub}
                      </span>
                      <h3 className="font-display font-bold text-lg sm:text-xl text-premium-navy leading-tight">
                        {tech.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed">
                        {tech.desc}
                      </p>
                    </div>
                  </div>

                  {/* Benefit footer highlight */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center space-x-2.5 text-xs text-[#0F172A] font-semibold bg-[#F9FCFF] p-3 rounded-xl border border-blue-50">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Clinical Impact: {tech.benefit}</span>
                  </div>
                </div>
              </Card3DTilt>
            </ScrollRevealItem>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
