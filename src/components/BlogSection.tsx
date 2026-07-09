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
import { useLanguage } from '../context/LanguageContext';

export default function BlogSection() {
  const { language } = useLanguage();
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

  const translateCategoryName = (cat: string) => {
    if (language === 'en') return cat;
    const map: Record<string, string> = {
      'all': 'सभी लेख',
      'Liver Health': 'लिवर स्वास्थ्य',
      'Endoscopy': 'एंडोस्कोपी',
      'Acidity & GERD': 'एसिडिटी व जीईआरडी',
      'IBD & IBS': 'आईबीडी व आईबीएस',
      'Nutrition': 'आहार व पोषण',
      'General': 'सामान्य स्वास्थ्य'
    };
    return map[cat] || cat;
  };

  // Dynamically map bilingual blog content
  const translatedBlogs = blogs.map(blog => {
    if (language === 'hi') {
      if (blog.id === 'b1') {
        return {
          ...blog,
          title: 'फैटी लिवर की बीमारी को समझना: लक्षण, खान-पान और रोकथाम',
          excerpt: 'भारत में नॉन-अल्कोहलिक फैटी लिवर डिजीज (NAFLD) तेजी से बढ़ रहा है। जानें कि कैसे शुरुआती चरणों में खान-पान और अच्छी आदतों से लिवर की चर्बी को कम किया जा सकता है।',
          category: 'लिवर स्वास्थ्य',
          readTime: '५ मिनट रीडिंग',
          publishedAt: '१५ जून २०२६',
          author: {
            ...blog.author,
            name: 'डॉ. के. डी. पंवार',
            role: 'मुख्य गैस्ट्रोएंट्रोलॉजिस्ट'
          },
          content: `फैटी लिवर की बीमारी, विशेष रूप से नॉन-अल्कोहलिक फैटी लिवर डिजीज (NAFLD), भारत में सबसे आम लिवर स्थितियों में से एक बनकर उभरी है, जिससे लगभग ३ में से १ वयस्क प्रभावित है। यह उन लोगों में लिवर कोशिकाओं में वसा के अत्यधिक संचय की विशेषता है जो बहुत कम या बिल्कुल शराब नहीं पीते हैं।

### फैटी लिवर क्यों बढ़ रहा है?
यह वृद्धि आधुनिक गतिहीन जीवन शैली, चयापचय सिंड्रोम, इंसुलिन प्रतिरोध, टाइप २ मधुमेह, और रिफाइंड कार्बोहाइड्रेट और प्रोसेस्ड फूड्स के अत्यधिक सेवन से जुड़ी है।

### प्रमुख लक्षण जिन पर ध्यान दें
शुरुआती चरणों में, NAFLD अक्सर एक मूक बीमारी होती है, जिसमें कोई प्रमुख लक्षण नहीं दिखते। हालांकि, जैसे-जैसे यह बढ़ता है, मरीजों को अनुभव हो सकता है:
- लगातार थकान और सामान्य कमजोरी महसूस होना।
- पेट के दाहिने ऊपरी हिस्से में भारीपन या हल्का दर्द।
- बिना कारण वजन कम होना।
- पेट में हल्की सूजन।

### फैटी लिवर को रिवर्स करने के लिए खान-पान में बदलाव
लिवर एक अत्यधिक लचीला अंग है जो स्वतः ठीक होने में सक्षम है। शुरुआती चरण के फैटी लिवर को अक्सर इन लक्षित कदमों के माध्यम से पूरी तरह से ठीक किया जा सकता है:
1. **रिफाइंड चीनी और कार्ब्स को कम करें**: मीठे पेय पदार्थ, मिठाई, सफेद ब्रेड और मैदा बंद करें। साबुत अनाज (दलिया, ब्राउन राइस, बाजरा/ज्वार) का सेवन करें।
2. **स्वस्थ वसा शामिल करें**: जैतून का तेल, सरसों का तेल या मूंगफली का तेल इस्तेमाल करें। अखरोट, बादाम और अलसी खाएं जो ओमेगा-3 फैटी एसिड से भरपूर होते हैं।
3. **उच्च फाइबर वाले खाद्य पदार्थ लें**: हरी पत्तेदार सब्जियां, ब्रोकली, गाजर और सेब लिवर में वसा संचय को कम करने में मदद करते हैं।
4. **भरपूर पानी पिएं**: खूब पानी पिएं। ग्रीन टी एंटी-ऑक्सीडेंट से भरपूर होती है जो लिवर की कार्यक्षमता में सुधार करती है।

### सक्रिय रोकथाम रणनीतियाँ
- **नियमित शारीरिक गतिविधि**: प्रति सप्ताह कम से कम १५० मिनट व्यायाम (तेज चलना, साइकिल चलाना) का लक्ष्य रखें।
- **सुरक्षित वजन घटाना**: अपने वजन का ७% से १०% धीरे-धीरे कम करने से लिवर की चर्बी और सूजन काफी कम हो सकती है।
- **रूटीन डायग्नोस्टिक्स**: लिवर फंक्शन टेस्ट (LFT) और अल्ट्रासाउंड जाँच समय-समय पर कराएं।

यदि आपको लिवर से जुड़ी कोई समस्या होने की आशंका है, तो सटीक फाइब्रोस्कैन या उपचार योजना के लिए विशेषज्ञ गैस्ट्रोएंट्रोलॉजिस्ट से परामर्श लें।`
        };
      }
      if (blog.id === 'b2') {
        return {
          ...blog,
          title: 'कोलोनोस्कोपी जाँच का महत्व: आपको इसकी आवश्यकता कब है?',
          excerpt: 'कोलोनोस्कोपी बड़ी आंत के कैंसर, पॉलीप्स और अन्य गंभीर पेट व आंतों की बीमारियों का पता लगाने का सबसे सटीक माध्यम है। आइए जानें इस जाँच के बारे में।',
          category: 'एंडोस्कोपी',
          readTime: '४ मिनट रीडिंग',
          publishedAt: '१० जून २०२६',
          author: {
            ...blog.author,
            name: 'डॉ. के. डी. पंवार',
            role: 'मुख्य गैस्ट्रोएंट्रोलॉजिस्ट'
          },
          content: `जब मरीज "कोलोनोस्कोपी" शब्द सुनते हैं, तो वे अक्सर चिंतित महसूस करते हैं। हालांकि, यह सरल, दर्द रहित और अत्यधिक उन्नत ओपीडी प्रक्रिया आधुनिक पेट एवं आंत चिकित्सा में सबसे शक्तिशाली जीवन रक्षक जाँचों में से एक है।

### कोलोनोस्कोपी क्या है?
कोलोनोस्कोपी एक चिकित्सकीय जाँच है जो विशेषज्ञ को आपकी बड़ी आंत की अंदरूनी सतह को पूरी तरह से देखने की अनुमति देती है। इसके लिए एक पतली, लचीली ट्यूब (कोलोनोस्कोप) का उपयोग किया जाता है जो हाई-डेफिनिशन वीडियो कैमरे से सुसज्जित होती है। इसकी मदद से डॉक्टर ऊतकों की जांच करते हैं, सूजन, अल्सर या पॉलीप्स का पता लगाते हैं और सटीक बायोप्सी लेते हैं।

### कोलोनोस्कोपी की आवश्यकता किसे है?
यदि आप निम्नलिखित में से किसी भी श्रेणी में आते हैं तो आपको कोलोनोस्कोपी कराने पर विचार करना चाहिए:
1. **Preventive Screening**: ४५ वर्ष की आयु के बाद आंत के कैंसर से बचाव के लिए एक बार निवारक जाँच की सिफारिश की जाती है, खासकर यदि परिवार में ऐसा इतिहास रहा हो।
2. **आंतों से जुड़े क्रोनिक लक्षण**:
   - पुरानी दस्त या अत्यधिक कब्ज।
   - मल में खून आना या काले रंग का मल आना।
   - लगातार कमजोरी के साथ अचानक वजन कम होना।
3. **गंभीर पेट दर्द**: पेट में लगातार मरोड़, गैस या गहरा पेट दर्द जो सामान्य दवाओं से ठीक नहीं हो रहा हो।
4. **एनीमिया**: शरीर में बिना कारण खून की गंभीर कमी होना, जो छिपे हुए आंतरिक रक्तस्राव का संकेत हो सकता है।

### जाँच की तैयारी और प्रक्रिया
- **जाँच से एक दिन पहले**: यह सबसे महत्वपूर्ण हिस्सा है। आपको केवल तरल आहार लेने की सलाह दी जाती है और आंतों को पूरी तरह साफ करने के लिए दवा दी जाती है। इससे डॉक्टर को अंदरूनी सतह बिल्कुल साफ दिखाई देती है।
- **प्रक्रिया के दौरान**: यह प्रक्रिया हल्की बेहोशी देकर की जाती है। अधिकांश मरीजों को बिल्कुल भी दर्द या बेचैनी महसूस नहीं होती है, वे आराम से सोते हैं और उन्हें जाँच का कोई दर्द याद नहीं रहता। इसमें आमतौर पर केवल २० से ३० मिनट का समय लगता है।
- **पॉलीप हटाना (पॉलीपेक्टॉमी)**: यदि जाँच के दौरान आंत में छोटे पॉलीप्स मिलते हैं, तो डॉक्टर उन्हें बिना किसी अलग ऑपरेशन के तुरंत हटा देते हैं। इससे आंत के कैंसर की संभावना जड़ से खत्म हो जाती है।

कोलोनोस्कोपी जाँच जीवन बचाती है। यदि आपके पास इनमें से कोई भी गंभीर लक्षण हैं, तो बिना देर किए विशेषज्ञ से परामर्श लें।`
        };
      }
      if (blog.id === 'b3') {
        return {
          ...blog,
          title: 'एसिडिटी, खट्टी डकारें और जीईआरडी: सीने में जलन से हमेशा के लिए पाएं छुटकारा',
          excerpt: 'क्या आप हर दिन गैस और एसिडिटी के चूर्ण या गोलियां ले रहे हैं? जानिए कैसे जीवनशैली में बदलाव और सही इलाज से एसिड रिफ्लक्स को हमेशा के लिए ठीक किया जा सकता है।',
          category: 'एसिडिटी व जीईआरडी',
          readTime: '६ मिनट रीडिंग',
          publishedAt: '२ जून २०२६',
          author: {
            ...blog.author,
            name: 'डॉ. के. डी. पंवार',
            role: 'मुख्य गैस्ट्रोएंट्रोलॉजिस्ट'
          },
          content: `मसालेदार भोजन के बाद सीने में जलन महसूस होना सामान्य है। लेकिन जब यह समस्या हफ्ते में दो बार से अधिक होने लगे, तो यह साधारण एसिडिटी नहीं बल्कि एक गंभीर चिकित्सकीय स्थिति बन जाती है जिसे **जीईआरडी (GERD - Gastroesophageal Reflux Disease)** कहा जाता है।

### एसिड रिफ्लक्स आपके शरीर को कैसे नुकसान पहुँचाता है?
हमारी ग्रास नली (फूड पाइप) और पेट के बीच एक गोलाकार वाल्व (LES) होता है। स्वस्थ शरीर में, यह भोजन को नीचे जाने देने के लिए खुलता है और फिर कसकर बंद हो जाता है। लेकिन जीईआरडी से पीड़ित व्यक्ति में यह वाल्व कमजोर हो जाता है, जिससे पेट का तेजाब (एसिड) ऊपर की ओर बहने लगता है, जिससे फूड पाइप की नाजुक सतह में जलन और सूजन होने लगती है।

### केवल सीने में जलन ही नहीं, ये भी हैं प्रमुख लक्षण:
- मुंह में खट्टा पानी या एसिड आना।
- भोजन या एसिड का बार-बार गले में वापस आना।
- सुबह के समय गला खराब होना, सूखी खांसी या आवाज का भारी होना।
- गले में कुछ फंसा हुआ महसूस होना (ग्लोबस सेंसेशन)।
- सोते समय अचानक सांस फूलना या खांसी आना।

### एसिडिटी की दवाएं केवल एक "अस्थायी इलाज" क्यों हैं?
आमतौर पर ली जाने वाली गैस की गोलियां पेट के एसिड को कुछ समय के लिए शांत कर देती हैं, लेकिन वे वाल्व की कमजोरी को ठीक नहीं करती हैं। रोज दवाएं लेने से अल्सर, फूड पाइप का सिकुड़ना या बैरेट इसोफैगस (कैंसर से पहले का बदलाव) जैसी गंभीर जटिलताओं का खतरा बढ़ सकता है।

### जीवनशैली में आसान और व्यावहारिक बदलाव
इस चक्र को तोड़ने के लिए निम्नलिखित बदलावों को लागू करें:
1. **सिरहाने को ऊंचा रखें**: सोते समय सिर और छाती के हिस्से को साधारण से ६ इंच ऊपर उठाकर सोएं। इससे गुरुत्वाकर्षण तेजाब को ऊपर आने से रोकता है।
2. **भोजन और सोने के बीच अंतर**: रात के भोजन और सोने के समय के बीच कम से कम ३ घंटे का अंतर रखें।
3. **नुकसानदेह चीजों से बचें**: चाय, कॉफी, कोल्ड ड्रिंक्स, तली-भुनी चीजें, अत्यधिक मिर्च-मसाले, लहसुन-प्याज और खट्टे फल कम से कम लें।
4. **कम मात्रा में खाएं**: एक बार में बहुत अधिक खाने के बजाय दिन में ४-५ बार थोड़ा-थोड़ा खाएं।
5. **वजन नियंत्रित रखें**: पेट के हिस्से में अत्यधिक चर्बी पेट पर दबाव डालती है जिससे एसिड ऊपर की ओर जाता है।

### विशेषज्ञ की सलाह कब लें?
यदि आप ३ सप्ताह से अधिक समय से गैस की गोलियां खा रहे हैं, या आपको निगलने में कठिनाई हो रही है, तो पेट और फूड पाइप के स्वास्थ्य की जाँच के लिए एक साधारण **एंडोस्कोपी जाँच** अवश्य कराएं।`
        };
      }
    }
    return blog;
  });

  const filteredBlogs = translatedBlogs.filter((blog) => {
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          blog.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Support category matching for both languages
    const matchesCategory = selectedCategory === 'all' || 
                            blog.category === selectedCategory ||
                            (blog.id === 'b1' && selectedCategory === 'Liver Health') ||
                            (blog.id === 'b2' && selectedCategory === 'Endoscopy') ||
                            (blog.id === 'b3' && selectedCategory === 'Acidity & GERD');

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
      alert(language === 'en' ? 'Article link copied to clipboard!' : 'लेख का लिंक क्लिपबोर्ड पर कॉपी हो गया है!');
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
              <span>{language === 'en' ? 'Gastro Education' : 'गैस्ट्रो शिक्षा और जागरूकता'}</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-premium-navy tracking-tight">
              {language === 'en' ? "Dr. Panwar's Gastro & Hepatology Insights" : "डॉ. पंवार के गैस्ट्रो एवं लिवर रोग लेख"}
            </h2>
            <p className="font-sans text-gray-500 text-sm leading-relaxed">
              {language === 'en' 
                ? 'Empowering Muzaffarnagar with expert guidance on liver health, acidity prevention, colon screening, and modern therapeutic wellness.'
                : 'मुजफ्फरनगर और आसपास के क्षेत्रों के लोगों को लिवर स्वास्थ्य, एसिडिटी की रोकथाम, बड़ी आंत की जाँच और आधुनिक स्वास्थ्य मार्गदर्शन प्रदान करना।'}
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
              placeholder={language === 'en' ? "Search health articles..." : "स्वास्थ्य लेख खोजें..."}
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
              <span className="relative z-10">{translateCategoryName(cat)}</span>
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
              <p className="font-sans text-sm text-gray-400">
                {language === 'en' ? 'No medical articles match your current search query.' : 'आपकी खोज से मिलता-जुलता कोई स्वास्थ्य लेख नहीं मिला।'}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="text-xs text-soft-blue font-semibold hover:underline"
              >
                {language === 'en' ? 'Clear Filters' : 'फिल्टर्स हटाएँ'}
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
                    <span>{language === 'en' ? `Published ${activeBlog.publishedAt}` : `प्रकाशित: ${activeBlog.publishedAt}`}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{activeBlog.readTime}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{activeBlog.views} {language === 'en' ? 'Reads' : 'बार पढ़ा गया'}</span>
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
                  {language === 'en' ? (
                    <>
                      <strong>Medical Disclaimer:</strong> The articles published on this platform are strictly for health literacy and medical education purposes. They do not constitute formal medical diagnosis, treatment guidelines, or clinical consults. Always seek specialized medical advice from a certified Gastroenterologist or emergency facility regarding any severe digestive abnormalities.
                    </>
                  ) : (
                    <>
                      <strong>अस्वीकरण (Medical Disclaimer):</strong> इस मंच पर प्रकाशित लेख केवल स्वास्थ्य जागरूकता और चिकित्सा शिक्षा के उद्देश्यों के लिए हैं। ये औपचारिक चिकित्सा निदान, उपचार दिशानिर्देश या नैदानिक परामर्श का विकल्प नहीं हैं। गंभीर पाचन समस्याओं के लिए हमेशा प्रमाणित गैस्ट्रोएंट्रोलॉजिस्ट या आपातकालीन केंद्र से चिकित्सकीय परामर्श लें।
                    </>
                  )}
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 flex justify-end">
                <button
                  onClick={() => setActiveBlog(null)}
                  className="px-6 py-2.5 bg-premium-navy hover:bg-premium-navy-light text-white font-sans text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer"
                >
                  {language === 'en' ? 'Close Article' : 'लेख बंद करें'}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
