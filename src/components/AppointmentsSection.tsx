/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, AlertTriangle, ShieldCheck, HeartPulse, UserCheck, RefreshCw } from 'lucide-react';
import { db } from '../data/mockDatabase';
import confetti from 'canvas-confetti';
import { useLanguage } from '../context/LanguageContext';

interface AppointmentsSectionProps {
  initialCondition?: string;
}

export default function AppointmentsSection({ initialCondition = '' }: AppointmentsSectionProps) {
  const profile = db.getProfile();
  const { language } = useLanguage();
  
  const [formData, setFormData] = useState({
    patientName: '',
    email: '',
    phone: '',
    date: '',
    timeSlot: '',
    condition: initialCondition || (language === 'en' ? 'General Consultation' : 'सामान्य परामर्श (पेट दर्द/एसिडिटी)'),
    message: '',
    urgency: 'routine' as 'routine' | 'urgent' | 'emergency',
  });

  const [bookingStatus, setBookingStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [successInfo, setSuccessInfo] = useState<any>(null);

  const timeSlots = [
    '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '01:00 PM',
    '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM'
  ];

  const gastroConditions = language === 'en' ? [
    'General Consultation',
    'Endoscopy Diagnostic',
    'Colonoscopy Diagnostic',
    'Acidity & GERD / Reflux',
    'Liver Diseases / Fatty Liver',
    'IBD / Ulcerative Colitis',
    'IBS & Bloating Management',
    'Chronic Constipation',
    'Stomach / Peptic Ulcers'
  ] : [
    'सामान्य परामर्श (पेट दर्द/एसिडिटी)',
    'एंडोस्कोपी जाँच (Endoscopy)',
    'कोलोनोस्कोपी जाँच (Colonoscopy)',
    'एसिडिटी और सीने में जलन (GERD)',
    'लिवर रोग / फैटी लिवर',
    'कोलाइटिस / आंतों की सूजन (IBD)',
    'गैस और पेट फूलना (IBS)',
    'कब्ज की समस्या',
    'पेट के छाले / अल्सर'
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setBookingStatus('submitting');

    // Simulate luxury API response lag
    setTimeout(() => {
      const booked = db.saveAppointment({
        patientName: formData.patientName,
        email: formData.email,
        phone: formData.phone,
        date: formData.date,
        timeSlot: formData.timeSlot,
        condition: formData.condition,
        message: formData.message,
        urgency: formData.urgency,
        status: 'pending'
      });

      setBookingStatus('success');
      setSuccessInfo(booked);

      // Spark premium confetti celebration
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#0B132B', '#3A86C8', '#D4AF37', '#10B981']
      });

      // Reset form fields
      setFormData({
        patientName: '',
        email: '',
        phone: '',
        date: '',
        timeSlot: '',
        condition: language === 'en' ? 'General Consultation' : 'सामान्य परामर्श (पेट दर्द/एसिडिटी)',
        message: '',
        urgency: 'routine',
      });
    }, 1200);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="appointment" className="py-24 bg-gradient-to-b from-[#F8F9FB] to-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/20 via-transparent to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Reassurance content */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{language === 'en' ? 'Priority Clinical Care' : 'प्राथमिकता चिकित्सकीय देखभाल'}</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-premium-navy tracking-tight">
                {language === 'en' ? 'Secure Your Advanced Diagnosis' : 'अपनी अत्याधुनिक जाँच सुनिश्चित करें'}
              </h2>
              <p className="font-sans text-gray-500 text-sm sm:text-base leading-relaxed">
                {language === 'en' 
                  ? `Schedule a priority, fully confidential clinic visit with ${profile.name}. All bookings undergo swift digital triage by our medical secretary.`
                  : `${profile.name} के साथ एक प्राथमिकता और पूरी तरह से गोपनीय परामर्श समय तय करें। हमारे क्लिनिक सचिव द्वारा तुरंत पुष्टि की जाएगी।`}
              </p>
            </div>

            <div className="space-y-4">
              {/* Point 1 */}
              <div className="p-5 bg-white rounded-[24px] border border-[rgba(59,130,246,0.08)] shadow-[0_12px_40px_rgba(40,70,120,0.06)] flex items-start space-x-4 hover:shadow-[0_20px_48px_rgba(30,60,120,0.1)] transition-all duration-300">
                <div className="p-2.5 bg-blue-50 rounded-xl text-soft-blue flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm text-premium-navy">
                    {language === 'en' ? 'Swift 2-Hour Confirmation' : '2 घंटे में त्वरित पुष्टि'}
                  </h4>
                  <p className="font-sans text-xs text-gray-500 mt-1">
                    {language === 'en'
                      ? 'Our clinic secretary confirms your selected slot via SMS or phone callback within 2 hours of booking.'
                      : 'हमारी क्लिनिक सचिव बुकिंग के 2 घंटे के भीतर एसएमएस या फोन कॉल द्वारा समय की पुष्टि करती हैं।'}
                  </p>
                </div>
              </div>

              {/* Point 2 */}
              <div className="p-5 bg-white rounded-[24px] border border-[rgba(59,130,246,0.08)] shadow-[0_12px_40px_rgba(40,70,120,0.06)] flex items-start space-x-4 hover:shadow-[0_20px_48px_rgba(30,60,120,0.1)] transition-all duration-300">
                <div className="p-2.5 bg-amber-50 rounded-xl text-luxury-gold flex-shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm text-premium-navy">
                    {language === 'en' ? 'Urgency Triage Options' : 'तत्काल परामर्श विकल्प'}
                  </h4>
                  <p className="font-sans text-xs text-gray-500 mt-1">
                    {language === 'en'
                      ? 'Flag chronic ulcers or suspected acute liver flare-ups as Urgent for immediate prioritized scheduling.'
                      : 'गंभीर पेट दर्द या लिवर की तीव्र समस्या होने पर तत्काल अपॉइंटमेंट पाने के लिए "अति आवश्यक" चुनें।'}
                  </p>
                </div>
              </div>

              {/* Point 3 */}
              <div className="p-5 bg-white rounded-[24px] border border-[rgba(59,130,246,0.08)] shadow-[0_12px_40px_rgba(40,70,120,0.06)] flex items-start space-x-4 hover:shadow-[0_20px_48px_rgba(30,60,120,0.1)] transition-all duration-300">
                <div className="p-2.5 bg-rose-50 rounded-xl text-rose-500 flex-shrink-0">
                  <HeartPulse className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm text-premium-navy">
                    {language === 'en' ? 'Sterile Clinical Safety' : 'सुरक्षित एवं स्वच्छ लैब'}
                  </h4>
                  <p className="font-sans text-xs text-gray-500 mt-1">
                    {language === 'en'
                      ? 'Every scope and procedure room conforms strictly to WHO guidelines, featuring standard disinfection cycles.'
                      : 'प्रत्येक एंडोस्कोप और जाँच कमरा सख्त स्वास्थ्य नियमों के अनुरूप पूर्णतया सेनिटाइज किया जाता है।'}
                  </p>
                </div>
              </div>
            </div>

            {/* Helpline */}
            <div className="p-4 bg-premium-navy rounded-2xl text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-luxury-gold tracking-widest block leading-none mb-1">
                  {language === 'en' ? 'Emergency Consultation Hotline' : 'आपातकालीन परामर्श हेल्पलाइन'}
                </span>
                <span className="text-sm font-bold font-display">{profile.contact.phone}</span>
              </div>
              <button
                onClick={() => window.location.href = `tel:${profile.contact.phone}`}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-semibold border border-white/10 transition-all"
              >
                {language === 'en' ? 'Call Secretary' : 'सचिव से बात करें'}
              </button>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Form Widget */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-[36px] p-6 sm:p-8 border border-[rgba(59,130,246,0.08)] shadow-[0_25px_70px_rgba(20,40,90,0.08)] flex flex-col justify-between h-full min-h-[550px]">
              {bookingStatus === 'idle' || bookingStatus === 'submitting' ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-display font-bold text-xl text-premium-navy">
                      {language === 'en' ? 'Consultation Scheduler' : 'परामर्श अपॉइंटमेंट फॉर्म'}
                    </h3>
                    <p className="font-sans text-xs text-gray-500 mt-1">
                      {language === 'en'
                        ? 'Fill out the clinical intake form below to book a consultation.'
                        : 'अपॉइंटमेंट बुक करने के लिए कृपया नीचे दिया गया फॉर्म भरें।'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Patient Name */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
                        {language === 'en' ? "Patient's Full Name" : 'मरीज का पूरा नाम'}
                      </label>
                      <input
                        type="text"
                        placeholder={language === 'en' ? 'Enter full name' : 'पूरा नाम लिखें'}
                        value={formData.patientName}
                        onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-sm transition-all focus:outline-none"
                        required
                        disabled={bookingStatus === 'submitting'}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
                        {language === 'en' ? 'Email Address' : 'ईमेल पता'}
                      </label>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-sm transition-all focus:outline-none"
                        required
                        disabled={bookingStatus === 'submitting'}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
                        {language === 'en' ? 'Phone Number' : 'मोबाइल नंबर'}
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-sm transition-all focus:outline-none"
                        required
                        disabled={bookingStatus === 'submitting'}
                      />
                    </div>

                    {/* Gastro condition */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
                        {language === 'en' ? 'Digestive Condition / Reason' : 'बीमारी / परामर्श का कारण'}
                      </label>
                      <select
                        value={formData.condition}
                        onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-sm transition-all focus:outline-none cursor-pointer"
                        disabled={bookingStatus === 'submitting'}
                      >
                        {gastroConditions.map((cond, idx) => (
                          <option key={idx} value={cond}>{cond}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Date */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
                        {language === 'en' ? 'Consultation Date' : 'परामर्श की तारीख'}
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          min={today}
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-sm transition-all focus:outline-none cursor-pointer"
                          required
                          disabled={bookingStatus === 'submitting'}
                        />
                      </div>
                    </div>

                    {/* Time Slot */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
                        {language === 'en' ? 'Preferred Time Slot' : 'पसंदीदा समय स्लॉट'}
                      </label>
                      <select
                        value={formData.timeSlot}
                        onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-sm transition-all focus:outline-none cursor-pointer"
                        required
                        disabled={bookingStatus === 'submitting'}
                      >
                        <option value="">{language === 'en' ? 'Select a time slot' : 'समय का चयन करें'}</option>
                        {timeSlots.map((slot, idx) => (
                          <option key={idx} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Urgency */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">
                      {language === 'en' ? 'Clinical Urgency' : 'उपचार की तात्कालिकता'}
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {(['routine', 'urgent', 'emergency'] as const).map((level) => (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setFormData({ ...formData, urgency: level })}
                          className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all uppercase tracking-wider ${
                            formData.urgency === level
                              ? level === 'routine'
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                                : level === 'urgent'
                                ? 'bg-amber-50 border-amber-300 text-amber-800 animate-pulse'
                                : 'bg-red-50 border-red-300 text-red-800 font-bold'
                              : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
                          }`}
                        >
                          {level === 'routine' 
                            ? (language === 'en' ? 'routine' : 'सामान्य')
                            : level === 'urgent'
                            ? (language === 'en' ? 'urgent' : 'आवश्यक')
                            : (language === 'en' ? 'emergency' : 'आपातकालीन')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Additional notes */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
                      {language === 'en' ? 'Symptoms / Clinical Notes (Optional)' : 'लक्षण / कोई अन्य जानकारी (वैकल्पिक)'}
                    </label>
                    <textarea
                      rows={3}
                      placeholder={language === 'en' 
                        ? "Please briefly list any symptoms (e.g. chronic heartburn, stomach pain, jaundice signs, fatty liver diagnosis, or previous diagnostics)."
                        : "कृपया अपने लक्षणों का संक्षेप में विवरण दें (जैसे पेट दर्द, छाती में जलन, पीलिया, फैटी लिवर आदि)..."}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-sm transition-all focus:outline-none resize-none"
                      disabled={bookingStatus === 'submitting'}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={bookingStatus === 'submitting'}
                    className="group w-full py-4 bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6] text-white font-sans font-semibold text-sm rounded-[16px] transition-all duration-300 cursor-pointer hover:shadow-[0_0_25px_rgba(37,99,235,0.4)] flex items-center justify-center space-x-2"
                    style={{
                      boxShadow: '0 12px 30px rgba(37, 99, 235, 0.25)'
                    }}
                  >
                    {bookingStatus === 'submitting' ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>{language === 'en' ? 'Triage Intake Processing...' : 'प्रक्रिया जारी है...'}</span>
                      </>
                    ) : (
                      <span>{language === 'en' ? 'Schedule Priority Intake' : 'प्राथमिकता समय बुक करें'}</span>
                    )}
                  </button>
                </form>
              ) : (
                /* Success Feedback Block */
                <div className="text-center py-8 space-y-6 flex flex-col justify-center items-center h-full">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center shadow-inner animate-bounce">
                    <UserCheck className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-2xl text-premium-navy">
                      {language === 'en' ? 'Intake Scheduled Successfully' : 'अपॉइंटमेंट सफलतापूर्वक तय हुआ!'}
                    </h3>
                    <p className="font-sans text-xs text-gray-500 max-w-sm mx-auto">
                      {language === 'en' 
                        ? <>Thank you, <strong className="text-premium-navy">{successInfo?.patientName}</strong>. Your clinical file has been logged in Dr. Panwar's queue under ID <code className="bg-gray-100 px-1.5 py-0.5 rounded text-red-500 font-bold">{successInfo?.id}</code>.</>
                        : <>धन्यवाद, <strong className="text-premium-navy">{successInfo?.patientName}</strong>। आपका चिकित्सकीय विवरण दर्ज कर लिया गया है। बुकिंग आईडी: <code className="bg-gray-100 px-1.5 py-0.5 rounded text-red-500 font-bold">{successInfo?.id}</code>.</>}
                    </p>
                  </div>

                  <div className="p-4 bg-[#FAFBFD] border border-gray-100 rounded-2xl w-full max-w-sm text-left space-y-2">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>{language === 'en' ? 'Condition Filed:' : 'चुनी गई समस्या:'}</span>
                      <strong className="text-premium-navy">{successInfo?.condition}</strong>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 border-t border-gray-100 pt-2">
                      <span>{language === 'en' ? 'Scheduled Date:' : 'अपॉइंटमेंट तिथि:'}</span>
                      <strong className="text-premium-navy">{successInfo?.date}</strong>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 border-t border-gray-100 pt-2">
                      <span>{language === 'en' ? 'Time Window:' : 'समय स्लॉट:'}</span>
                      <strong className="text-premium-navy">{successInfo?.timeSlot}</strong>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 border-t border-gray-100 pt-2">
                      <span>{language === 'en' ? 'Urgency Tier:' : 'श्रेणी:'}</span>
                      <span className={`font-bold uppercase text-[9px] px-2 py-0.5 rounded ${
                        successInfo?.urgency === 'routine'
                          ? 'bg-emerald-50 text-emerald-800'
                          : successInfo?.urgency === 'urgent'
                          ? 'bg-amber-50 text-amber-800'
                          : 'bg-red-50 text-red-800'
                      }`}>{successInfo?.urgency === 'routine' 
                        ? (language === 'en' ? 'routine' : 'सामान्य')
                        : successInfo?.urgency === 'urgent'
                        ? (language === 'en' ? 'urgent' : 'आवश्यक')
                        : (language === 'en' ? 'emergency' : 'आपातकालीन')}</span>
                    </div>
                  </div>

                  <p className="font-sans text-[11px] text-gray-400">
                    {language === 'en'
                      ? 'A clinical SMS confirmation has been dispatched. Our coordinator will contact you shortly.'
                      : 'अपॉइंटमेंट की पुष्टि का संदेश भेज दिया गया है। हमारी टीम जल्द ही आपसे संपर्क करेगी।'}
                  </p>

                  <button
                    onClick={() => setBookingStatus('idle')}
                    className="px-6 py-2.5 bg-gray-50 border border-gray-200 hover:bg-gray-100 text-gray-700 font-sans text-xs font-bold rounded-xl transition-all"
                  >
                    {language === 'en' ? 'Book Another Appointment' : 'दूसरा अपॉइंटमेंट बुक करें'}
                  </button>
                </div>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
