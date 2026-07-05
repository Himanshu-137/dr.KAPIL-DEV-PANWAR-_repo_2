/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Eye, Calendar, Clock, BookOpen, X, Share2, Sparkles } from 'lucide-react';
import { db } from '../data/mockDatabase';
import { BlogPost } from '../types';
import { Card3DTilt } from './PremiumEffects';

export default function BlogSection() {
  const [blogs, setBlogs] = useState<BlogPost[]>(db.getBlogs());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeBlog, setActiveBlog] = useState<BlogPost | null>(null);

  const handleBlogClick = (blog: BlogPost) => {
    db.incrementBlogViews(blog.id);
    // Refresh local state to synchronize views increment
    setBlogs(db.getBlogs());
    setActiveBlog(blog);
  };

  const categories = ['all', 'Liver Health', 'Endoscopy', 'Acidity & GERD', 'IBD & IBS', 'Nutrition', 'General'];

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          blog.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || blog.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleShare = (blog: BlogPost, e: MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: blog.title,
        text: blog.excerpt,
        url: window.location.href
      }).catch(console.error);
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${window.location.href}#blog-${blog.slug}`);
      alert('Article link copied to clipboard!');
    }
  };

  return (
    <section id="blog" className="py-24 premium-bg-gradient-soft relative overflow-hidden border-b border-gray-100/80">
      <div className="absolute top-1/3 right-0 w-[250px] h-[250px] bg-amber-50/10 rounded-full blur-[70px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 max-w-2xl text-center md:text-left"
          >
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Gastro Education</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-premium-navy tracking-tight">
              Dr. Panwar's Gastro & Hepatology Insights
            </h2>
            <p className="font-sans text-gray-500 text-sm leading-relaxed">
              Empowering Muzaffarnagar with expert guidance on liver health, acidity prevention, colon screening, and modern therapeutic wellness.
            </p>
          </motion.div>

          {/* Search bar */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative w-full md:w-80"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search health articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 focus:border-soft-blue focus:bg-white rounded-xl text-xs sm:text-sm transition-all focus:outline-none shadow-3xs"
            />
          </motion.div>
        </div>

        {/* Categories list */}
        <div className="flex flex-wrap items-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none bg-gray-50/50 p-1.5 rounded-2xl border border-gray-100/60 max-w-max">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4.5 py-2.5 rounded-xl text-xs font-semibold transition-all shrink-0 uppercase tracking-wider relative cursor-pointer ${
                selectedCategory === cat
                  ? 'text-white'
                  : 'text-gray-500 hover:text-premium-navy hover:bg-white border border-transparent hover:border-gray-100/60'
              }`}
            >
              {selectedCategory === cat && (
                <motion.div 
                  layoutId="activeBlogCategoryIndicator"
                  className="absolute inset-0 bg-soft-blue rounded-xl shadow-md shadow-soft-blue/15"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
              <span className="relative z-10">{cat === 'all' ? 'All Articles' : cat}</span>
            </button>
          ))}
        </div>

        {/* Blog grid */}
        <motion.div layout className="min-h-[400px]">
          {filteredBlogs.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredBlogs.map((blog) => (
                  <Card3DTilt key={blog.id} className="h-full">
                    <motion.article
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => handleBlogClick(blog)}
                      className="group bg-white rounded-[24px] border border-[rgba(59,130,246,0.08)] shadow-[0_12px_40px_rgba(40,70,120,0.06)] hover:shadow-[0_20px_48px_rgba(40,70,120,0.12)] hover:-translate-y-2 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between h-full"
                    >
                <div>
                  {/* Article Thumbnail */}
                  <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md rounded-lg text-[10px] font-bold uppercase tracking-wider text-premium-navy shadow-xs">
                      {blog.category}
                    </span>
                  </div>

                  {/* Body info */}
                  <div className="p-6 space-y-3.5">
                    <div className="flex items-center space-x-4 text-gray-400 text-[10px] font-semibold tracking-wider uppercase">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{blog.publishedAt}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{blog.readTime}</span>
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base sm:text-lg text-premium-navy leading-tight group-hover:text-soft-blue transition-colors">
                      {blog.title}
                    </h3>
                    <p className="font-sans text-xs text-gray-500 leading-relaxed line-clamp-3">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

                {/* Footer specs */}
                <div className="px-6 py-4 border-t border-gray-50 bg-[#FAFBFD]/50 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <img
                      src={blog.author.avatar}
                      alt={blog.author.name}
                      className="w-7 h-7 rounded-full object-cover object-[center_top]"
                      referrerPolicy="no-referrer"
                    />
                    <span className="text-[10px] font-bold text-gray-600">
                      {blog.author.name}
                    </span>
                  </div>

                  <div className="flex items-center space-x-3 text-gray-400">
                    <span className="flex items-center space-x-1 text-[10px] font-semibold">
                      <Eye className="w-3.5 h-3.5" />
                      <span>{blog.views}</span>
                    </span>
                    <button
                      onClick={(e) => handleShare(blog, e)}
                      className="p-1.5 hover:bg-gray-100 hover:text-premium-navy rounded-lg transition-colors"
                      aria-label="Share article"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                  </motion.article>
                </Card3DTilt>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="text-center py-16 space-y-3">
              <p className="font-sans text-sm text-gray-400">No medical articles match your current search query.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="text-xs text-soft-blue font-semibold hover:underline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </motion.div>

        {/* Read Article Modal */}
        {activeBlog && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-[32px] w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl relative border border-gray-100">
              
              {/* Close Button */}
              <button
                onClick={() => setActiveBlog(null)}
                className="absolute top-5 right-5 z-20 p-2.5 bg-black/40 hover:bg-black/60 text-white rounded-full transition-all backdrop-blur-md"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Banner */}
              <div className="relative h-64 sm:h-80 w-full bg-gray-100">
                <img
                  src={activeBlog.image}
                  alt={activeBlog.title}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                
                {/* Meta details overlaid */}
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <span className="px-3 py-1 bg-soft-blue text-white rounded-lg text-[9px] font-bold uppercase tracking-wider">
                    {activeBlog.category}
                  </span>
                  <h1 className="font-display font-bold text-xl sm:text-3xl leading-tight">
                    {activeBlog.title}
                  </h1>
                </div>
              </div>

              {/* Author & Specs Bar */}
              <div className="p-6 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4 bg-gray-50/50">
                <div className="flex items-center space-x-3">
                  <img
                    src={activeBlog.author.avatar}
                    alt={activeBlog.author.name}
                    className="w-10 h-10 rounded-full object-cover object-[center_top] border border-gray-200 shadow-3xs"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="font-display font-semibold text-xs text-premium-navy block leading-tight">
                      {activeBlog.author.name}
                    </span>
                    <span className="font-sans text-[10px] text-gray-500 block">
                      {activeBlog.author.role}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-6 text-gray-500 text-xs font-semibold">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>Published {activeBlog.publishedAt}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{activeBlog.readTime}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{activeBlog.views} Reads</span>
                  </span>
                </div>
              </div>

              {/* Article Content Area */}
              <div className="p-6 sm:p-8 space-y-6">
                <div className="prose max-w-none text-gray-600 font-sans text-xs sm:text-sm leading-relaxed space-y-4">
                  {/* Process simple custom markdown for formatting */}
                  {activeBlog.content.split('\n\n').map((paragraph, index) => {
                    if (paragraph.startsWith('### ')) {
                      return (
                        <h3 key={index} className="font-display font-bold text-base sm:text-lg text-premium-navy pt-4">
                          {paragraph.replace('### ', '')}
                        </h3>
                      );
                    }
                    if (paragraph.startsWith('1. ') || paragraph.startsWith('- ')) {
                      return (
                        <ul key={index} className="list-disc list-inside pl-4 space-y-1 bg-blue-50/20 p-4 rounded-xl border border-blue-50/30">
                          {paragraph.split('\n').map((item, keyIdx) => (
                            <li key={keyIdx} className="list-none flex items-start space-x-2">
                              <span className="text-soft-blue font-bold">•</span>
                              <span>{item.replace(/^[0-9]\.\s*|-\s*/, '')}</span>
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    return (
                      <p key={index}>
                        {/* Basic bold formatting parser */}
                        {paragraph.split('**').map((part, i) => i % 2 === 1 ? <strong key={i} className="text-premium-navy font-semibold">{part}</strong> : part)}
                      </p>
                    );
                  })}
                </div>

                {/* Footer disclaimer */}
                <div className="p-4 bg-amber-50/50 border border-amber-100 rounded-2xl text-[10px] sm:text-xs text-amber-800 leading-relaxed font-medium">
                  <strong>Medical Disclaimer:</strong> The articles published on this platform are strictly for health literacy and medical education purposes. They do not constitute formal medical diagnosis, treatment guidelines, or clinical consults. Always seek specialized medical advice from a certified Gastroenterologist or emergency facility regarding any severe digestive abnormalities.
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 flex justify-end">
                <button
                  onClick={() => setActiveBlog(null)}
                  className="px-6 py-2.5 bg-premium-navy hover:bg-premium-navy-light text-white font-sans text-xs font-bold rounded-xl shadow-md transition-all"
                >
                  Close Guidelines
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
