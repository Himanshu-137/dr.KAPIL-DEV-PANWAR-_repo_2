/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image, X, ZoomIn, Info, ShieldCheck } from 'lucide-react';
import { db } from '../data/mockDatabase';
import { GalleryItem } from '../types';
import { ScrollReveal, ScrollRevealItem } from './PremiumEffects';
import { useLanguage } from '../context/LanguageContext';

export default function GallerySection() {
  const { language } = useLanguage();
  const [gallery, setGallery] = useState<GalleryItem[]>(db.getGallery());
  const [activeCategory, setActiveCategory] = useState<'all' | 'clinic' | 'equipment' | 'certificates' | 'events'>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categoriesEn = [
    { id: 'all', label: 'All Media' },
    { id: 'clinic', label: 'Clinic Infrastructure' },
    { id: 'equipment', label: 'Advanced Endoscopy Equipment' },
    { id: 'certificates', label: 'Accreditations & Honors' }
  ];

  const categoriesHi = [
    { id: 'all', label: 'सभी चित्र' },
    { id: 'clinic', label: 'क्लिनिक इंफ्रास्ट्रक्चर' },
    { id: 'equipment', label: 'उन्नत एंडोस्कोपी मशीनें' },
    { id: 'certificates', label: 'प्रमाणपत्र और सम्मान' }
  ];

  const categories = language === 'en' ? categoriesEn : categoriesHi;

  const translateGalleryItem = (item: GalleryItem) => {
    if (language === 'en') return item;
    const hiMap: Record<string, { title: string; description: string }> = {
      'g1': {
        title: 'अत्याधुनिक एडवांस्ड एंडोस्कोपी सुइट',
        description: 'सुरक्षित जाँच प्रक्रियाओं के लिए अल्ट्रा-हाई-डेफिनिशन वीडियो एंडोस्कोप और उन्नत मेडिकल मॉनिटरिंग सिस्टम से सुसज्जित।'
      },
      'g2': {
        title: 'परामर्श कक्ष और डायग्नोस्टिक्स लाउंज',
        description: 'जांच और परामर्श के दौरान पूर्ण गोपनीयता और आराम के लिए डिजाइन किया गया एक शांत और स्वच्छ स्थान।'
      },
      'g3': {
        title: 'डॉ. कपिल देव पंवार गैस्ट्रोएंटरोलॉजी में उत्कृष्टता पुरस्कार प्राप्त करते हुए',
        description: 'पेट और लिवर रोगों के उपचार के क्षेत्र में उत्कृष्ट योगदान के लिए चिकित्सा मंचों पर सम्मानित।'
      }
    };
    const translated = hiMap[item.id];
    if (translated) {
      return {
        ...item,
        title: translated.title,
        description: translated.description
      };
    }
    return item;
  };

  const filteredItems = activeCategory === 'all'
    ? gallery
    : gallery.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 premium-bg-gradient-light relative border-b border-gray-100/80">
      <div className="absolute top-1/4 left-0 w-[300px] h-[300px] bg-blue-50/30 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-blue-50 text-soft-blue text-xs font-semibold rounded-full uppercase tracking-wider animate-pulse-slow">
            <Image className="w-3.5 h-3.5 text-soft-blue" />
            <span>{language === 'en' ? 'Digital Tour' : 'क्लिनिक का अवलोकन'}</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-premium-navy tracking-tight">
            {language === 'en' ? 'Premium Clinic Tour & Advanced Tech Labs' : 'विश्वस्तरीय क्लिनिक व डायग्नोस्टिक लैब का डिजिटल टूर'}
          </h2>
          <p className="font-sans text-gray-500 text-sm leading-relaxed">
            {language === 'en'
              ? "Take an interactive digital tour of Dr. Panwar's state-of-the-art super-specialty diagnostics labs and premium, sterile inpatient suites."
              : 'डॉ. कपिल देव पंवार के अत्याधुनिक सुपर-स्पेशलिटी डायग्नोस्टिक्स लैब और पूर्णतः स्वच्छ, रोगाणुरहित ओपीडी व आईपीडी सुइट्स का डिजिटल टूर लें।'}
          </p>
        </ScrollReveal>

        {/* Tab Filters */}
        <ScrollReveal className="flex flex-wrap items-center justify-center gap-2.5 mb-14 bg-gray-50/60 p-2 rounded-2xl max-w-2xl mx-auto border border-gray-100/80 backdrop-blur-xs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-semibold transition-all duration-500 relative cursor-pointer ${
                activeCategory === cat.id
                  ? 'text-white'
                  : 'text-gray-500 hover:text-premium-navy hover:bg-white/95 border border-transparent hover:border-gray-100/60'
              }`}
            >
              {activeCategory === cat.id && (
                <motion.div 
                  layoutId="activeGalleryCategoryIndicator"
                  className="absolute inset-0 bg-premium-navy rounded-xl shadow-md shadow-premium-navy/15"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          ))}
        </ScrollReveal>

        {/* Media Grid */}
        <motion.div layout className="min-h-[300px]">
          {filteredItems.length > 0 ? (
            <ScrollReveal 
              staggerChildren={0.06}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredItems.map(translateGalleryItem).map((item) => (
                  <ScrollRevealItem
                    key={item.id}
                    className="h-full"
                  >
                    <div
                      onClick={() => setLightboxItem(item)}
                      className="group relative bg-white rounded-[24px] border border-[rgba(59,130,246,0.08)] overflow-hidden shadow-[0_12px_40px_rgba(40,70,120,0.06)] hover:shadow-[0_20px_48px_rgba(40,70,120,0.12)] hover:-translate-y-2 transition-all duration-300 cursor-pointer"
                    >
                      {/* Image holder */}
                      <div className="relative h-60 w-full overflow-hidden bg-gray-50">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition-all duration-500"
                          referrerPolicy="no-referrer"
                        />
                        {/* Hover visual */}
                        <div className="absolute inset-0 bg-premium-navy/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                          <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl border border-white/20 text-white scale-90 group-hover:scale-100 transition-all duration-300 shadow-md">
                            <ZoomIn className="w-5 h-5" />
                          </div>
                        </div>
                      </div>

                      {/* Meta block */}
                      <div className="p-5 space-y-1">
                        <span className="text-[9px] uppercase font-bold text-soft-blue tracking-wider block">
                          {item.category === 'clinic' 
                            ? (language === 'en' ? 'Clinic Space' : 'क्लिनिक स्थल') 
                            : item.category === 'equipment' 
                              ? (language === 'en' ? 'Equipment Lab' : 'उपकरण लैब') 
                              : item.category === 'certificates' 
                                ? (language === 'en' ? 'Credentials' : 'प्रमाणपत्र') 
                                : (language === 'en' ? 'Event' : 'आयोजन')}
                        </span>
                        <h4 className="font-display font-bold text-sm text-premium-navy leading-snug line-clamp-1 group-hover:text-soft-blue transition-colors">
                          {item.title}
                        </h4>
                        {item.description && (
                          <p className="font-sans text-[11px] text-gray-400 line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </ScrollRevealItem>
                ))}
              </AnimatePresence>
            </ScrollReveal>
          ) : (
            <div className="text-center py-16">
              <p className="font-sans text-xs text-gray-400">
                {language === 'en' ? 'No photos cataloged under this category yet.' : 'इस श्रेणी के अंतर्गत अभी कोई चित्र उपलब्ध नहीं हैं।'}
              </p>
            </div>
          )}
        </motion.div>

        {/* Safety standards callout */}
        <div className="mt-16 p-4 bg-white rounded-2xl border border-gray-100 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xl mx-auto shadow-sm">
          <ShieldCheck className="w-5 h-5 text-emerald-500" />
          <span className="font-sans text-xs text-gray-500 font-semibold text-center sm:text-left">
            {language === 'en'
              ? 'Safety Standards: Every diagnostics suite undergoes medical sterile audits daily.'
              : 'सुरक्षा मानक: प्रत्येक जाँच कक्ष का प्रतिदिन चिकित्सकीय सैनिटाइजेशन और कीटाणुशोधन ऑडिट होता है।'}
          </span>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxItem && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-6 right-6 p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-sm cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className="bg-white rounded-[22px] overflow-hidden max-w-3xl w-full border border-white/10 shadow-2xl relative"
              >
                <div className="relative h-[400px] sm:h-[480px] w-full bg-black">
                  <img
                    src={lightboxItem.image}
                    alt={translateGalleryItem(lightboxItem).title}
                    className="h-full w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Specs */}
                <div className="p-6 bg-white border-t border-gray-100 flex items-start space-x-3">
                  <div className="p-2 bg-blue-50 text-soft-blue rounded-xl flex-shrink-0 mt-0.5">
                    <Info className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-soft-blue uppercase tracking-widest block">
                      {lightboxItem.category === 'clinic' 
                        ? (language === 'en' ? 'Clinic Space' : 'क्लिनिक स्थल') 
                        : lightboxItem.category === 'equipment' 
                          ? (language === 'en' ? 'Equipment Lab' : 'उपकरण लैब') 
                          : lightboxItem.category === 'certificates' 
                            ? (language === 'en' ? 'Credentials' : 'प्रमाणपत्र') 
                            : (language === 'en' ? 'Event' : 'आयोजन')}
                    </span>
                    <h3 className="font-display font-bold text-base sm:text-lg text-premium-navy leading-snug mt-0.5">
                      {translateGalleryItem(lightboxItem).title}
                    </h3>
                    {lightboxItem.description && (
                      <p className="font-sans text-xs text-gray-500 leading-relaxed mt-1.5">
                        {translateGalleryItem(lightboxItem).description}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
