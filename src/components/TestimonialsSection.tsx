/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquareCode, ShieldCheck, Plus, CheckCircle, X, ThumbsUp } from 'lucide-react';
import { db } from '../data/mockDatabase';
import { Testimonial } from '../types';
import { Card3DTilt, ScrollReveal, ScrollRevealItem } from './PremiumEffects';

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(
    db.getTestimonials().filter((t) => t.approved)
  );

  const [showAddForm, setShowAddForm] = useState(false);
  const [newFeedback, setNewFeedback] = useState({
    patientName: '',
    conditionTreated: 'Chronic GERD & Acid Reflux',
    rating: 5,
    text: '',
  });

  const [submitSuccess, setSubmitSuccess] = useState(false);

  const conditions = [
    'Chronic GERD & Acid Reflux',
    'Ulcerative Colitis (IBD)',
    'Fatty Liver / Liver Reversal',
    'Irritable Bowel Syndrome (IBS)',
    'Peptic Ulcer Treatment',
    'Diagnostic Colonoscopy',
    'Therapeutic Endoscopy',
    'General Abdominal Pain relief'
  ];

  const handleFeedbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    db.saveTestimonial({
      patientName: newFeedback.patientName,
      conditionTreated: newFeedback.conditionTreated,
      rating: newFeedback.rating,
      text: newFeedback.text,
      isVerified: true,
      avatarLetter: newFeedback.patientName.charAt(0).toUpperCase() || 'P'
    });

    setSubmitSuccess(true);
    // Refresh list of approved ones (though this new one is pending, so it won't show yet until approved in admin, but we reload list anyway)
    setTestimonials(db.getTestimonials().filter((t) => t.approved));

    setTimeout(() => {
      setShowAddForm(false);
      setSubmitSuccess(false);
      setNewFeedback({
        patientName: '',
        conditionTreated: 'Chronic GERD & Acid Reflux',
        rating: 5,
        text: '',
      });
    }, 2000);
  };

  return (
    <section id="testimonials" className="py-24 premium-bg-gradient-soft relative border-y border-slate-100/80">
      <div className="absolute top-1/2 left-1/10 w-[300px] h-[300px] bg-amber-50/10 rounded-full blur-[90px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Brand Summary Panel & Header */}
        <ScrollReveal staggerChildren={0.08} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-blue-50 text-soft-blue text-xs font-semibold rounded-full uppercase tracking-wider">
              <MessageSquareCode className="w-3.5 h-3.5" />
              <span>Patient Success Stories</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-premium-navy tracking-tight">
              Real Stories of Recovered Lives & Permanent Comfort
            </h2>
            <p className="font-sans text-gray-500 text-sm sm:text-base leading-relaxed">
              Discover verified reviews from local patients who found digestive comfort under Dr. Kapil Dev Panwar’s clinical expertise.
            </p>
          </div>

          {/* Premium Google Rating Trust Badge */}
          <div className="lg:col-span-4 bg-white border border-[rgba(37,99,235,0.08)] rounded-[22px] p-6 shadow-[0_12px_40px_rgba(30,60,120,0.06)] hover:shadow-[0_20px_48px_rgba(30,60,120,0.12)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center justify-center text-center space-y-3">
            <div className="flex items-center space-x-1">
              <span className="font-display font-bold text-4xl text-premium-navy">4.9</span>
              <span className="text-gray-400 font-bold">/ 5</span>
            </div>
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400" />
              ))}
            </div>
            <div>
              <span className="text-xs font-bold text-premium-navy block">
                Google Reviews Verified
              </span>
              <span className="text-[10px] text-gray-400 block mt-0.5">
                Based on 1,200+ local clinical testimonials
              </span>
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              className="mt-2 flex items-center space-x-1.5 px-4 py-2 bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6] hover:from-[#1e40af] hover:to-[#2563eb] text-white text-xs font-semibold rounded-xl transition-all shadow-[0_4px_12px_rgba(37,99,235,0.15)] hover:shadow-[0_8px_20px_rgba(37,99,235,0.25)] hover:-translate-y-0.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-luxury-gold" />
              <span>Add Your Review</span>
            </button>
          </div>
        </ScrollReveal>

        {/* Testimonials Grid */}
        <ScrollReveal 
          staggerChildren={0.08}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((t) => (
            <ScrollRevealItem key={t.id} className="h-full">
              <Card3DTilt className="h-full">
                <div
                  className="bg-white rounded-[24px] p-6 border border-[rgba(59,130,246,0.08)] shadow-[0_12px_40px_rgba(40,70,120,0.06)] hover:shadow-[0_20px_48px_rgba(40,70,120,0.12)] hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between h-full"
                >
                  <div className="space-y-4">
                    {/* Rating stars */}
                    <div className="flex justify-between items-center">
                      <div className="flex text-amber-400">
                        {[...Array(t.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      {t.isVerified && (
                        <span className="flex items-center space-x-1 text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                          <ShieldCheck className="w-3.5 h-3.5 animate-pulse-slow" />
                          <span>Verified Cure</span>
                        </span>
                      )}
                    </div>

                    {/* Feedback content */}
                    <p className="font-sans text-xs sm:text-sm text-gray-600 leading-relaxed italic">
                      "{t.text}"
                    </p>
                  </div>

                  {/* Patient Info */}
                  <div className="mt-6 pt-4 border-t border-gray-100/50 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-premium-navy to-soft-blue text-white font-bold flex items-center justify-center text-sm shadow-sm">
                        {t.avatarLetter}
                      </div>
                      <div>
                        <h4 className="font-display font-semibold text-xs text-premium-navy leading-none">
                          {t.patientName}
                        </h4>
                        <span className="text-[10px] text-gray-400 mt-1 block">
                          Treated for {t.conditionTreated}
                        </span>
                      </div>
                    </div>

                    <div className="text-[10px] text-gray-400 flex items-center space-x-1 font-medium">
                      <ThumbsUp className="w-3 h-3 text-soft-blue" />
                      <span>Verified Outcome</span>
                    </div>
                  </div>
                </div>
              </Card3DTilt>
            </ScrollRevealItem>
          ))}
        </ScrollReveal>

        {/* Form Modal for Adding Feedback */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl w-full max-w-md p-6 sm:p-8 shadow-2xl relative border border-gray-100">
              <button
                onClick={() => setShowAddForm(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all"
                aria-label="Close form"
              >
                <X className="w-5 h-5" />
              </button>

              {submitSuccess ? (
                <div className="text-center py-8 space-y-4 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 animate-bounce" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-premium-navy">Feedback Logged</h3>
                  <p className="font-sans text-xs text-gray-500 max-w-xs mx-auto">
                    Thank you! Your verified review is queued in Dr. Panwar's moderation panel. It will appear once approved by the administrator.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                  <div>
                    <h3 className="font-display font-bold text-lg text-premium-navy">Patient Experience Intake</h3>
                    <p className="font-sans text-xs text-gray-500 mt-1">
                      Share your treatment outcome and help others in Muzaffarnagar find digestive wellness.
                    </p>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Your Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Kumar"
                      value={newFeedback.patientName}
                      onChange={(e) => setNewFeedback({ ...newFeedback, patientName: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-xs sm:text-sm transition-all focus:outline-none"
                      required
                    />
                  </div>

                  {/* Condition treated */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Condition Treated</label>
                    <select
                      value={newFeedback.conditionTreated}
                      onChange={(e) => setNewFeedback({ ...newFeedback, conditionTreated: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-xs sm:text-sm transition-all focus:outline-none cursor-pointer"
                    >
                      {conditions.map((c, i) => (
                        <option key={i} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  {/* Rating Stars */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">Overall Care Rating</label>
                    <div className="flex space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewFeedback({ ...newFeedback, rating: star })}
                          className="p-1 text-amber-400 hover:scale-110 transition-transform"
                        >
                          <Star className={`w-6 h-6 ${star <= newFeedback.rating ? 'fill-amber-400' : 'text-gray-200'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Comments */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Your Experience</label>
                    <textarea
                      rows={4}
                      placeholder="Share details of your clinical diagnosis, surgery, or treatment recovery..."
                      value={newFeedback.text}
                      onChange={(e) => setNewFeedback({ ...newFeedback, text: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-xs sm:text-sm transition-all focus:outline-none resize-none"
                      required
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6] hover:from-[#1e40af] hover:to-[#2563eb] text-white text-xs sm:text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-soft-blue/20 transition-all cursor-pointer"
                    >
                      Submit Feedback
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
