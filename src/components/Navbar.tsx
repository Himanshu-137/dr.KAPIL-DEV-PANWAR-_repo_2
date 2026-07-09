/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import { Stethoscope, User, Calendar, Menu, X, Shield, LayoutDashboard, Globe, AlertTriangle, Home, BookOpen, Image, ChevronRight, Activity } from 'lucide-react';

interface NavbarProps {
  currentView: 'public' | 'admin';
  onViewChange: (view: 'public' | 'admin') => void;
  currentPage: 'home' | 'about' | 'treatments' | 'blog' | 'gallery' | 'contact';
  onPageChange: (page: 'home' | 'about' | 'treatments' | 'blog' | 'gallery' | 'contact') => void;
  onOpenBooking: () => void;
  onOpenEmergency: () => void;
}

export default function Navbar({
  currentView,
  onViewChange,
  currentPage,
  onPageChange,
  onOpenBooking,
  onOpenEmergency,
}: NavbarProps) {
  const { language, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAdminLogin = (e: FormEvent) => {
    e.preventDefault();
    // Senior professional override or standard easy credential
    if (adminPassword === 'admin123' || adminPassword === 'doctor') {
      onViewChange('admin');
      setShowAdminLogin(false);
      setAdminPassword('');
      setLoginError('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setLoginError('Invalid medical credentials. Please try again.');
    }
  };

  const menuItems = [
    { 
      name: t('navHome'), 
      page: 'home', 
      icon: Home, 
      description: language === 'en' ? 'Return to welcome page' : 'मुख्य पृष्ठ पर वापस जाएं',
      color: 'from-blue-500/10 to-blue-600/5',
      iconColor: 'text-blue-600',
    },
    { 
      name: t('navAbout'), 
      page: 'about', 
      icon: User, 
      description: language === 'en' ? 'Academic credentials & profile' : 'डॉक्टर साहब की योग्यता और परिचय',
      color: 'from-indigo-500/10 to-indigo-600/5',
      iconColor: 'text-indigo-600',
    },
    { 
      name: t('navSpecialties'), 
      page: 'treatments', 
      icon: Stethoscope, 
      description: language === 'en' ? 'Gastroenterology treatments' : 'गैस्ट्रोएंटरोलॉजी चिकित्सा व उपचार',
      color: 'from-emerald-500/10 to-emerald-600/5',
      iconColor: 'text-emerald-600',
    },
    { 
      name: t('navBlog'), 
      page: 'blog', 
      icon: BookOpen, 
      description: language === 'en' ? 'Liver & gastro health insights' : 'लिवर एवं पेट स्वास्थ्य से जुड़ी जानकारी',
      color: 'from-purple-500/10 to-purple-600/5',
      iconColor: 'text-purple-600',
    },
    { 
      name: t('navGallery'), 
      page: 'gallery', 
      icon: Image, 
      description: language === 'en' ? 'View advanced facility tour' : 'आधुनिक क्लिनिक व लैब का दौरा',
      color: 'from-cyan-500/10 to-cyan-600/5',
      iconColor: 'text-cyan-600',
    },
    { 
      name: t('navContact'), 
      page: 'contact', 
      icon: Calendar, 
      description: language === 'en' ? 'Consultation scheduler' : 'परामर्श हेतु स्लॉट बुक करें',
      color: 'from-amber-500/10 to-amber-600/5',
      iconColor: 'text-amber-600',
    },
  ] as const;

  const handleNavClick = (page: 'home' | 'about' | 'treatments' | 'blog' | 'gallery' | 'contact') => {
    setIsMobileMenuOpen(false);
    if (currentView === 'admin') {
      onViewChange('public');
    }
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav
        id="navbar-container"
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 pt-5 px-4 flex justify-center"
      >
        <div 
          className="w-full max-w-[92%] transition-all duration-500 rounded-[24px] py-3.5 px-6 sm:px-8"
          style={{
            background: 'rgba(255, 255, 255, 0.78)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(80, 120, 180, 0.08)',
            boxShadow: '0 20px 60px rgba(30, 60, 120, 0.08)'
          }}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleNavClick('home')}>
              <div className="p-2.5 bg-gradient-to-br from-premium-navy to-soft-blue rounded-xl text-white shadow-md">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display font-bold text-lg tracking-tight text-premium-navy block leading-tight">
                  Dr. K. D. Panwar
                </span>
                <span className="font-sans text-[10px] uppercase tracking-widest text-[#2563EB] font-semibold block leading-none">
                  {language === 'en' ? 'Gastroenterology & Hepatology' : 'गैस्ट्रोएंटरोलॉजी एवं हेपेटोलॉजी'}
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            {currentView === 'public' && (
              <div className="hidden lg:flex items-center space-x-1">
                {menuItems.map((item) => {
                  const isActive = currentPage === item.page;
                  return (
                    <button
                      key={item.name}
                      onClick={() => handleNavClick(item.page)}
                      className={`font-display relative text-xs sm:text-sm font-semibold tracking-wide px-3.5 py-2.5 rounded-xl transition-all duration-300 cursor-pointer ${
                        isActive ? 'text-premium-navy' : 'text-[#64748B] hover:text-premium-navy'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeNavIndicator"
                          className="absolute inset-0 bg-[#2563EB]/8 rounded-xl"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{item.name}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {currentView === 'admin' && (
              <div className="hidden lg:flex items-center space-x-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="font-sans text-xs font-semibold text-blue-800 uppercase tracking-wider">
                  {language === 'en' ? 'Clinician Dashboard Mode' : 'क्लीनिशियन डैशबोर्ड मोड'}
                </span>
              </div>
            )}

            {/* CTA Actions */}
            <div className="hidden sm:flex items-center space-x-3">
              <LanguageSwitcher variant="navbar" className="mr-1" />
              {currentView === 'admin' ? (
                <button
                  onClick={() => onViewChange('public')}
                  className="group flex items-center space-x-1.5 px-4.5 py-2 text-sm font-semibold text-[#2563EB] bg-white border border-[#2563EB]/30 hover:border-[#2563EB] hover:bg-[#2563EB]/5 rounded-[16px] transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
                >
                  <Globe className="w-4 h-4 text-[#2563EB] transition-transform duration-300 group-hover:rotate-12" />
                  <span>{language === 'en' ? 'Exit Admin' : 'बाहर निकलें'}</span>
                </button>
              ) : (
                <button
                  onClick={() => setShowAdminLogin(true)}
                  className="group flex items-center space-x-1.5 px-4.5 py-2 text-sm font-semibold text-[#2563EB] bg-white border border-[#2563EB]/30 hover:border-[#2563EB] hover:bg-[#2563EB]/5 rounded-[16px] transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
                >
                  <Shield className="w-4 h-4 text-[#2563EB] transition-transform duration-300 group-hover:rotate-12" />
                  <span>{language === 'en' ? 'Admin Desk' : 'एडमिन डेस्क'}</span>
                </button>
              )}

              <button
                onClick={onOpenEmergency}
                className="flex items-center space-x-1 px-3.5 py-2 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-[12px] transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{language === 'en' ? 'ER Hotline' : 'आपातकालीन'}</span>
              </button>

              <button
                onClick={onOpenBooking}
                className="group flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6] text-white font-sans font-semibold text-sm rounded-[16px] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(37,99,235,0.4)] active:scale-[0.97]"
                style={{
                  boxShadow: '0 12px 30px rgba(37, 99, 235, 0.25)'
                }}
              >
                <Calendar className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12" />
                <span>{language === 'en' ? 'Book Appointment' : 'परामर्श बुक करें'}</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center space-x-2">
              <button
                onClick={onOpenBooking}
                className="px-3.5 py-2 bg-gradient-to-r from-premium-navy to-soft-blue text-white rounded-lg text-xs font-semibold"
              >
                {language === 'en' ? 'Book' : 'बुक करें'}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-600 hover:text-premium-navy hover:bg-gray-100 rounded-xl transition-all"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-2xl absolute w-full left-0 z-40 overflow-hidden"
            >
              <div className="px-5 py-6 space-y-6 max-h-[calc(100vh-80px)] overflow-y-auto">
                {/* Language Switcher for Mobile Drawer */}
                <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                  <div className="flex items-center space-x-2 text-gray-800">
                    <Globe className="w-4 h-4 text-[#2563EB]" />
                    <span className="font-display font-bold text-sm">
                      {language === 'en' ? 'Select Language' : 'भाषा का चयन करें'}
                    </span>
                  </div>
                  <LanguageSwitcher variant="mobile" />
                </div>

                {currentView === 'public' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {menuItems.map((item, idx) => {
                      const Icon = item.icon;
                      const isActive = currentPage === item.page;
                      return (
                        <motion.button
                          key={item.name}
                          onClick={() => handleNavClick(item.page)}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.04 }}
                          className={`group text-left p-4 rounded-2xl border transition-all duration-300 flex items-start space-x-3.5 cursor-pointer relative overflow-hidden ${
                            isActive
                              ? 'bg-gradient-to-br from-soft-blue-light/70 to-blue-50/40 border-soft-blue/30 shadow-[0_4px_15px_rgba(58,134,200,0.06)]'
                              : 'bg-white border-gray-100 hover:border-gray-200 hover:bg-gray-50/50 shadow-sm'
                          }`}
                        >
                          {/* Active visual bar */}
                          {isActive && (
                            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-premium-navy to-soft-blue rounded-r-md" />
                          )}

                          {/* Icon container */}
                          <div className={`p-2.5 rounded-xl bg-gradient-to-br ${item.color} ${item.iconColor} transition-transform duration-300 group-hover:scale-110 flex-shrink-0`}>
                            <Icon className="w-5 h-5" />
                          </div>

                          {/* Text content */}
                          <div className="flex-1 min-w-0 pr-2">
                            <h4 className={`font-display font-bold text-sm tracking-tight transition-colors ${
                              isActive ? 'text-premium-navy' : 'text-gray-800 group-hover:text-premium-navy'
                            }`}>
                              {item.name}
                            </h4>
                            <p className="font-sans text-[11px] text-gray-500 leading-normal mt-0.5 group-hover:text-gray-600">
                              {item.description}
                            </p>
                          </div>

                          {/* Subtle arrow indicator */}
                          <div className="flex items-center justify-center self-center text-gray-300 group-hover:text-soft-blue transition-colors flex-shrink-0">
                            <ChevronRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                )}

                {currentView === 'admin' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-4 bg-gradient-to-br from-blue-50/60 to-indigo-50/40 border border-blue-100 rounded-2xl flex items-center space-x-3.5 shadow-sm"
                  >
                    <div className="p-3 bg-blue-500 text-white rounded-xl shadow-md animate-pulse">
                       <Activity className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-blue-900">
                        {language === 'en' ? 'Clinician Portal Live' : 'क्लीनिशियन पोर्टल चालू है'}
                      </h4>
                      <p className="font-sans text-xs text-blue-700/80 mt-0.5">
                        {language === 'en' ? 'Secure dashboard environment' : 'सुरक्षित डैशबोर्ड वातावरण'}
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Bottom Actions and Controls Panel */}
                <div className="pt-5 border-t border-gray-100 flex flex-col space-y-3">
                  {currentView === 'admin' ? (
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        onViewChange('public');
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-5 py-4 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-800 text-sm font-semibold rounded-2xl cursor-pointer transition-all duration-200"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-white rounded-lg border border-gray-200 text-soft-blue shadow-sm">
                          <Globe className="w-4 h-4" />
                        </div>
                        <div className="text-left">
                          <span className="block text-sm font-bold text-gray-800">
                            {language === 'en' ? 'Exit Admin Portal' : 'एडमिन पोर्टल से बाहर निकलें'}
                          </span>
                          <span className="block text-[10px] text-gray-500 font-normal mt-0.5">
                            {language === 'en' ? 'Return to public website view' : 'सार्वजनिक वेबसाइट दृश्य पर वापस लौटें'}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </motion.button>
                  ) : (
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setShowAdminLogin(true);
                      }}
                      className="w-full flex items-center justify-between px-5 py-4 bg-[#FAFBFD] hover:bg-soft-blue/5 border border-soft-blue/15 hover:border-soft-blue/30 text-gray-800 text-sm font-semibold rounded-2xl cursor-pointer transition-all duration-300"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-soft-blue/10 rounded-lg text-premium-navy shadow-sm">
                          <Shield className="w-4 h-4" />
                        </div>
                        <div className="text-left">
                          <span className="block text-sm font-bold text-premium-navy">
                            {language === 'en' ? 'Clinician Admin Desk' : 'क्लीनिशियन एडमिन डेस्क'}
                          </span>
                          <span className="block text-[10px] text-gray-500 font-normal mt-0.5">
                            {language === 'en' ? 'Manage appointments, logs, and blog articles' : 'अपॉइंटमेंट, लॉग और ब्लॉग लेखों को प्रबंधित करें'}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </motion.button>
                  )}

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onOpenEmergency();
                    }}
                    className="w-full flex items-center justify-between px-5 py-4 bg-red-50 hover:bg-red-100/70 border border-red-100/80 hover:border-red-200 text-red-600 text-sm font-semibold rounded-2xl cursor-pointer transition-all duration-300 relative overflow-hidden"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-red-100/80 rounded-lg text-red-600 shadow-sm relative">
                        <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                        </span>
                        <AlertTriangle className="w-4 h-4" />
                      </div>
                      <div className="text-left">
                        <span className="block text-sm font-bold text-red-700">
                          {language === 'en' ? 'Emergency Guidelines' : 'आपातकालीन निर्देश'}
                        </span>
                        <span className="block text-[10px] text-red-500/80 font-normal mt-0.5">
                          {language === 'en' ? '24/7 critical gastrointestinal care hotline' : '24/7 पेट एवं लिवर से संबंधित तत्काल आपातकालीन सेवा'}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-red-400" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Admin Login Modal */}
      {showAdminLogin && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 sm:p-8 shadow-2xl relative border border-gray-100">
            <button
              onClick={() => {
                setShowAdminLogin(false);
                setAdminPassword('');
                setLoginError('');
              }}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-blue-50 text-premium-navy rounded-2xl flex items-center justify-center mx-auto mb-3">
                <LayoutDashboard className="w-6 h-6 text-soft-blue" />
              </div>
              <h3 className="font-display font-bold text-xl text-premium-navy">
                {language === 'en' ? 'Clinician Admin Gate' : 'क्लीनिशियन एडमिन गेट'}
              </h3>
              <p className="font-sans text-xs text-gray-500 mt-1">
                {language === 'en' 
                  ? 'Enter your security key to access patient, blog, and appointment management systems.'
                  : 'मरीजों, ब्लॉग और अपॉइंटमेंट प्रणालियों को प्रबंधित करने के लिए अपनी सुरक्षा पासकी दर्ज करें।'}
              </p>
            </div>

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                  {language === 'en' ? 'Security Passkey' : 'सुरक्षा पासकी'}
                </label>
                <input
                  type="password"
                  placeholder={language === 'en' ? "Enter Passcode (e.g. doctor)" : "पासकोड दर्ज करें (उदा. doctor)"}
                  value={adminPassword}
                  onChange={(e) => {
                    setAdminPassword(e.target.value);
                    setLoginError('');
                  }}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-sm transition-all focus:outline-none"
                  required
                />
              </div>

              {loginError && (
                <div className="p-3 bg-red-50 text-red-600 text-xs font-medium rounded-xl">
                  {language === 'en' ? 'Invalid medical credentials. Please try again.' : 'अमान्य चिकित्सा क्रेडेंशियल्स। कृपया पुन: प्रयास करें।'}
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-premium-navy to-soft-blue hover:shadow-lg hover:shadow-soft-blue/20 text-white font-sans font-semibold text-sm rounded-xl transition-all"
                >
                  {language === 'en' ? 'Verify Credentials' : 'सत्यापित करें'}
                </button>
              </div>

              <div className="text-center">
                <span className="font-sans text-[10px] text-gray-400">
                  {language === 'en' ? 'Demo Credentials:' : 'प्रदर्शन क्रेडेंशियल्स:'} <strong className="text-gray-600">doctor</strong> {language === 'en' ? 'or' : 'या'} <strong className="text-gray-600">admin123</strong>
                </span>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
