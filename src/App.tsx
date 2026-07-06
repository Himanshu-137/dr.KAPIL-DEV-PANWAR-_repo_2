/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageCircle, Calendar } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import TreatmentsSection from './components/TreatmentsSection';
import PatientJourney from './components/PatientJourney';
import AppointmentsSection from './components/AppointmentsSection';
import BlogSection from './components/BlogSection';
import GallerySection from './components/GallerySection';
import TestimonialsSection from './components/TestimonialsSection';
import TechnologySection from './components/TechnologySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import { ScrollProgress } from './components/PremiumEffects';
import { SplitText } from './components/SplitText';

export default function App() {
  const [currentView, setCurrentView] = useState<'public' | 'admin'>('public');
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'treatments' | 'blog' | 'gallery' | 'contact'>('home');

  const navigateToPage = (target: 'home' | 'about' | 'treatments' | 'blog' | 'gallery' | 'contact') => {
    if (target === currentPage) return;
    setCurrentPage(target);
  };

  const navigateToView = (target: 'public' | 'admin') => {
    if (target === currentView) return;
    setCurrentView(target);
  };

  // Smooth scroll reset on page or view transition
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [currentView, currentPage]);

  const handleOpenBooking = (condition?: string) => {
    navigateToPage('contact');
  };

  const handleOpenEmergency = () => {
    window.location.href = 'tel:+919837011400';
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 1.02 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            className="space-y-4"
          >
            {/* Spotlight Hero Intro */}
            <Hero
              onOpenBooking={handleOpenBooking}
              onOpenEmergency={handleOpenEmergency}
              onNavigate={navigateToPage}
            />

            {/* Technology Capabilities Section */}
            <TechnologySection />

            {/* Animated Patient Journey Tracker */}
            <PatientJourney />

            {/* Verified Patient Testimonials Feed */}
            <TestimonialsSection />
          </motion.div>
        );
      case 'about':
        return (
          <motion.div
            key="about"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 1.02 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
          >
            {/* Geometrical Header Accent */}
            <div className="pt-36 pb-16 bg-gradient-to-b from-blue-50/20 via-transparent to-white text-center relative overflow-hidden border-b border-gray-100">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:20px_20px]"></div>
              <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-soft-blue/5 rounded-full blur-[140px] pointer-events-none"></div>
              
              <div className="relative max-w-4xl mx-auto px-4 space-y-4">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-blue-50 text-soft-blue text-xs font-semibold rounded-full uppercase tracking-wider">
                  Professional Credentials
                </span>
                <h1 className="font-display font-bold text-4xl sm:text-5xl text-premium-navy tracking-tight leading-none">
                  <SplitText text="About Dr. Kapil Dev Panwar" delay={0.15} />
                </h1>
                <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-xl mx-auto leading-relaxed">
                  A detailed view of Dr. Panwar's academic honors, super-specialty DM Gastroenterology training, clinical fellowships, and patient-first healing philosophy.
                </p>
              </div>
            </div>

            {/* Clinician Profile Overview */}
            <AboutSection />
          </motion.div>
        );
      case 'treatments':
        return (
          <motion.div
            key="treatments"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 1.02 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
          >
            {/* Geometrical Header Accent */}
            <div className="pt-36 pb-16 bg-gradient-to-b from-emerald-50/10 via-transparent to-white text-center relative overflow-hidden border-b border-gray-100">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:20px_20px]"></div>
              <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none"></div>

              <div className="relative max-w-4xl mx-auto px-4 space-y-4">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full uppercase tracking-wider">
                  Specialized Clinical Interventions
                </span>
                <h1 className="font-display font-bold text-4xl sm:text-5xl text-premium-navy tracking-tight leading-none">
                  <SplitText text="Gastrointestinal Specialties" delay={0.15} />
                </h1>
                <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-xl mx-auto leading-relaxed">
                  Explore custom healthcare solutions for advanced liver conditions, acidity reversals, pediatric treatments, and modern therapeutic diagnostics.
                </p>
              </div>
            </div>

            {/* Super-Specialty Medical Treatments */}
            <TreatmentsSection
              onOpenBooking={handleOpenBooking}
              onOpenEmergency={handleOpenEmergency}
            />
          </motion.div>
        );
      case 'blog':
        return (
          <motion.div
            key="blog"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 1.02 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
          >
            {/* Geometrical Header Accent */}
            <div className="pt-36 pb-16 bg-gradient-to-b from-amber-50/10 via-transparent to-white text-center relative overflow-hidden border-b border-gray-100">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:20px_20px]"></div>
              <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none"></div>

              <div className="relative max-w-4xl mx-auto px-4 space-y-4">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full uppercase tracking-wider">
                  Patient Health Education
                </span>
                <h1 className="font-display font-bold text-4xl sm:text-5xl text-premium-navy tracking-tight leading-none">
                  <SplitText text="Medical Education & Health Portal" delay={0.15} />
                </h1>
                <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-xl mx-auto leading-relaxed">
                  Empowering you with scientific articles on liver wellness, acidity prevention, screening protocols, and gastroenterological health insights.
                </p>
              </div>
            </div>

            {/* Medical Education & Health Blog Portal */}
            <BlogSection />
          </motion.div>
        );
      case 'gallery':
        return (
          <motion.div
            key="gallery"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 1.02 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
          >
            {/* Geometrical Header Accent */}
            <div className="pt-36 pb-16 bg-gradient-to-b from-blue-50/10 via-transparent to-white text-center relative overflow-hidden border-b border-gray-100">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:20px_20px]"></div>
              <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-soft-blue/5 rounded-full blur-[140px] pointer-events-none"></div>

              <div className="relative max-w-4xl mx-auto px-4 space-y-4">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-blue-50 text-soft-blue text-xs font-semibold rounded-full uppercase tracking-wider">
                  State-of-the-art Infrastructure
                </span>
                <h1 className="font-display font-bold text-4xl sm:text-5xl text-premium-navy tracking-tight leading-none">
                  <SplitText text="Sterile Clinical Suite & Tech" delay={0.15} />
                </h1>
                <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-xl mx-auto leading-relaxed">
                  Step inside our highly sterile endoscopy systems, painless diagnosis laboratories, and premium hepatology clinical layout.
                </p>
              </div>
            </div>

            {/* Advanced Sterile Clinic & Lab Gallery */}
            <GallerySection />
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div
            key="contact"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 1.02 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            className="space-y-4"
          >
            {/* Geometrical Header Accent */}
            <div className="pt-36 pb-16 bg-gradient-to-b from-blue-50/20 via-transparent to-white text-center relative overflow-hidden border-b border-gray-100">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:20px_20px]"></div>
              <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-soft-blue/5 rounded-full blur-[140px] pointer-events-none"></div>

              <div className="relative max-w-4xl mx-auto px-4 space-y-4">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-blue-50 text-soft-blue text-xs font-semibold rounded-full uppercase tracking-wider">
                  Contact & Timings
                </span>
                <h1 className="font-display font-bold text-4xl sm:text-5xl text-premium-navy tracking-tight leading-none">
                  <SplitText text="Bookings & Consultations" delay={0.15} />
                </h1>
                <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-xl mx-auto leading-relaxed">
                  Initiate safe digital triage scheduling, view interactive clinic locations, and review common patient guidelines.
                </p>
              </div>
            </div>

            {/* Interactive Consultation Intake Scheduler */}
            <AppointmentsSection />

            {/* Local Contact Forms, Emergency Line, and Live Map */}
            <ContactSection />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen luxury-page-bg text-gray-900 overflow-x-hidden selection:bg-soft-blue/20 selection:text-premium-navy flex flex-col justify-between">
      {/* Global Scroll Progress bar */}
      <ScrollProgress />
      
      {/* Floating glass navigation header */}
      <Navbar
        currentView={currentView}
        onViewChange={(view) => navigateToView(view)}
        currentPage={currentPage}
        onPageChange={navigateToPage}
        onOpenBooking={() => handleOpenBooking()}
        onOpenEmergency={handleOpenEmergency}
      />

      <div className="w-full flex-grow">
        <AnimatePresence mode="wait">
          {currentView === 'public' ? (
            <main className="w-full relative" key="public-view">
              <AnimatePresence mode="wait">
                {renderPage()}
              </AnimatePresence>
            </main>
          ) : (
            /* Executive CRM operations cockpit */
            <main className="w-full relative" key="admin-view">
              <motion.div
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#FAFBFD]"
              >
                <Dashboard onExit={() => navigateToView('public')} />
              </motion.div>
            </main>
          )}
        </AnimatePresence>
      </div>

      <Footer onNavigate={navigateToPage} />

      {currentView === 'public' && (
        <div className="lg:hidden fixed bottom-5 left-4 right-4 z-45 bg-white/90 backdrop-blur-md border border-slate-200/60 rounded-[20px] shadow-[0_16px_40px_rgba(15,23,42,0.15)] p-2.5 flex items-center justify-between gap-2">
          <a
            href="tel:+919837011400"
            className="flex-1 flex items-center justify-center space-x-2 py-3 bg-slate-900 text-white rounded-[14px] text-xs font-semibold hover:bg-slate-850 active:scale-95 transition-all duration-200"
          >
            <Phone className="w-4 h-4 text-white" />
            <span>Call</span>
          </a>
          <a
            href="https://wa.me/919837011400?text=Hello%20Dr.%20Kapil%20Dev%20Panwar%2C%20I%20would%20like%20to%20inquire%20about%20booking%20an%20appointment%20for%20a%20gastro%20consultation."
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center space-x-2 py-3 bg-emerald-600 text-white rounded-[14px] text-xs font-semibold hover:bg-emerald-700 active:scale-95 transition-all duration-200"
          >
            <MessageCircle className="w-4 h-4 text-white fill-current" />
            <span>WhatsApp</span>
          </a>
          <button
            onClick={() => navigateToPage('contact')}
            className="flex-1 flex items-center justify-center space-x-2 py-3 bg-blue-600 text-white rounded-[14px] text-xs font-semibold hover:bg-blue-700 active:scale-95 transition-all duration-200"
          >
            <Calendar className="w-4 h-4 text-white" />
            <span>Book</span>
          </button>
        </div>
      )}
    </div>
  );
}
