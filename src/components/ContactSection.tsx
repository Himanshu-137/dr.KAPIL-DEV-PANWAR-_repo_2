/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Plus, Minus, MessageSquareText, HelpCircle, CheckCircle, Navigation } from 'lucide-react';
import { db } from '../data/mockDatabase';

export default function ContactSection() {
  const profile = db.getProfile();
  
  // Accordion active index
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const [formSuccess, setFormSuccess] = useState(false);

  const faqs = [
    {
      q: 'What should I expect during an Upper GI Endoscopy?',
      a: 'An upper endoscopy is a very brief outpatient diagnostic procedure taking 10-15 minutes. It is performed under comfortable light sedation. A thin, flexible tube called an endoscope is guided through the throat to inspect the food pipe, stomach, and early small intestine. Most patients sleep comfortably and feel absolutely no pain or memory of the procedure.'
    },
    {
      q: 'Is a Colonoscopy painful and how do I prepare for it?',
      a: 'The colonoscopy is entirely painless as it is conducted under highly controlled intravenous sedation. Preparation starts the day before, consisting of a prescribed clear liquid diet and specialized bowel cleansing solutions. This cleans the intestinal lining, allowing Dr. Panwar to achieve maximum visualization for detecting polyps or tissue changes.'
    },
    {
      q: 'What is a non-invasive liver FibroScan?',
      a: 'A FibroScan is a specialized, completely painless ultrasound-based examination. It is the gold standard for non-invasively measuring liver stiffness and fat accumulation (fatty liver). Unlike historical biopsies, a FibroScan takes only 5 minutes in our consultation clinic, requires no needles, and provides immediate, highly accurate reports.'
    },
    {
      q: 'Does Dr. Kapil Dev Panwar accept health insurance?',
      a: 'Yes! GastroCare SuperSpecialty Clinic works in coordination with all leading Private Health Insurance companies, corporate TPAs, and central/state government healthcare panels (Ayushman Bharat, CGHS, and state medical plans) for cash-free diagnostics, endoscopy, and surgical admissions.'
    },
    {
      q: 'How quickly can I secure a consultation callback?',
      a: 'Our digital triage desk responds within 2 hours of booking during regular clinical hours. If you specify your symptoms as urgent or emergency-related, a priority specialist callback is coordinated within 30 minutes.'
    }
  ];

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Log contact notification in database
    db.addNotification(
      'New Query Received',
      `Contact message from ${contactForm.name} regarding digestive consultation.`,
      'contact'
    );

    setFormSuccess(true);
    setContactForm({ name: '', phone: '', email: '', message: '' });

    setTimeout(() => {
      setFormSuccess(false);
    }, 3000);
  };

  const handleOpenMap = () => {
    // Open Google Map directions directly to the requested exact clinic location
    window.open('https://www.google.com/maps/place/Dr+Kapil+Dev+Panwar+-+DM+Gastroenterology/@29.4725971,77.6994039,190m/data=!3m1!1e3!4m22!1m15!4m14!1m6!1m2!1s0x390c1b005c9c3f23:0xb7495a91738acdf7!2sDr+Kapil+Dev+Panwar+-+DM+Gastroenterology,+812%2F2,+Town+Hall+Rd,+Arya+Puri,+SD+Area,+Muzaffarnagar,+Uttar+Pradesh+251002!2m2!1d77.7005906!2d29.4725816!1m6!1m2!1s0x390c1b005c9c3f23:0xb7495a91738acdf7!2sDr+Kapil+Dev+Panwar+-+DM+Gastroenterology,+812%2F2,+Town+Hall+Rd,+Arya+Puri,+SD+Area,+Muzaffarnagar,+Uttar+Pradesh+251002!2m2!1d77.7005906!2d29.4725816!3m5!1s0x390c1b005c9c3f23:0xb7495a91738acdf7!8m2!3d29.4725972!4d77.7005948!16s%2Fg%2F11vyhcw55w?entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D', '_blank');
  };

  return (
    <section id="contact" className="py-24 premium-bg-gradient-soft relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* FAQ Accordion Section */}
        <div id="faq" className="max-w-4xl mx-auto mb-24 space-y-12">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Patient FAQs</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-premium-navy tracking-tight">
              Common Gastroenterology & Clinical Questions
            </h2>
            <p className="font-sans text-gray-500 text-sm leading-relaxed">
              Find immediate answers regarding pre-procedure guidelines, sedation protocols, and insurance coverages.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-[24px] border border-[rgba(59,130,246,0.08)] shadow-[0_12px_40px_rgba(40,70,120,0.06)] hover:shadow-[0_20px_48px_rgba(30,60,120,0.12)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between font-display font-bold text-sm sm:text-base text-premium-navy hover:text-soft-blue transition-colors duration-200 focus:outline-none cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className="p-1 hover:bg-gray-50 rounded-lg text-gray-400">
                    {activeFaq === idx ? <Minus className="w-4 h-4 text-soft-blue" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {activeFaq === idx && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-1 border-t border-gray-50">
                        <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Contact info grid & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mt-12 pt-12 border-t border-gray-100">
          
          {/* Details Column */}
          <div className="lg:col-span-4 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">Reach our office</span>
              <h3 className="font-display font-bold text-2xl text-premium-navy tracking-tight leading-tight">
                GastroCare SuperSpecialty Clinic
              </h3>
              <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed">
                Connect directly with our outpatient triage or nursing reception desks for immediate consultations or procedural preps.
              </p>
            </div>

            <div className="space-y-4">
              {/* Address */}
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-blue-50 text-soft-blue rounded-xl flex-shrink-0">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Practice Location</span>
                  <p className="font-sans text-xs font-semibold text-gray-700 leading-tight mt-1">{profile.contact.address}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-blue-50 text-soft-blue rounded-xl flex-shrink-0">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Clinic Desk Phone</span>
                  <a href={`tel:${profile.contact.phone}`} className="font-sans text-xs font-bold text-premium-navy leading-tight mt-1 block hover:underline">
                    {profile.contact.phone}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-blue-50 text-soft-blue rounded-xl flex-shrink-0">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Office Email Address</span>
                  <a href={`mailto:${profile.contact.email}`} className="font-sans text-xs font-bold text-premium-navy leading-tight mt-1 block hover:underline">
                    {profile.contact.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Quick directions CTA */}
            <button
              onClick={handleOpenMap}
              className="group w-full py-3.5 bg-white border border-[#2563EB]/30 hover:border-[#2563EB] text-[#2563EB] rounded-xl text-xs font-semibold flex items-center justify-center space-x-2 transition-all duration-300 cursor-pointer hover:bg-[#2563EB]/5 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Navigation className="w-3.5 h-3.5 text-blue-500 fill-blue-50 transition-transform duration-300 group-hover:rotate-12" />
              <span>Get Clinic Directions</span>
            </button>
          </div>

          {/* Interactive Map showcase */}
          <div className="lg:col-span-4 rounded-[24px] overflow-hidden border border-[rgba(59,130,246,0.08)] shadow-[0_12px_40px_rgba(40,70,120,0.06)] bg-gray-50 min-h-[300px] relative">
            <iframe
              title="Dr. Kapil Dev Panwar Clinic Map"
              src={profile.contact.mapIframeUrl}
              className="absolute inset-0 w-full h-full border-none filter contrast-105 saturate-95"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Email / Message Intake Form */}
          <div className="lg:col-span-4 bg-white p-6 sm:p-7 rounded-[24px] border border-[rgba(59,130,246,0.08)] shadow-[0_12px_40px_rgba(40,70,120,0.06)] flex flex-col justify-between hover:shadow-[0_20px_48px_rgba(30,60,120,0.1)] transition-all duration-300">
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="space-y-1">
                <h4 className="font-display font-bold text-base text-premium-navy flex items-center space-x-2">
                  <MessageSquareText className="w-4 h-4 text-soft-blue" />
                  <span>Clinical Inquiry Desk</span>
                </h4>
                <p className="font-sans text-[11px] text-gray-400">
                  Have a generic clinical query? Leave your credentials and we will get back shortly.
                </p>
              </div>

              {formSuccess ? (
                <div className="p-8 text-center space-y-3 flex flex-col items-center justify-center h-48 animate-fade-in">
                  <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 animate-pulse" />
                  </div>
                  <h5 className="font-display font-bold text-sm text-premium-navy">Message Delivered</h5>
                  <p className="font-sans text-[11px] text-gray-400 max-w-[200px]">
                    Your request has been filed. Our clinical office will respond via email.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-xs sm:text-sm transition-all focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-xs sm:text-sm transition-all focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-xs sm:text-sm transition-all focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <textarea
                      rows={3}
                      placeholder="Your message / query details..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-xs sm:text-sm transition-all focus:outline-none resize-none"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="group w-full py-3.5 bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6] text-white font-sans text-xs font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(37,99,235,0.35)] transition-all duration-300 flex items-center justify-center space-x-1 cursor-pointer"
                    style={{
                      boxShadow: '0 8px 20px rgba(37, 99, 235, 0.2)'
                    }}
                  >
                    <span>Transmit Message</span>
                  </button>
                </div>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
