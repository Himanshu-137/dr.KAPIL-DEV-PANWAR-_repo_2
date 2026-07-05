/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { HeartPulse, Mail, Phone, MapPin, Award, CheckCircle, ShieldAlert } from 'lucide-react';
import { db } from '../data/mockDatabase';

interface FooterProps {
  onNavigate: (page: 'home' | 'about' | 'treatments' | 'blog' | 'gallery' | 'contact') => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const profile = db.getProfile();
  const [modalContent, setModalContent] = useState<{ title: string; text: string } | null>(null);

  const handleOpenPrivacy = () => {
    setModalContent({
      title: "Patient Data Privacy",
      text: "Privacy Policy: Dr. Kapil Dev Panwar's Clinic is committed to securing absolute confidentiality of patient digital medical records in adherence to Indian Data Protection (DPDP) and clinical health-act regulations."
    });
  };

  const handleOpenTerms = () => {
    setModalContent({
      title: "Terms & Intake Policies",
      text: "Terms of Consultation: Appointment bookings are processed via digital triage. Re-scheduling or cancellations should be requested 12 hours in advance. Emergency queries should seek direct triage at standard district hospitals."
    });
  };

  return (
    <footer className="bg-premium-navy text-white relative pt-20 pb-10 overflow-hidden border-t border-white/5">
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[90px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-16">
        
        {/* Top block */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Col 1: Bio */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white border border-white/10">
                <HeartPulse className="w-4 h-4 text-luxury-gold" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight">
                Dr. Kapil Dev Panwar
              </span>
            </div>
            <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
              Super-specialist DM Gastroenterologist and Hepatologist providing international-grade therapeutic endoscopy, liver health reversals, and digestive comfort in Muzaffarnagar.
            </p>

            <div className="flex items-center space-x-2 text-xs text-gray-400">
              <Award className="w-4 h-4 text-luxury-gold" />
              <span className="font-semibold">Registered Practitioner • Registration ID: UP-48120</span>
            </div>
          </div>

          {/* Col 2: Clinic Timings */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-sm tracking-wider uppercase text-luxury-gold">
              Clinical Consulting Hours
            </h4>
            <div className="space-y-2.5 font-sans text-xs text-gray-400">
              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span>Weekdays (Mon - Fri):</span>
                <span className="font-semibold text-white">{profile.timings.weekdays}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span>Saturdays:</span>
                <span className="font-semibold text-white">{profile.timings.saturday}</span>
              </div>
              <div className="flex justify-between">
                <span>Sundays:</span>
                <span className="text-red-400 font-bold">{profile.timings.sunday}</span>
              </div>
            </div>
          </div>

          {/* Col 3: Quick Directs */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-sm tracking-wider uppercase text-luxury-gold">
              Emergency Care
            </h4>
            <p className="font-sans text-xs text-gray-400 leading-relaxed">
              If you are suffering from severe gastrointestinal bleeding, acute liver flare-ups, or unbearable abdominal pain, contact our nursing coordination line immediately.
            </p>
            <a
              href={`tel:${profile.contact.phone}`}
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-white hover:text-luxury-gold bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-lg border border-white/5 transition-colors"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-red-500" />
              <span>Priority Callback Line</span>
            </a>
          </div>

        </div>

        {/* Middle quick map overview */}
        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-gray-400">
          <div className="flex items-center space-x-2.5 text-center sm:text-left">
            <MapPin className="w-4 h-4 text-luxury-gold shrink-0" />
            <span>Practice Address: <strong>{profile.contact.address}</strong></span>
          </div>
          <button
            onClick={() => window.open(`tel:${profile.contact.phone}`)}
            className="text-white hover:text-luxury-gold hover:underline font-bold"
          >
            Triage Desk: {profile.contact.phone}
          </button>
        </div>

        {/* Bottom footer bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-400 gap-4">
          <p>© {new Date().getFullYear()} Dr. Kapil Dev Panwar, DM Gastroenterology. All Rights Reserved.</p>
          
          <div className="flex space-x-6">
            <button onClick={handleOpenPrivacy} className="hover:text-white transition-colors">
              Patient Data Privacy
            </button>
            <button onClick={handleOpenTerms} className="hover:text-white transition-colors">
              Terms & Intake Policies
            </button>
            <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer">
              Medical FAQs
            </button>
          </div>
        </div>

      </div>

      {modalContent && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white text-gray-800 rounded-[22px] w-full max-w-md p-6 sm:p-8 shadow-2xl relative border border-gray-150">
            <button
              onClick={() => setModalContent(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all cursor-pointer"
              aria-label="Close modal"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="space-y-3">
              <h3 className="font-display font-bold text-lg text-premium-navy">{modalContent.title}</h3>
              <p className="font-sans text-xs sm:text-sm text-gray-600 leading-relaxed">
                {modalContent.text}
              </p>
              <div className="pt-2 text-right">
                <button
                  onClick={() => setModalContent(null)}
                  className="px-5 py-2.5 bg-[#2563EB] text-white text-xs font-semibold rounded-xl hover:bg-blue-600 transition-all cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
