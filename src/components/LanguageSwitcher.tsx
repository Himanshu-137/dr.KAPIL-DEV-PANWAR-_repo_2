/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Globe } from 'lucide-react';

interface LanguageSwitcherProps {
  className?: string;
  variant?: 'navbar' | 'mobile' | 'hero';
}

export default function LanguageSwitcher({ className = '', variant = 'navbar' }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  if (variant === 'hero') {
    return (
      <motion.button
        id="hero-lang-toggle"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleLanguage}
        className={`flex items-center space-x-2 px-4 py-2 bg-white/70 backdrop-blur-md rounded-full border border-blue-100 shadow-sm text-xs font-semibold text-[#2563EB] cursor-pointer hover:bg-blue-50/50 transition-colors ${className}`}
      >
        <Globe className="w-4 h-4 animate-pulse text-[#2563EB]" />
        <span>{language === 'en' ? 'हिन्दी में पढ़ें' : 'Read in English'}</span>
      </motion.button>
    );
  }

  return (
    <div
      id={`lang-switcher-${variant}`}
      className={`inline-flex items-center p-1 bg-slate-100/60 backdrop-blur-sm rounded-xl border border-slate-200/50 ${className}`}
    >
      <button
        onClick={() => setLanguage('en')}
        className={`relative px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer ${
          language === 'en'
            ? 'text-[#2563EB] shadow-sm'
            : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        {language === 'en' && (
          <motion.div
            layoutId={`active-lang-bg-${variant}`}
            className="absolute inset-0 bg-white rounded-lg shadow-[0_2px_8px_rgba(37,99,235,0.08)]"
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          />
        )}
        <span className="relative z-10">EN</span>
      </button>

      <button
        onClick={() => setLanguage('hi')}
        className={`relative px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer ${
          language === 'hi'
            ? 'text-[#2563EB] shadow-sm'
            : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        {language === 'hi' && (
          <motion.div
            layoutId={`active-lang-bg-${variant}`}
            className="absolute inset-0 bg-white rounded-lg shadow-[0_2px_8px_rgba(37,99,235,0.08)]"
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          />
        )}
        <span className="relative z-10">हिन्दी</span>
      </button>
    </div>
  );
}
