/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '../data/mockDatabase';
import drPanwarPortrait from '../assets/Screenshot 2026-06-24 200618.png';
import { Appointment, BlogPost, GalleryItem, Testimonial, DoctorProfile, ClinicNotification, SeoSettings } from '../types';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import {
  LayoutDashboard, Calendar, FileText, Star, Image as ImageIcon, User, Globe, Bell,
  Check, X, Trash2, Edit2, Plus, ArrowUpRight, Search, SlidersHorizontal, Settings
} from 'lucide-react';

interface DashboardProps {
  onExit: () => void;
}

type TabType = 'analytics' | 'appointments' | 'blogs' | 'testimonials' | 'gallery' | 'profile' | 'seo';

export default function Dashboard({ onExit }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>('analytics');
  
  // Data State managed locally (syncs with db/localStorage)
  const [appointments, setAppointments] = useState<Appointment[]>(db.getAppointments());
  const [blogs, setBlogs] = useState<BlogPost[]>(db.getBlogs());
  const [testimonials, setTestimonials] = useState<Testimonial[]>(db.getTestimonials());
  const [gallery, setGallery] = useState<GalleryItem[]>(db.getGallery());
  const [profile, setProfile] = useState<DoctorProfile>(db.getProfile());
  const [seo, setSeo] = useState<SeoSettings>(db.getSeo());
  const [notifications, setNotifications] = useState<ClinicNotification[]>(db.getNotifications());

  // Search/Filters State
  const [apptSearch, setApptSearch] = useState('');
  const [apptFilter, setApptFilter] = useState<'all' | 'pending' | 'confirmed' | 'completed'>('all');
  const [blogSearch, setBlogSearch] = useState('');

  // Blog Editor State
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [blogForm, setBlogForm] = useState<Omit<BlogPost, 'id' | 'views'>>({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: 'General',
    image: '',
    readTime: '5 min read',
    publishedAt: new Date().toISOString().split('T')[0],
    author: {
      name: 'Dr. K. D. Panwar',
      role: 'Chief Gastroenterologist',
      avatar: drPanwarPortrait
    }
  });

  // Gallery Form State
  const [showGalleryForm, setShowGalleryForm] = useState(false);
  const [galleryForm, setGalleryForm] = useState<Omit<GalleryItem, 'id'>>({
    title: '',
    category: 'clinic',
    image: '',
    description: ''
  });

  // Analytics calculated dynamically from DB
  const analytics = db.getAnalytics();

  // Handle Appointments Confirms
  const handleApptAction = (id: string, action: Appointment['status']) => {
    db.updateAppointmentStatus(id, action);
    setAppointments(db.getAppointments());
    setNotifications(db.getNotifications());
  };

  const handleApptDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this appointment?')) {
      db.deleteAppointment(id);
      setAppointments(db.getAppointments());
    }
  };

  // Handle Testimonial approval
  const handleApproveTestimonial = (id: string) => {
    db.approveTestimonial(id);
    setTestimonials(db.getTestimonials());
  };

  const handleDeleteTestimonial = (id: string) => {
    if (confirm('Are you sure you want to delete this patient testimonial?')) {
      db.deleteTestimonial(id);
      setTestimonials(db.getTestimonials());
    }
  };

  // Manage profile updates
  const handleProfileSave = (e: FormEvent) => {
    e.preventDefault();
    db.saveProfile(profile);
    alert('Doctor clinical profile updated successfully!');
  };

  // Manage SEO updates
  const handleSeoSave = (e: FormEvent) => {
    e.preventDefault();
    db.saveSeo(seo);
    alert('SEO meta search tags updated successfully!');
  };

  // Blog CRUD actions
  const handleBlogSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (editingBlog) {
      db.updateBlog({ ...editingBlog, ...blogForm });
    } else {
      db.saveBlog(blogForm);
    }
    setBlogs(db.getBlogs());
    setShowBlogForm(false);
    setEditingBlog(null);
    setBlogForm({
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      category: 'General',
      image: '',
      readTime: '5 min read',
      publishedAt: new Date().toISOString().split('T')[0],
      author: {
        name: 'Dr. K. D. Panwar',
        role: 'Chief Gastroenterologist',
        avatar: drPanwarPortrait
      }
    });
  };

  const handleBlogEditTrigger = (blog: BlogPost) => {
    setEditingBlog(blog);
    setBlogForm({
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt,
      content: blog.content,
      category: blog.category,
      image: blog.image,
      readTime: blog.readTime,
      publishedAt: blog.publishedAt,
      author: blog.author
    });
    setShowBlogForm(true);
  };

  const handleBlogDelete = (id: string) => {
    if (confirm('Delete this blog post? This action is permanent.')) {
      db.deleteBlog(id);
      setBlogs(db.getBlogs());
    }
  };

  // Gallery CRUD actions
  const handleGallerySubmit = (e: FormEvent) => {
    e.preventDefault();
    db.saveGalleryItem(galleryForm);
    setGallery(db.getGallery());
    setShowGalleryForm(false);
    setGalleryForm({
      title: '',
      category: 'clinic',
      image: '',
      description: ''
    });
  };

  const handleGalleryDelete = (id: string) => {
    if (confirm('Remove this photo from the clinic gallery?')) {
      db.deleteGalleryItem(id);
      setGallery(db.getGallery());
    }
  };

  // Notifications manager
  const handleMarkNotifRead = (id: string) => {
    db.markNotificationAsRead(id);
    setNotifications(db.getNotifications());
  };

  const handleClearNotif = () => {
    db.clearNotifications();
    setNotifications([]);
  };

  // Filtering lists
  const filteredAppts = appointments.filter((a) => {
    const matchesSearch = a.patientName.toLowerCase().includes(apptSearch.toLowerCase()) ||
                          a.phone.includes(apptSearch) ||
                          a.condition.toLowerCase().includes(apptSearch.toLowerCase());
    const matchesFilter = apptFilter === 'all' || a.status === apptFilter;
    return matchesSearch && matchesFilter;
  });

  const filteredBlogs = blogs.filter((b) =>
    b.title.toLowerCase().includes(blogSearch.toLowerCase()) ||
    b.category.toLowerCase().includes(blogSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-24 pb-16 bg-[#F8F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Summary */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-200 pb-6 mb-8 gap-4">
          <div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-premium-navy flex items-center gap-2">
              <span>GastroCare Clinician Deck</span>
              <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold font-sans animate-pulse">
                Practice Live
              </span>
            </h1>
            <p className="font-sans text-xs sm:text-sm text-gray-500 mt-1">
              Complete practice CRM, patient scheduling, health articles blog CMS, and clinic performance analytics.
            </p>
          </div>

          <button
            onClick={onExit}
            className="flex items-center justify-center space-x-1.5 px-5 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-xl transition-all shadow-sm self-start md:self-auto"
          >
            <Globe className="w-4 h-4 text-soft-blue" />
            <span>Return to Public Website</span>
          </button>
        </div>

        {/* Dashboard Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel Menu */}
          <div className="lg:col-span-3 bg-white p-5 rounded-3xl border border-gray-150/80 shadow-3xs space-y-5">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">Administration Modules</span>
            <div className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 scrollbar-none">
              
              <button
                onClick={() => setActiveTab('analytics')}
                className={`w-full flex items-center space-x-2.5 px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all shrink-0 ${
                  activeTab === 'analytics'
                    ? 'bg-premium-navy text-white shadow-sm'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-premium-navy'
                }`}
              >
                <LayoutDashboard className="w-4.5 h-4.5 shrink-0" />
                <span>Practice Insights</span>
              </button>

              <button
                onClick={() => setActiveTab('appointments')}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all shrink-0 ${
                  activeTab === 'appointments'
                    ? 'bg-premium-navy text-white shadow-sm'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-premium-navy'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Calendar className="w-4.5 h-4.5 shrink-0" />
                  <span>Appointments CRM</span>
                </div>
                {appointments.filter(a => a.status === 'pending').length > 0 && (
                  <span className="text-[10px] bg-amber-400 text-premium-navy font-bold px-1.5 py-0.5 rounded-md leading-none">
                    {appointments.filter(a => a.status === 'pending').length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('blogs')}
                className={`w-full flex items-center space-x-2.5 px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all shrink-0 ${
                  activeTab === 'blogs'
                    ? 'bg-premium-navy text-white shadow-sm'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-premium-navy'
                }`}
              >
                <FileText className="w-4.5 h-4.5 shrink-0" />
                <span>Health Blog CMS</span>
              </button>

              <button
                onClick={() => setActiveTab('testimonials')}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all shrink-0 ${
                  activeTab === 'testimonials'
                    ? 'bg-premium-navy text-white shadow-sm'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-premium-navy'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Star className="w-4.5 h-4.5 shrink-0" />
                  <span>Testimonials CMS</span>
                </div>
                {testimonials.filter(t => !t.approved).length > 0 && (
                  <span className="text-[10px] bg-blue-500 text-white font-bold px-1.5 py-0.5 rounded-md leading-none">
                    {testimonials.filter(t => !t.approved).length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('gallery')}
                className={`w-full flex items-center space-x-2.5 px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all shrink-0 ${
                  activeTab === 'gallery'
                    ? 'bg-premium-navy text-white shadow-sm'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-premium-navy'
                }`}
              >
                <ImageIcon className="w-4.5 h-4.5 shrink-0" />
                <span>Clinic Gallery CMS</span>
              </button>

              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center space-x-2.5 px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all shrink-0 ${
                  activeTab === 'profile'
                    ? 'bg-premium-navy text-white shadow-sm'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-premium-navy'
                }`}
              >
                <User className="w-4.5 h-4.5 shrink-0" />
                <span>Doctor Profile CMS</span>
              </button>

              <button
                onClick={() => setActiveTab('seo')}
                className={`w-full flex items-center space-x-2.5 px-4 py-3 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all shrink-0 ${
                  activeTab === 'seo'
                    ? 'bg-premium-navy text-white shadow-sm'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-premium-navy'
                }`}
              >
                <Settings className="w-4.5 h-4.5 shrink-0" />
                <span>SEO Tags CMS</span>
              </button>

            </div>
          </div>

          {/* Right Panel Main Panel View */}
          <div className="lg:col-span-9 bg-white p-6 sm:p-8 rounded-3xl border border-gray-150/80 shadow-3xl min-h-[550px]">
            
            {/* TAB 1: PRACTICE ANALYTICS & CLINICAL INSIGHTS */}
            {activeTab === 'analytics' && (
              <div className="space-y-8 animate-fade-in">
                <div className="space-y-1">
                  <h2 className="font-display font-bold text-xl text-premium-navy">Clinical Operations & Insights</h2>
                  <p className="font-sans text-xs text-gray-500">Real-time stats calculating appointments growth, educational article viewership, and patient channels.</p>
                </div>

                {/* Scorecards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Intakes Total</span>
                    <span className="text-2xl font-display font-bold text-premium-navy block mt-1">{analytics.totalAppointments}</span>
                    <span className="text-[10px] text-gray-500 block">Scheduled Patients</span>
                  </div>
                  <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                    <span className="text-[10px] text-amber-700 font-bold uppercase tracking-wider block">Action Needed</span>
                    <span className="text-2xl font-display font-bold text-amber-800 block mt-1">{analytics.pendingAppointments}</span>
                    <span className="text-[10px] text-amber-600 block">Pending triage approvals</span>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                    <span className="text-[10px] text-blue-700 font-bold uppercase tracking-wider block">Completed Cures</span>
                    <span className="text-2xl font-display font-bold text-blue-800 block mt-1">{analytics.completedAppointments}</span>
                    <span className="text-[10px] text-blue-600 block">Outcomes documented</span>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <span className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider block">Portal Reach</span>
                    <span className="text-2xl font-display font-bold text-emerald-800 block mt-1">{analytics.totalViews}</span>
                    <span className="text-[10px] text-emerald-600 block">Unique digital queries</span>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  {/* Chart 1 */}
                  <div className="md:col-span-8 p-5 bg-white border border-gray-100 rounded-2xl shadow-3xs space-y-4">
                    <h3 className="font-display font-semibold text-sm text-premium-navy">Patient Growth & Triage Query Inflow</h3>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={analytics.monthlyTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorAppts" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3A86C8" stopOpacity={0.2}/>
                              <stop offset="95%" stopColor="#3A86C8" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorQueries" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#0B132B" stopOpacity={0.15}/>
                              <stop offset="95%" stopColor="#0B132B" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="month" tickLine={false} style={{ fontSize: '10px', fill: '#94a3b8' }} />
                          <YAxis tickLine={false} style={{ fontSize: '10px', fill: '#94a3b8' }} />
                          <Tooltip />
                          <Area type="monotone" dataKey="appointments" stroke="#3A86C8" strokeWidth={2} fillOpacity={1} fill="url(#colorAppts)" name="Appointments" />
                          <Area type="monotone" dataKey="patientQueries" stroke="#0B132B" strokeWidth={1.5} fillOpacity={1} fill="url(#colorQueries)" name="Total Queries" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Chart 2 */}
                  <div className="md:col-span-4 p-5 bg-white border border-gray-100 rounded-2xl shadow-3xs space-y-4 flex flex-col justify-between">
                    <h3 className="font-display font-semibold text-sm text-premium-navy">Patient Referral Channels</h3>
                    <div className="h-44 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={analytics.acquisitionChannels}
                            cx="50%"
                            cy="50%"
                            innerRadius={45}
                            outerRadius={60}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {analytics.acquisitionChannels.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="space-y-1.5">
                      {analytics.acquisitionChannels.map((channel, idx) => (
                        <div key={idx} className="flex items-center justify-between text-[10px]">
                          <div className="flex items-center space-x-1.5 text-gray-500">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: channel.color }}></span>
                            <span>{channel.name}</span>
                          </div>
                          <span className="font-bold text-premium-navy">{channel.value}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Notifications Alert Feed */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <h3 className="font-display font-semibold text-sm text-premium-navy flex items-center space-x-1.5">
                      <Bell className="w-4 h-4 text-amber-500" />
                      <span>Clinical Real-time Alerts</span>
                    </h3>
                    {notifications.length > 0 && (
                      <button onClick={handleClearNotif} className="text-[10px] text-red-500 font-semibold hover:underline">
                        Clear Alert logs
                      </button>
                    )}
                  </div>

                  {notifications.length > 0 ? (
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-2">
                      {notifications.map((notif) => (
                        <div
                          key={notif.id}
                          className={`p-3 rounded-xl border flex items-start justify-between text-xs transition-all ${
                            notif.read ? 'bg-white border-gray-100 opacity-60' : 'bg-blue-50/50 border-blue-100/60'
                          }`}
                        >
                          <div className="space-y-0.5">
                            <span className="font-bold text-premium-navy block">{notif.title}</span>
                            <span className="text-gray-500 block">{notif.message}</span>
                            <span className="text-[9px] text-gray-400 font-mono mt-0.5 block">
                              {new Date(notif.createdAt).toLocaleTimeString()}
                            </span>
                          </div>
                          {!notif.read && (
                            <button
                              onClick={() => handleMarkNotifRead(notif.id)}
                              className="p-1 hover:bg-blue-100 text-blue-700 rounded-md"
                              title="Mark as Read"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="font-sans text-[11px] text-gray-400">All quiet. No new clinical notifications logs.</p>
                  )}
                </div>

              </div>
            )}

            {/* TAB 2: APPOINTMENTS QUEUE CRM */}
            {activeTab === 'appointments' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-4 gap-4">
                  <div className="space-y-1">
                    <h2 className="font-display font-bold text-xl text-premium-navy">Appointments & Clinical Triage</h2>
                    <p className="font-sans text-xs text-gray-500">Manage triage approvals, slot availability, and patient histories.</p>
                  </div>

                  {/* Filters block */}
                  <div className="flex flex-wrap gap-2 items-center">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search patient, phone..."
                        value={apptSearch}
                        onChange={(e) => setApptSearch(e.target.value)}
                        className="pl-8.5 pr-3 py-2 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-xs outline-none w-44"
                      />
                    </div>

                    <select
                      value={apptFilter}
                      onChange={(e) => setApptFilter(e.target.value as any)}
                      className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold outline-none cursor-pointer"
                    >
                      <option value="all">All Statuses</option>
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>

                {/* Table representation */}
                {filteredAppts.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-gray-150 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                          <th className="py-3 px-3">Patient Details</th>
                          <th className="py-3 px-3">Slot Details</th>
                          <th className="py-3 px-3">Gastro Reason</th>
                          <th className="py-3 px-3">Urgency</th>
                          <th className="py-3 px-3">Status</th>
                          <th className="py-3 px-3 text-right">Triage Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAppts.map((appt) => (
                          <tr key={appt.id} className="border-b border-gray-100/60 text-xs hover:bg-[#FAFBFD]/50 transition-colors">
                            
                            {/* Patient info */}
                            <td className="py-4 px-3 space-y-0.5">
                              <span className="font-bold text-premium-navy block">{appt.patientName}</span>
                              <span className="text-gray-400 block font-mono">{appt.phone}</span>
                              <span className="text-[10px] text-gray-400 block">{appt.email}</span>
                            </td>

                            {/* Slot */}
                            <td className="py-4 px-3">
                              <span className="font-semibold text-gray-700 block">{appt.date}</span>
                              <span className="text-[10px] text-gray-400 block font-medium">{appt.timeSlot}</span>
                            </td>

                            {/* Gastro condition */}
                            <td className="py-4 px-3 space-y-0.5">
                              <span className="font-semibold text-gray-700 block">{appt.condition}</span>
                              {appt.message && (
                                <span className="text-[10px] text-gray-400 line-clamp-1 block italic" title={appt.message}>
                                  "{appt.message}"
                                </span>
                              )}
                            </td>

                            {/* Urgency */}
                            <td className="py-4 px-3">
                              <span className={`font-bold uppercase text-[9px] px-2 py-0.5 rounded ${
                                appt.urgency === 'routine'
                                  ? 'bg-emerald-50 text-emerald-800'
                                  : appt.urgency === 'urgent'
                                  ? 'bg-amber-50 text-amber-800'
                                  : 'bg-red-50 text-red-800'
                              }`}>
                                {appt.urgency}
                              </span>
                            </td>

                            {/* Status */}
                            <td className="py-4 px-3">
                              <span className={`font-semibold capitalize text-[10px] ${
                                appt.status === 'confirmed'
                                  ? 'text-emerald-600'
                                  : appt.status === 'pending'
                                  ? 'text-amber-500 animate-pulse'
                                  : appt.status === 'completed'
                                  ? 'text-blue-500'
                                  : 'text-gray-400'
                              }`}>
                                {appt.status}
                              </span>
                            </td>

                            {/* Actions */}
                            <td className="py-4 px-3 text-right space-x-1.5 shrink-0 whitespace-nowrap">
                              {appt.status === 'pending' && (
                                <>
                                  <button
                                    onClick={() => handleApptAction(appt.id, 'confirmed')}
                                    className="p-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg"
                                    title="Confirm Booking"
                                  >
                                    <Check className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => handleApptAction(appt.id, 'cancelled')}
                                    className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg"
                                    title="Cancel"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                </>
                              )}

                              {appt.status === 'confirmed' && (
                                <button
                                  onClick={() => handleApptAction(appt.id, 'completed')}
                                  className="px-2 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-[10px] rounded-lg"
                                >
                                  Complete Session
                                </button>
                              )}

                              <button
                                onClick={() => handleApptDelete(appt.id)}
                                className="p-1.5 hover:bg-gray-100 text-gray-400 hover:text-red-500 rounded-lg"
                                title="Delete Record"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>

                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="font-sans text-xs text-gray-400 text-center py-12">No patient appointments match your search parameter.</p>
                )}
              </div>
            )}

            {/* TAB 3: HEALTH BLOG CMS */}
            {activeTab === 'blogs' && (
              <div className="space-y-6 animate-fade-in">
                
                {/* Form Editor Overlay inside component block */}
                {showBlogForm ? (
                  <form onSubmit={handleBlogSubmit} className="space-y-6 border border-gray-100 p-6 rounded-2xl bg-gray-50/50">
                    <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                      <h3 className="font-display font-bold text-lg text-premium-navy">
                        {editingBlog ? 'Modify Health Article' : 'Compose New Article'}
                      </h3>
                      <button
                        type="button"
                        onClick={() => {
                          setShowBlogForm(false);
                          setEditingBlog(null);
                        }}
                        className="p-1.5 hover:bg-gray-200 rounded-lg"
                      >
                        <X className="w-5 h-5 text-gray-500" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Title */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Article Title</label>
                        <input
                          type="text"
                          value={blogForm.title}
                          onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-') })}
                          className="w-full px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-xs outline-none focus:border-soft-blue"
                          required
                        />
                      </div>
                      
                      {/* Slug */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">URL Slug</label>
                        <input
                          type="text"
                          value={blogForm.slug}
                          onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-xs outline-none focus:border-soft-blue"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Category */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Category</label>
                        <select
                          value={blogForm.category}
                          onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value as any })}
                          className="w-full px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-xs outline-none cursor-pointer"
                        >
                          <option value="Liver Health">Liver Health</option>
                          <option value="Endoscopy">Endoscopy</option>
                          <option value="Acidity & GERD">Acidity & GERD</option>
                          <option value="IBD & IBS">IBD & IBS</option>
                          <option value="Nutrition">Nutrition</option>
                          <option value="General">General</option>
                        </select>
                      </div>

                      {/* Image */}
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Featured Image Unsplash CDN URL</label>
                        <input
                          type="text"
                          placeholder="https://images.unsplash.com/..."
                          value={blogForm.image}
                          onChange={(e) => setBlogForm({ ...blogForm, image: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-xs outline-none focus:border-soft-blue"
                          required
                        />
                      </div>
                    </div>

                    {/* Excerpt */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Short Summary (Excerpt)</label>
                      <input
                        type="text"
                        placeholder="1-2 sentences capturing article scope..."
                        value={blogForm.excerpt}
                        onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-xs outline-none focus:border-soft-blue"
                        required
                      />
                    </div>

                    {/* Content Markdown */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Detailed Content (Supports simple Markdown like ### for Headings)</label>
                      <textarea
                        rows={8}
                        value={blogForm.content}
                        onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-xs outline-none focus:border-soft-blue resize-none"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-3 bg-premium-navy text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center justify-center space-x-1"
                    >
                      <span>{editingBlog ? 'Save Updates' : 'Publish Article'}</span>
                    </button>
                  </form>
                ) : (
                  /* Index View */
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-4 gap-4">
                      <div className="space-y-1">
                        <h2 className="font-display font-bold text-xl text-premium-navy">Practice Health Blog CMS</h2>
                        <p className="font-sans text-xs text-gray-500">Draft and manage educational articles distributed to Muzaffarnagar patients.</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                          <input
                            type="text"
                            placeholder="Search articles..."
                            value={blogSearch}
                            onChange={(e) => setBlogSearch(e.target.value)}
                            className="pl-8.5 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none w-44"
                          />
                        </div>
                        <button
                          onClick={() => setShowBlogForm(true)}
                          className="flex items-center space-x-1 px-4 py-2 bg-premium-navy text-white text-xs font-semibold rounded-xl hover:shadow-md transition-all"
                        >
                          <Plus className="w-3.5 h-3.5 text-luxury-gold" />
                          <span>Compose</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      {filteredBlogs.map((b) => (
                        <div key={b.id} className="p-4 bg-gray-50/50 hover:bg-white rounded-2xl border border-gray-100 flex items-center justify-between gap-4 transition-all">
                          <div className="flex items-center space-x-3.5">
                            <img src={b.image} alt={b.title} className="w-12 h-12 rounded-xl object-cover" referrerPolicy="no-referrer" />
                            <div>
                              <span className="text-[9px] uppercase font-bold text-soft-blue tracking-wider block">{b.category}</span>
                              <h4 className="font-display font-bold text-xs sm:text-sm text-premium-navy leading-snug line-clamp-1">{b.title}</h4>
                              <p className="font-sans text-[10px] text-gray-400 leading-none mt-1">Published {b.publishedAt} • {b.views} Views</p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-1">
                            <button
                              onClick={() => handleBlogEditTrigger(b)}
                              className="p-2 hover:bg-blue-50 text-soft-blue hover:text-blue-800 rounded-lg transition-colors"
                              title="Edit"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleBlogDelete(b.id)}
                              className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* TAB 4: TESTIMONIALS CMS */}
            {activeTab === 'testimonials' && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-1 border-b border-gray-100 pb-4">
                  <h2 className="font-display font-bold text-xl text-premium-navy">Patient Reviews & Testimony CMS</h2>
                  <p className="font-sans text-xs text-gray-500">Moderate reviews and patient outcomes submitted online before publication.</p>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {testimonials.map((test) => (
                    <div
                      key={test.id}
                      className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                        test.approved ? 'bg-[#FAFBFD]/50 border-gray-100' : 'bg-blue-50/20 border-blue-100 shadow-3xs'
                      }`}
                    >
                      <div className="space-y-3 max-w-xl">
                        <div className="flex items-center space-x-2">
                          <span className="font-display font-bold text-xs sm:text-sm text-premium-navy leading-none">{test.patientName}</span>
                          <span className="text-[10px] text-gray-400 bg-white border border-gray-100 px-2 py-0.5 rounded-full font-medium">
                            {test.conditionTreated}
                          </span>
                          {!test.approved && (
                            <span className="text-[9px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                              Pending Review
                            </span>
                          )}
                        </div>
                        <p className="font-sans text-xs text-gray-500 leading-relaxed italic">
                          "{test.text}"
                        </p>
                        <div className="flex text-amber-400">
                          {[...Array(test.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 self-end sm:self-auto">
                        {!test.approved && (
                          <button
                            onClick={() => handleApproveTestimonial(test.id)}
                            className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold rounded-lg shadow-xs transition-colors flex items-center space-x-1"
                          >
                            <Check className="w-3 h-3" />
                            <span>Approve Review</span>
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteTestimonial(test.id)}
                          className="p-2 bg-white hover:bg-red-50 border border-gray-200 hover:border-red-100 hover:text-red-600 text-gray-400 rounded-lg transition-all"
                          title="Delete Testimony"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: CLINIC GALLERY CMS */}
            {activeTab === 'gallery' && (
              <div className="space-y-6 animate-fade-in">
                
                {/* Form editor block */}
                {showGalleryForm ? (
                  <form onSubmit={handleGallerySubmit} className="space-y-4 border border-gray-100 p-5 rounded-2xl bg-gray-50/50">
                    <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                      <h3 className="font-display font-bold text-sm text-premium-navy">Upload New Gallery Photo</h3>
                      <button type="button" onClick={() => setShowGalleryForm(false)} className="p-1 hover:bg-gray-200 rounded-lg">
                        <X className="w-4.5 h-4.5 text-gray-500" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Image Title</label>
                        <input
                          type="text"
                          value={galleryForm.title}
                          onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs outline-none focus:border-soft-blue"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Category</label>
                        <select
                          value={galleryForm.category}
                          onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value as any })}
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs outline-none cursor-pointer"
                        >
                          <option value="clinic">Clinic Infrastructure</option>
                          <option value="equipment">Diagnostic Lab Systems</option>
                          <option value="certificates">Accreditations & Honors</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">CDN Image URL</label>
                      <input
                        type="text"
                        placeholder="https://images.unsplash.com/..."
                        value={galleryForm.image}
                        onChange={(e) => setGalleryForm({ ...galleryForm, image: e.target.value })}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs outline-none focus:border-soft-blue"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Short Description (Optional)</label>
                      <input
                        type="text"
                        value={galleryForm.description}
                        onChange={(e) => setGalleryForm({ ...galleryForm, description: e.target.value })}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs outline-none focus:border-soft-blue"
                      />
                    </div>

                    <button type="submit" className="px-5 py-2.5 bg-premium-navy text-white text-xs font-semibold rounded-xl">
                      Save Photo Upload
                    </button>
                  </form>
                ) : (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-4 gap-4">
                      <div className="space-y-1">
                        <h2 className="font-display font-bold text-xl text-premium-navy">Practice Gallery CMS</h2>
                        <p className="font-sans text-xs text-gray-500">Add or manage diagnostic suite photographs shown on the tour grid.</p>
                      </div>

                      <button
                        onClick={() => setShowGalleryForm(true)}
                        className="flex items-center space-x-1 px-4 py-2 bg-premium-navy text-white text-xs font-semibold rounded-xl hover:shadow-md transition-all self-start"
                      >
                        <Plus className="w-3.5 h-3.5 text-luxury-gold" />
                        <span>Upload Photo</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {gallery.map((g) => (
                        <div key={g.id} className="relative rounded-2xl overflow-hidden border border-gray-100 group">
                          <img src={g.image} alt={g.title} className="h-32 w-full object-cover" referrerPolicy="no-referrer" />
                          <div className="p-3 bg-white space-y-1">
                            <span className="text-[8px] uppercase font-bold text-soft-blue block">{g.category}</span>
                            <h5 className="font-display font-bold text-xs text-premium-navy line-clamp-1">{g.title}</h5>
                          </div>
                          <button
                            onClick={() => handleGalleryDelete(g.id)}
                            className="absolute top-2 right-2 p-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm"
                            title="Remove Photo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* TAB 6: CLINICIAN PROFILE EDIT */}
            {activeTab === 'profile' && (
              <form onSubmit={handleProfileSave} className="space-y-6 animate-fade-in">
                <div className="space-y-1 border-b border-gray-100 pb-4">
                  <h2 className="font-display font-bold text-xl text-premium-navy">Doctor Profile CMS</h2>
                  <p className="font-sans text-xs text-gray-500">Modify credentials, bio paragraphs, and active clinical hours instantly.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Doctor Name</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-xs outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Clinical Title</label>
                    <input
                      type="text"
                      value={profile.title}
                      onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-xs outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Credentials (DM, MD, fellowship etc.)</label>
                  <textarea
                    rows={3}
                    value={profile.qualifications.join('\n')}
                    onChange={(e) => setProfile({ ...profile, qualifications: e.target.value.split('\n') })}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-xs outline-none resize-none"
                    placeholder="One credential per line..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Clinical Bio Narrative</label>
                  <textarea
                    rows={4}
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-xs outline-none resize-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Weekdays Timings</label>
                    <input
                      type="text"
                      value={profile.timings.weekdays}
                      onChange={(e) => setProfile({ ...profile, timings: { ...profile.timings, weekdays: e.target.value } })}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Saturdays Timings</label>
                    <input
                      type="text"
                      value={profile.timings.saturday}
                      onChange={(e) => setProfile({ ...profile, timings: { ...profile.timings, saturday: e.target.value } })}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Sundays Timings</label>
                    <input
                      type="text"
                      value={profile.timings.sunday}
                      onChange={(e) => setProfile({ ...profile, timings: { ...profile.timings, sunday: e.target.value } })}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none"
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="px-6 py-3 bg-premium-navy text-white text-xs font-bold rounded-xl shadow-md transition-all">
                  Save Clinical Profile
                </button>
              </form>
            )}

            {/* TAB 7: SEO TAGS MANAGEMENT */}
            {activeTab === 'seo' && (
              <form onSubmit={handleSeoSave} className="space-y-6 animate-fade-in">
                <div className="space-y-1 border-b border-gray-100 pb-4">
                  <h2 className="font-display font-bold text-xl text-premium-navy">Practice Search Engine Optimization (SEO)</h2>
                  <p className="font-sans text-xs text-gray-500">Fine-tune Google indexing metadata, og tags, and priority keywords.</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Meta Title Tag (shown in browser tabs)</label>
                  <input
                    type="text"
                    value={seo.metaTitle}
                    onChange={(e) => setSeo({ ...seo, metaTitle: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-xs outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Meta Description Tag (shown in search summaries)</label>
                  <textarea
                    rows={3}
                    value={seo.metaDescription}
                    onChange={(e) => setSeo({ ...seo, metaDescription: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-xs outline-none resize-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Search Keywords (comma separated)</label>
                  <input
                    type="text"
                    value={seo.keywords}
                    onChange={(e) => setSeo({ ...seo, keywords: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-xs outline-none"
                    required
                  />
                </div>

                <button type="submit" className="px-6 py-3 bg-premium-navy text-white text-xs font-bold rounded-xl shadow-md transition-all">
                  Save Meta Settings
                </button>
              </form>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}
