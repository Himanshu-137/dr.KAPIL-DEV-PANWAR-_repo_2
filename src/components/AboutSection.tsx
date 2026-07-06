/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { GraduationCap, Trophy, Clock, CheckCircle, MapPin, Heart } from 'lucide-react';
import { db } from '../data/mockDatabase';
import drPanwarPortrait from '../assets/Screenshot 2026-06-24 200618.png';
import { ScrollReveal, ScrollRevealItem } from './PremiumEffects';

export default function AboutSection() {
  const profile = db.getProfile();

  return (
    <section id="about" className="py-24 premium-bg-gradient-soft relative overflow-hidden border-b border-slate-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Editorial Bento Box of Credentials */}
          <ScrollReveal 
            yOffset={32}
            className="lg:col-span-5 space-y-6"
          >
            <div className="relative">
              {/* Highlight Backdrop */}
              <div className="absolute inset-0 bg-blue-100/50 rounded-[32px] transform rotate-1.5 pointer-events-none"></div>

              {/* Main Image */}
              <div className="relative bg-white p-4 rounded-[32px] border border-gray-100 shadow-md overflow-hidden">
                {/* Verified Specialist floating badge */}
                <div className="absolute top-8 right-8 px-3 py-1.5 bg-slate-900/90 backdrop-blur-md rounded-full text-white text-[10px] font-bold tracking-wider uppercase flex items-center space-x-1.5 border border-white/10 z-10 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Verified Practitioner</span>
                </div>

                <img
                  src={drPanwarPortrait}
                  alt="Dr. Kapil Dev Panwar Consulting"
                  className="rounded-2xl h-[480px] w-full object-cover object-[center_top] contrast-105 hover:scale-[1.01] transition-all duration-500 shadow-inner"
                  referrerPolicy="no-referrer"
                />

                {/* License verification footer bar */}
                <div className="absolute bottom-24 left-8 right-8 p-3 bg-white/95 backdrop-blur-md rounded-xl border border-blue-50/50 shadow-md flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                      <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-400 uppercase font-bold tracking-wider block">NMC Registered</span>
                      <span className="text-xs font-bold text-premium-navy block">Reg No. UP-48120</span>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md uppercase border border-emerald-100/50">
                    Active Status
                  </span>
                </div>

                <div className="mt-4 p-4 bg-premium-navy rounded-xl text-white flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-luxury-gold uppercase tracking-wider block">Clinical Tenure</span>
                    <span className="text-sm font-semibold block">15+ Years Active Specialist</span>
                  </div>
                  <div className="h-10 w-10 bg-white/10 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-luxury-gold-light" />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick credentials blocks */}
            <div className="grid grid-cols-2 gap-4">
              <div 
                className="p-6 bg-white/90 backdrop-blur-md rounded-[24px] border border-[rgba(59,130,246,0.08)] shadow-[0_12px_40px_rgba(40,70,120,0.06)] hover:shadow-[0_20px_48px_rgba(30,60,120,0.12)] hover:-translate-y-1.5 transition-all duration-300"
              >
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Diagnostics</span>
                <span className="text-sm font-bold text-premium-navy block mt-1">Japan Fellowship</span>
                <span className="text-[9px] text-gray-500 block leading-tight mt-1">Advanced Therapeutic Endoscopy</span>
              </div>
              <div 
                className="p-6 bg-white/90 backdrop-blur-md rounded-[24px] border border-[rgba(59,130,246,0.08)] shadow-[0_12px_40px_rgba(40,70,120,0.06)] hover:shadow-[0_20px_48px_rgba(30,60,120,0.12)] hover:-translate-y-1.5 transition-all duration-300"
              >
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Affiliation</span>
                <span className="text-sm font-bold text-premium-navy block mt-1">ISG Member</span>
                <span className="text-[9px] text-gray-500 block leading-tight mt-1">Indian Society of Gastroenterology</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Side: Narrative Editorial Content */}
          <ScrollReveal 
            yOffset={32}
            staggerChildren={0.08}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5" />
                <span>MEET DR. PANWAR</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-premium-navy tracking-tight leading-tight">
                Pioneering Safe Gastroenterology & Therapeutic Hepatology in Western UP
              </h2>
              <p className="font-sans text-gray-600 text-sm sm:text-base leading-relaxed">
                {profile.bio}
              </p>
            </div>

            {/* Academic Pedigree & Training list */}
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-base text-premium-navy flex items-center space-x-2 border-b border-gray-100 pb-2">
                <GraduationCap className="w-5 h-5 text-soft-blue" />
                <span>Academic Pedigree & Elite Training</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {profile.qualifications.map((qual, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-start space-x-2.5"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-500 mt-1 flex-shrink-0" />
                    <span className="font-sans text-xs text-gray-600 font-medium leading-tight">
                      {qual}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Major Career Achievements */}
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-base text-premium-navy flex items-center space-x-2 border-b border-gray-100 pb-2">
                <Trophy className="w-5 h-5 text-luxury-gold" />
                <span>Key Milestones & Contributions</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {profile.achievements.map((ach, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-start space-x-2.5"
                  >
                    <Heart className="w-4 h-4 text-rose-500 mt-1 flex-shrink-0" />
                    <span className="font-sans text-xs text-gray-600 font-medium leading-tight">
                      {ach}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Timings & Location spotlight card */}
            <div 
              className="p-7 bg-white rounded-[24px] border border-[rgba(59,130,246,0.08)] shadow-[0_12px_40px_rgba(40,70,120,0.06)] hover:shadow-[0_20px_48px_rgba(30,60,120,0.12)] hover:-translate-y-1.5 transition-all duration-300 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
            >
              <div className="sm:col-span-8 space-y-3">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">
                  Clinic Consultation Hours
                </span>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-gray-600">Monday - Friday</span>
                    <span className="font-bold text-premium-navy">{profile.timings.weekdays}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs border-t border-gray-100 pt-2">
                    <span className="font-semibold text-gray-600">Saturday Consultation</span>
                    <span className="font-bold text-premium-navy">{profile.timings.saturday}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs border-t border-gray-100 pt-2 text-red-600">
                    <span className="font-semibold">Sunday Emergency</span>
                    <span className="font-bold">{profile.timings.sunday}</span>
                  </div>
                </div>
              </div>

              <div className="sm:col-span-4 p-4 bg-white rounded-2xl border border-gray-100/50 flex flex-col justify-center items-center text-center space-y-1">
                <MapPin className="w-6 h-6 text-soft-blue" />
                <span className="text-[10px] text-gray-400 font-bold uppercase">Location</span>
                <span className="text-xs font-bold text-premium-navy leading-tight">Muzaffarnagar, UP</span>
              </div>
            </div>

          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
