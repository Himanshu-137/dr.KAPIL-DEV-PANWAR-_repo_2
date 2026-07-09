/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Calendar, Phone, Award, ShieldCheck, HeartPulse, CheckCircle2, MessageCircle, Star } from 'lucide-react';
import { db } from '../data/mockDatabase';
import { CountUp, Card3DTilt } from './PremiumEffects';
import drPanwarPortrait from '../assets/Screenshot 2026-06-24 200618.png';
import clinicBuildingBg from '../assets/clinic-building-bg.png';
import { SplitText } from './SplitText';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenEmergency: () => void;
  onNavigate: (page: 'home' | 'about' | 'treatments' | 'blog' | 'gallery' | 'contact') => void;
}

export default function Hero({ onOpenBooking, onOpenEmergency, onNavigate }: HeroProps) {
  const { language, t } = useLanguage();
  const profile = db.getProfile();

  const stats = [
    { label: t('experienceLabel'), value: t('experienceValue'), icon: Award, detail: t('experienceDetail') },
    { label: t('patientsLabel'), value: '25,000+', icon: CheckCircle2, detail: t('patientsDetail') },
    { label: t('endoscopyLabel'), value: '12,000+', icon: HeartPulse, detail: t('endoscopyDetail') },
    { label: t('successLabel'), value: '99.8%', icon: Star, detail: t('successDetail') },
  ];

  const translatedProcs = language === 'en'
    ? ['Endoscopy', 'Colonoscopy', 'Hepatology', 'FibroScan']
    : ['एंडोस्कोपी', 'कोलोनोस्कोपी', 'लिवर रोग विशेषज्ञता', 'फाइब्रोस्कैन'];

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
    <section id="home" className="relative min-h-[95vh] pt-24 pb-12 lg:pt-36 lg:pb-24 overflow-hidden flex items-center bg-white">
      {/* Luxury Background Image with Slow Zoom-Out */}
      <div id="hero-bg-container" className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 15, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat origin-center md:bg-fixed opacity-100"
          style={{ backgroundImage: `url(${clinicBuildingBg})` }}
        />

        {/* Luxury Light-to-Transparent Gradient Overlay: extremely soft and optimized for building clarity */}
        <div id="hero-overlay-gradient" className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/10 md:from-white/30 md:via-transparent md:to-transparent pointer-events-none" />

        {/* Extremely subtle Vignette to keep building image clear */}
        <div id="hero-overlay-vignette" className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_75%,rgba(241,245,249,0.02)_100%)] pointer-events-none" />

        {/* Soft White Ambient Glow */}
        <div id="hero-white-glow" className="absolute bottom-1/3 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] bg-blue-50/5 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div id="hero-content-wrapper" className="w-full max-w-full px-4 sm:px-8 lg:px-16 xl:px-24 mx-auto relative z-10">
        <div id="hero-grid" className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 w-full">
          {/* Text Left (At Left Corner) wrapped in a premium glass container for extreme clarity and symmetry */}
          <motion.div
            id="hero-text-block"
            className="w-full lg:max-w-[580px] xl:max-w-[640px] space-y-6 sm:space-y-8 text-left bg-white/30 backdrop-blur-[3px] p-5 xs:p-6 sm:p-10 rounded-[24px] sm:rounded-[32px] border border-white/40 shadow-[0_20px_40px_-10px_rgba(15,23,42,0.02)]"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              id="hero-badge"
              className="inline-flex items-center space-x-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-50/80 border border-blue-100 rounded-full shadow-sm"
              variants={itemVariants}
            >
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-blue-500 animate-pulse"></span>
              <span className="font-sans text-[10px] sm:text-xs font-semibold text-blue-700 tracking-wider uppercase">
                {t('badgeText')}
              </span>
            </motion.div>

            <div id="hero-headings" className="space-y-4 sm:space-y-6">
              <h1 id="hero-title" className="font-display font-extrabold text-3xl xs:text-4xl sm:text-5xl lg:text-6.5xl text-slate-900 tracking-tight leading-[1.22]">
                <SplitText text={t('heroTitle1')} delay={0.15} /><br />
                <SplitText
                  text={t('heroTitle2')}
                  className="bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-500 bg-clip-text text-transparent"
                  delay={0.5}
                />
              </h1>
              <motion.p
                id="hero-description"
                className="font-sans text-sm sm:text-base md:text-lg text-slate-700 max-w-2xl leading-relaxed pt-1 sm:pt-2 font-medium"
                variants={itemVariants}
              >
                {language === 'en' ? (
                  <>
                    Consult with <strong className="text-slate-900">{profile.name}</strong>, Senior Gastroenterologist & Hepatologist. Introducing western UP to advanced therapeutic endoscopy, non-invasive liver FibroScans, and personalized digestive wellness.
                  </>
                ) : (
                  <>
                    <strong className="text-slate-900">{profile.name}</strong> (वरिष्ठ गैस्ट्रोएंट्रोलॉजिस्ट और लिवर रोग विशेषज्ञ) से परामर्श लें। मुजफ्फरनगर एवं पश्चिमी उत्तर प्रदेश में दर्द रहित एंडोस्कोपी, आधुनिक लिवर फाइब्रोस्कैन और पेट के रोगों का सटीक उपचार उपलब्ध है।
                  </>
                )}
              </motion.p>
            </div>

            {/* Premium CTA Block */}
            <motion.div
              id="hero-cta-block"
              className="flex flex-col sm:flex-row items-center justify-start gap-3 sm:gap-4 pt-2 sm:pt-4"
              variants={itemVariants}
            >
              <motion.button
                id="btn-hero-booking"
                onClick={onOpenBooking}
                whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(59, 130, 246, 0.4)' }}
                whileTap={{ scale: 0.97 }}
                className="group w-full sm:w-auto flex items-center justify-center space-x-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-sans text-sm sm:text-base font-semibold rounded-[12px] sm:rounded-[16px] transition-all duration-300 cursor-pointer"
                style={{
                  boxShadow: '0 12px 30px rgba(37, 99, 235, 0.2)'
                }}
              >
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-white transition-transform duration-300 group-hover:rotate-12" />
                <span>{t('bookPriority')}</span>
              </motion.button>

              <motion.button
                id="btn-hero-whatsapp"
                onClick={handleWhatsApp}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group w-full sm:w-auto flex items-center justify-center space-x-2 px-5 sm:px-7 py-3.5 sm:py-4 bg-emerald-50/90 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/60 font-sans text-sm sm:text-base font-semibold rounded-[12px] sm:rounded-[16px] transition-all duration-300 cursor-pointer"
                style={{
                  boxShadow: '0 10px 30px rgba(16,185,129,0.06)'
                }}
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 fill-emerald-50 transition-transform duration-300 group-hover:rotate-12" />
                <span>{t('consultWhatsapp')}</span>
              </motion.button>

              <motion.button
                id="btn-hero-call"
                onClick={handleCallNow}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group w-full sm:w-auto flex items-center justify-center space-x-2 px-5 sm:px-7 py-3.5 sm:py-4 bg-slate-50/90 hover:bg-slate-100 border border-slate-200 text-slate-700 font-sans text-sm sm:text-base font-semibold rounded-[12px] sm:rounded-[16px] transition-all duration-300 cursor-pointer backdrop-blur-sm"
                style={{
                  boxShadow: '0 10px 30px rgba(20,40,90,.03)'
                }}
              >
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-600 transition-transform duration-300 group-hover:rotate-12" />
                <span>{t('callClinic')}</span>
              </motion.button>
            </motion.div>

            {/* Quick Trust badges */}
            <motion.div
              id="hero-trust-badges"
              className="flex flex-wrap items-center justify-start gap-x-4 gap-y-3 sm:gap-6 pt-5 sm:pt-6 border-t border-slate-150 max-w-xl"
              variants={itemVariants}
            >
              <div className="flex items-center space-x-1.5 text-[11px] sm:text-xs text-slate-700 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600" />
                <span>{t('nmcBadge')}</span>
              </div>
              <div className="flex items-center space-x-1.5 text-[11px] sm:text-xs text-slate-700 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600" />
                <span>{t('labBadge')}</span>
              </div>
              <div className="flex items-center space-x-1.5 text-[11px] sm:text-xs text-slate-700 font-medium">
                <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500 fill-amber-500" />
                <span>{t('hipaaBadge')}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image/Mockup Showcase - Floating Doctor Card (At Right Corner) */}
          <div id="hero-card-column" className="w-full lg:max-w-[420px] relative flex justify-center lg:justify-end pt-8 lg:pt-0">
            {/* Ambient medical blue glow behind doctor card */}
            <div id="hero-card-glow" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-tr from-blue-300/5 to-indigo-200/5 opacity-30 blur-[95px] pointer-events-none rounded-full" />

            {/* Elite Doctor Card wrapped in 3D perspective mouse tilt */}
            <Card3DTilt id="hero-doctor-tilt" className="relative w-full max-w-[380px]">
              <motion.div
                id="doctor-card-glass"
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -12, 0]
                }}
                transition={{
                  opacity: { duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.2 },
                  scale: { duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.2 },
                  y: { repeat: Infinity, duration: 6, ease: "easeInOut" }
                }}
                className="relative w-full bg-white/20 backdrop-blur-[6px] rounded-[24px] sm:rounded-[32px] p-4 sm:p-6 border border-white/30 overflow-hidden shadow-[0_20px_50px_rgba(15,23,42,0.03)]"
                style={{
                  transition: 'border-color 400ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 400ms cubic-bezier(0.22, 1, 0.36, 1)'
                }}
                whileHover={{
                  boxShadow: '0 30px 60px rgba(15,23,42,0.08)',
                  borderColor: 'rgba(255,255,255,0.6)'
                }}
              >
                {/* Doctor Spotlight Image Banner */}
                <div id="doctor-image-container" className="relative h-[260px] xs:h-[300px] sm:h-[380px] w-full rounded-xl sm:rounded-2xl bg-gradient-to-br from-white/10 to-white/5 overflow-hidden flex items-center justify-center border border-white/30">
                  <img
                    src={drPanwarPortrait}
                    alt="Dr. Kapil Dev Panwar - Gastroenterologist"
                    className="h-full w-full object-cover object-[center_top] opacity-95 hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />

                  {/* Embedded luxury glass overlay */}
                  <div id="doctor-status-badge" className="absolute bottom-3 left-3 right-3 p-3.5 bg-white/70 backdrop-blur-md rounded-xl border border-white/40 shadow-sm flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-amber-600 tracking-wider block mb-0.5">
                        {t('verifiedSpecialist')}
                      </span>
                      <span className="text-slate-800 text-xs font-semibold tracking-wide">
                        {t('superSpecialty')}
                      </span>
                    </div>
                    <div className="px-2.5 py-1 bg-white/80 text-blue-700 rounded-lg text-[10px] font-bold tracking-wider border border-white/40">
                      {t('gastroDeg')}
                    </div>
                  </div>
                </div>

                {/* Bio Details */}
                <div id="doctor-bio-details" className="mt-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display font-bold text-lg text-slate-900">
                      {t('drName')}
                    </h2>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-white/60 text-blue-700 rounded-full border border-white/50">
                      {profile.experience} {language === 'en' ? 'Exp' : 'अनुभव'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-800 line-clamp-3 font-sans leading-relaxed">
                    {language === 'en' ? profile.bio : t('drBio')}
                  </p>

                  {/* Micro Procedures badges */}
                  <div id="doctor-procedures-badges" className="pt-1 flex flex-wrap gap-1.5">
                    {translatedProcs.map((proc) => (
                      <span key={proc} className="text-[10px] font-semibold text-slate-800 bg-white/40 px-2.5 py-1 rounded-lg border border-white/40">
                        {proc}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Clinic Timings Spotter */}
                <div id="doctor-timings-spotter" className="mt-5 p-3.5 bg-white/40 backdrop-blur-sm border border-white/40 rounded-2xl space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
                    {t('clinicTimings')}
                  </span>
                  <span className="text-xs text-slate-900 font-semibold block font-sans">
                    {t('timingsValue')}
                  </span>
                  <span className="text-[10px] text-emerald-600 font-medium block flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block"></span>
                    {language === 'en' ? 'Consultation Open • Near Civil Lines, Muzaffarnagar' : 'परामर्श जारी है • सिविल लाइंस के पास, मुजफ्फरनगर'}
                  </span>
                </div>
              </motion.div>
            </Card3DTilt>

            {/* Left float widget (Advanced Tech) */}
            <motion.div
              id="widget-advanced-tech"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.4 },
                x: { duration: 0.5, delay: 0.4 },
                y: { repeat: Infinity, duration: 5, ease: "easeInOut" }
              }}
              className="hidden xl:flex absolute top-10 -left-16 p-3 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200/50 shadow-[0_15px_30px_rgba(15,23,42,0.06)] items-center space-x-3 max-w-[170px] z-20"
            >
              <div className="p-2 bg-amber-50 rounded-xl text-amber-600">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block font-bold uppercase leading-none">{language === 'en' ? 'Pioneer' : 'प्रथम क्षेत्र'}</span>
                <span className="text-xs text-slate-900 font-semibold block leading-tight mt-1">{language === 'en' ? 'NBI Diagnostic Tech' : 'NBI आधुनिक तकनीक'}</span>
              </div>
            </motion.div>

            {/* Right float widget (Safety standards) */}
            <motion.div
              id="widget-sterile-safety"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0, y: [0, 10, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.5 },
                x: { duration: 0.5, delay: 0.5 },
                y: { repeat: Infinity, duration: 6, ease: "easeInOut", delay: 0.5 }
              }}
              className="hidden xl:flex absolute bottom-24 -right-14 p-3 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200/50 shadow-[0_15px_30px_rgba(15,23,42,0.06)] items-center space-x-3 max-w-[170px] z-20"
            >
              <div className="p-2 bg-blue-50 rounded-xl text-blue-600">
                <HeartPulse className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block font-bold uppercase leading-none">{language === 'en' ? 'Lab Safety' : 'लैब सुरक्षा'}</span>
                <span className="text-xs text-slate-900 font-semibold block leading-tight mt-1">{language === 'en' ? '100% Sterile Protocol' : '100% स्वच्छ वातावरण'}</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Statistical Grid Section - styled to blend perfectly with luxury background */}
        <div id="hero-stats-grid" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mt-12 sm:mt-16 lg:mt-20">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="p-4 xs:p-5 sm:p-8 md:p-9 bg-white/80 backdrop-blur-md rounded-[20px] sm:rounded-[24px] border border-slate-200/50 shadow-[0_8px_30px_rgba(15,23,42,0.03)] hover:border-blue-300/40 hover:shadow-[0_15px_35px_rgba(37,99,235,0.05)] hover:-translate-y-1 transition-all duration-300 text-slate-900"
            >
              <div className="flex flex-col xs:flex-row items-start xs:items-center gap-2 xs:gap-3 mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 border border-blue-100">
                  <stat.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="text-[9px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider leading-tight">{stat.label}</span>
              </div>
              <div className="font-sans font-extrabold text-xl xs:text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight leading-none">
                {idx === 0 && <CountUp value={15} suffix={language === 'en' ? "+ Years" : "+ वर्ष"} />}
                {idx === 1 && <CountUp value={25000} suffix="+" />}
                {idx === 2 && <CountUp value={12000} suffix="+" />}
                {idx === 3 && <CountUp value={4.9} decimals={1} suffix=" ★" />}
              </div>
              <div className="text-[10px] sm:text-xs text-slate-600 mt-1.5 sm:mt-2 leading-relaxed">
                {stat.detail}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Downward indicator */}
        <motion.div
          id="hero-scroll-indicator"
          className="flex justify-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <button
            id="btn-hero-scroll-down"
            onClick={handleGoToTreatments}
            className="p-2 text-slate-400 hover:text-blue-600 rounded-full hover:bg-slate-100 transition-all duration-200 animate-bounce cursor-pointer"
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