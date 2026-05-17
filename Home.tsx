import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { motion } from 'motion/react';
import { Search, BookOpen, BookText, GraduationCap, Microscope, BookMarked, Wallet, Truck, PlusCircle, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const categories = [
  { id: 'school', icon: BookOpen, name: 'cat.school', color: 'from-blue-500 to-blue-700' },
  { id: 'ncert', icon: BookText, name: 'cat.ncert', color: 'from-emerald-500 to-emerald-700' },
  { id: 'upsc', icon: GraduationCap, name: 'cat.upsc', color: 'from-amber-500 to-amber-700' },
  { id: 'neet', icon: Microscope, name: 'cat.neet', color: 'from-rose-500 to-rose-700' },
  { id: 'old', icon: Wallet, name: 'cat.old', color: 'from-brand-gold-dark to-brand-gold' },
  { id: 'story', icon: BookMarked, name: 'cat.story', color: 'from-indigo-500 to-indigo-700' },
];

export function Home() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden bg-brand-blue-dark">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue rounded-full mix-blend-screen filter blur-[100px] opacity-60 animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-gold rounded-full mix-blend-screen filter blur-[120px] opacity-30 animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark mb-6 border-brand-gold/30"
          >
            <span className="w-2 h-2 rounded-full bg-brand-gold animate-ping" />
            <span className="text-sm font-medium text-brand-gold">{t('hero.finest')} | {t('footer.tagline')}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-2xl md:text-3xl font-serif text-brand-gold mb-4 font-medium tracking-wide uppercase"
          >
            {t('hero.welcome')}
          </motion.h2>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white tracking-tight mb-6 leading-tight max-w-5xl"
          >
            {t('hero.title').split('').map((char, index) => (
              <motion.span
                key={`${index}-${char}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.03, delay: 0.2 + index * 0.03 }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            className="text-lg md:text-2xl text-slate-300 max-w-2xl mb-4 font-light"
          >
            {t('hero.subtitle').split('').map((char, index) => (
              <motion.span
                key={`${index}-${char}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.02, delay: 0.8 + index * 0.02 }}
              >
                {char}
              </motion.span>
            ))}
          </motion.p>

          <motion.p
            className="text-sm md:text-base text-slate-400 max-w-3xl mb-12 font-light leading-relaxed"
          >
            {t('hero.description').split(' ').map((word, index) => (
              <motion.span
                key={`${index}-${word}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: 1.2 + index * 0.05 }}
                className="inline-block mr-1"
              >
                {word}
              </motion.span>
            ))}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center"
          >
            <button onClick={() => navigate('/shop')} className="w-full sm:w-auto px-8 py-4 rounded-xl font-medium text-brand-blue-dark gold-gradient hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(212,175,55,0.4)] flex items-center justify-center gap-2">
              <BookOpen className="w-5 h-5" />
              {t('btn.buy_new')}
            </button>
            <button onClick={() => navigate('/sell')} className="w-full sm:w-auto px-8 py-4 rounded-xl font-medium text-white glass-dark hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
              <Wallet className="w-5 h-5" />
              {t('btn.sell_old')}
            </button>
            <button onClick={() => navigate('/pickup')} className="w-full sm:w-auto px-8 py-4 rounded-xl font-medium text-white glass-dark hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
              <Truck className="w-5 h-5" />
              {t('btn.pickup')}
            </button>
          </motion.div>

          {/* Search Bar Floating */}
          <motion.div
             initial={{ opacity: 0, y: 40 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
             className="w-full max-w-3xl mt-16 glass-dark rounded-2xl p-2 flex items-center"
          >
            <Search className="w-6 h-6 text-slate-400 ml-4 mr-2 shrink-0" />
            <input 
              type="text" 
              placeholder={t('search.placeholder')}
              className="w-full bg-transparent border-none text-white placeholder:text-slate-400 focus:outline-none px-4 py-3 text-lg h-full"
            />
            <button onClick={() => navigate('/shop')} className="px-6 py-3 bg-brand-gold text-brand-blue-dark font-semibold rounded-xl hover:bg-brand-gold-light transition-colors whitespace-nowrap">
              Search
            </button>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-brand-gray relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-blue mb-4">{t('section.featured')}</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Explore our vast collection of verified new and old books across multiple disciplines.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((cat, index) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => navigate(`/shop?category=${cat.id}`)}
                  className="group cursor-pointer bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:border-brand-gold/50 transition-all duration-300 flex flex-col items-center text-center gap-4 hover:-translate-y-1"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-semibold text-slate-800 group-hover:text-brand-blue transition-colors">{t(cat.name)}</h3>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 rounded-l-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="flex-1">
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-blue mb-6">{t('section.community')}</h2>
              <p className="text-lg text-slate-600 mb-8 max-w-xl">
                Join thousands of students and book lovers in Gorakhpur and across India. Get exclusive updates, drops on rare old books, and huge discounts.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://whatsapp.com/channel/0029Vb7uUTWGehEVbEDBiW11" 
                  target="_blank" rel="noreferrer"
                  className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-xl font-medium hover:bg-[#20BE5A] transition-colors shadow-lg shadow-[#25D366]/20"
                >
                  <MessageCircle className="w-6 h-6" />
                  {t('community.whatsapp')}
                </a>
                <a 
                  href="https://t.me/booksupply1" 
                  target="_blank" rel="noreferrer"
                  className="flex items-center justify-center gap-3 bg-[#0088cc] text-white px-8 py-4 rounded-xl font-medium hover:bg-[#007AB8] transition-colors shadow-lg shadow-[#0088cc]/20"
                >
                  <span className="font-bold text-xl leading-none">↗</span>
                  {t('community.telegram')}
                </a>
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-brand-gold rounded-full mix-blend-multiply opacity-20 filter blur-3xl" />
                <div className="absolute inset-4 rounded-3xl overflow-hidden glass shadow-2xl border-white/40 p-8 flex flex-col justify-center items-center text-center">
                  <BookOpen className="w-24 h-24 text-brand-blue mb-6 opacity-80" />
                  <h3 className="text-2xl font-serif font-bold text-slate-800 mb-2">VidyaVistar Network</h3>
                  <p className="text-slate-500">Connecting Knowledge Seekers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
