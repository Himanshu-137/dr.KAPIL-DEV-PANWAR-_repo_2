/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Calendar, Phone, Award, ShieldCheck, HeartPulse, CheckCircle2, MessageCircle, Star } from 'lucide-react';
import { db } from '../data/mockDatabase';
import { CountUp, Card3DTilt, AuroraBackground } from './PremiumEffects';
import drPanwarPortrait from '../assets/Screenshot 2026-06-24 200618.png';
import { SplitText } from './SplitText';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenEmergency: () => void;
  onNavigate: (page: 'home' | 'about' | 'treatments' | 'blog' | 'gallery' | 'contact') => void;
}

export default function Hero({ onOpenBooking, onOpenEmergency, onNavigate }: HeroProps) {
  const profile = db.getProfile();

  const stats = [
    { label: 'Clinical Experience', value: '15+ Years', icon: Award, detail: 'Expert Gastro Diagnoses' },
    { label: 'Patients Cured', value: '25,000+', icon: CheckCircle2, detail: 'Throughout Western UP' },
    { label: 'Therapeutic Procedures', value: '12,000+', icon: HeartPulse, detail: '99.8% Success Screening' },
    { label: 'Google Patient Rating', value: '4.9 ★', icon: Star, detail: 'Based on 1,200+ Reviews' },
  ];

  const handleCallNow = () => {
    window.location.href = `tel:${profile.contact.phone.replace(/\s+/g, '')}`;
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hello Dr. Kapil Dev Panwar, I would like to inquire about booking an appointment for a gastro consultation.");
    window.open(`https://wa.me/${profile.contact.whatsapp.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
  };

  const handleGoToTreatments = () => {
    onNavigate('treatments');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="home" className="relative min-h-screen pt-36 pb-24 overflow-hidden flex items-center">
      {/* Premium Aurora and Geometric Background Mesh */}
      <AuroraBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          {/* Text Left */}
          <motion.div
            className="lg:col-span-7 space-y-10 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              className="inline-flex items-center space-x-2 px-3.5 py-2 bg-blue-50/80 border border-blue-100/60 rounded-full shadow-sm"
              variants={itemVariants}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-soft-blue animate-pulse"></span>
              <span className="font-sans text-xs font-semibold text-premium-navy tracking-wider uppercase">
                Premier Gastroenterology & Liver Center
              </span>
            </motion.div>

            <div className="space-y-6">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6.5xl text-premium-navy tracking-tight leading-[1.22]">
                <SplitText text="Precision Gastro Care." delay={0.15} /><br />
                <SplitText 
                  text="Award-Winning Healing." 
                  className="bg-gradient-to-r from-soft-blue via-premium-navy to-luxury-gold bg-clip-text text-transparent"
                  delay={0.5}
                />
              </h1>
              <motion.p 
                className="font-sans text-base sm:text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed pt-2"
                variants={itemVariants}
              >
                Consult with <strong>{profile.name}</strong>, Senior Gastroenterologist & Hepatologist. Introducing western UP to advanced therapeutic endoscopy, non-invasive liver FibroScans, and personalized digestive wellness.
              </motion.p>
            </div>

            {/* Premium CTA Block */}
            <motion.div 
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
              variants={itemVariants}
            >
              <motion.button
                onClick={onOpenBooking}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group w-full sm:w-auto flex items-center justify-center space-x-2.5 px-8 py-4.5 bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6] text-white font-sans font-semibold rounded-[16px] transition-all duration-300 cursor-pointer hover:shadow-[0_0_25px_rgba(37,99,235,0.4)]"
                style={{
                  boxShadow: '0 12px 30px rgba(37, 99, 235, 0.25)'
                }}
              >
                <Calendar className="w-5 h-5 text-luxury-gold-light transition-transform duration-300 group-hover:rotate-12" />
                <span>Book Priority Appointment</span>
              </motion.button>

              <motion.button
                onClick={handleWhatsApp}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group w-full sm:w-auto flex items-center justify-center space-x-2 px-7 py-4.5 bg-white hover:bg-emerald-50/20 border border-emerald-500/20 text-emerald-600 font-sans font-semibold rounded-[16px] transition-all duration-300 cursor-pointer"
                style={{
                  boxShadow: '0 10px 30px rgba(20,40,90,.05)'
                }}
              >
                <MessageCircle className="w-5 h-5 text-emerald-500 fill-emerald-50 transition-transform duration-300 group-hover:rotate-12" />
                <span>Consult on WhatsApp</span>
              </motion.button>

              <motion.button
                onClick={handleCallNow}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group w-full sm:w-auto flex items-center justify-center space-x-2 px-7 py-4.5 bg-white hover:bg-blue-50/20 border border-[#2563EB]/20 hover:border-[#2563EB]/40 text-[#2563EB] font-sans font-semibold rounded-[16px] transition-all duration-300 cursor-pointer"
                style={{
                  boxShadow: '0 10px 30px rgba(20,40,90,.05)'
                }}
              >
                <Phone className="w-4 h-4 text-[#2563EB] transition-transform duration-300 group-hover:rotate-12" />
                <span>Call Clinic</span>
              </motion.button>
            </motion.div>

            {/* Quick Trust badges */}
            <motion.div 
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-6 border-t border-gray-100 max-w-xl mx-auto lg:mx-0"
              variants={itemVariants}
            >
              <div className="flex items-center space-x-1.5 text-xs text-gray-500">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>NMC Certified Practice</span>
              </div>
              <div className="flex items-center space-x-1.5 text-xs text-gray-500">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Hygienic Endoscopy Lab</span>
              </div>
              <div className="flex items-center space-x-1.5 text-xs text-gray-500">
                <Star className="w-4 h-4 text-luxury-gold fill-luxury-gold" />
                <span>100% HIPAA Patient Safety</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image/Mockup Showcase */}
          <div className="lg:col-span-5 relative flex justify-center pt-8 lg:pt-0">
            {/* Ambient medical blue glow behind doctor card */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-tr from-blue-500/20 to-blue-400/10 opacity-30 blur-[75px] pointer-events-none rounded-full"></div>
            
            {/* Elite Doctor Card wrapped in 3D perspective mouse tilt */}
            <Card3DTilt className="relative w-full max-w-[380px]">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="relative w-full bg-white/90 backdrop-blur-md rounded-[36px] p-6 border border-blue-100/30 overflow-hidden"
                style={{
                  boxShadow: '0 25px 70px rgba(20, 40, 90, 0.12)',
                  transition: 'transform 400ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 400ms cubic-bezier(0.22, 1, 0.36, 1)'
                }}
                whileHover={{
                  y: -8,
                  boxShadow: '0 35px 80px rgba(20, 40, 90, 0.18)'
                }}
              >
                {/* Doctor Spotlight Image Banner */}
                <div className="relative h-[420px] w-full rounded-2xl bg-gradient-to-br from-premium-navy to-premium-navy-light overflow-hidden flex items-center justify-center">
                  <img
                    src={drPanwarPortrait}
                    alt="Dr. Kapil Dev Panwar - Gastroenterologist"
                    className="h-full w-full object-cover object-[center_top] opacity-95 hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Embedded luxury glass overlay */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 bg-white/12 backdrop-blur-xl rounded-[20px] border border-white/20 shadow-lg flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-amber-300 tracking-widest block leading-none mb-1">
                        Verified Specialist
                      </span>
                      <span className="text-white text-xs font-semibold font-display tracking-wide">
                        Super-Specialty Care
                      </span>
                    </div>
                    <div className="px-3 py-1.5 bg-white/25 rounded-xl text-white text-[10px] font-extrabold tracking-wider border border-white/20">
                      DM - GASTRO
                    </div>
                  </div>
                </div>

                {/* Bio Details */}
                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display font-bold text-lg text-premium-navy">
                      {profile.name}
                    </h2>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-blue-50 text-soft-blue rounded-full">
                      {profile.experience} Exp
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 line-clamp-3 font-sans leading-relaxed">
                    {profile.bio}
                  </p>

                  {/* Micro Procedures badges */}
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-semibold text-gray-600 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
                      Endoscopy
                    </span>
                    <span className="text-[10px] font-semibold text-gray-600 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
                      Colonoscopy
                    </span>
                    <span className="text-[10px] font-semibold text-gray-600 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
                      Hepatology
                    </span>
                    <span className="text-[10px] font-semibold text-gray-600 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
                      FibroScan
                    </span>
                  </div>
                </div>

                {/* Clinic Timings Spotter */}
                <div className="mt-5 p-3.5 bg-[#FAFBFD] border border-gray-100 rounded-2xl space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                    Today's Consultation Timings
                  </span>
                  <span className="text-xs text-premium-navy font-semibold block font-sans">
                    {profile.timings.weekdays}
                  </span>
                  <span className="text-[10px] text-emerald-600 font-medium block">
                    ● Consultation Open • Near Civil Lines, Muzaffarnagar
                  </span>
                </div>
              </motion.div>
            </Card3DTilt>

            {/* Left float widget (Advanced Tech) */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.4 },
                x: { duration: 0.5, delay: 0.4 },
                y: { repeat: Infinity, duration: 5, ease: "easeInOut" }
              }}
              className="hidden xl:flex absolute top-10 -left-16 p-3 bg-white/90 backdrop-blur-md rounded-2xl border border-gray-100 shadow-[0_15px_30px_rgba(0,0,0,0.04)] items-center space-x-3 max-w-[170px] z-20"
            >
              <div className="p-2 bg-amber-50 rounded-xl text-luxury-gold">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block font-bold uppercase leading-none">Pioneer</span>
                <span className="text-xs text-premium-navy font-semibold block leading-tight mt-1">NBI Diagnostic Tech</span>
              </div>
            </motion.div>

            {/* Right float widget (Safety standards) */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0, y: [0, 10, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.5 },
                x: { duration: 0.5, delay: 0.5 },
                y: { repeat: Infinity, duration: 6, ease: "easeInOut", delay: 0.5 }
              }}
              className="hidden xl:flex absolute bottom-24 -right-14 p-3 bg-white/90 backdrop-blur-md rounded-2xl border border-gray-100 shadow-[0_15px_30px_rgba(0,0,0,0.04)] items-center space-x-3 max-w-[170px] z-20"
            >
              <div className="p-2 bg-blue-50 rounded-xl text-soft-blue">
                <HeartPulse className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block font-bold uppercase leading-none">Lab Safety</span>
                <span className="text-xs text-premium-navy font-semibold block leading-tight mt-1">100% Sterile Protocol</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Statistical Grid Section */}
        <div className="mt-20 border-t border-gray-100 pt-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="p-8 md:p-9 bg-white rounded-[24px] border border-[rgba(59,130,246,0.08)] shadow-[0_12px_40px_rgba(40,70,120,0.06)] hover:shadow-[0_20px_48px_rgba(37,99,235,0.09)] hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-[#2563EB] flex items-center justify-center flex-shrink-0">
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider leading-tight">{stat.label}</span>
                </div>
                <div className="font-sans font-extrabold text-3xl sm:text-4xl text-[#0F172A] tracking-tight leading-none">
                  {idx === 0 && <CountUp value={15} suffix="+ Years" />}
                  {idx === 1 && <CountUp value={25000} suffix="+" />}
                  {idx === 2 && <CountUp value={12000} suffix="+" />}
                  {idx === 3 && <CountUp value={4.9} decimals={1} suffix=" ★" />}
                </div>
                <div className="text-xs text-[#64748B] mt-2 leading-relaxed">
                  {stat.detail}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Floating Downward indicator */}
        <motion.div 
          className="flex justify-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <button
            onClick={handleGoToTreatments}
            className="p-2 text-gray-400 hover:text-premium-navy rounded-full hover:bg-gray-100/50 transition-all duration-200 animate-bounce cursor-pointer"
            aria-label="View specialties"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
