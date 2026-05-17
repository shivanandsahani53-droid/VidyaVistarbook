import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/lib/LanguageContext';
import { ShoppingCart, Menu, X, Globe, User, Search, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'hi' : 'en');
  };

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.shop'), path: '/shop' },
    { name: t('nav.sell'), path: '/sell' },
    { name: t('nav.pickup'), path: '/pickup' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300 ease-in-out',
        isScrolled ? 'glass py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-brand-blue p-2 rounded-lg text-white group-hover:bg-brand-gold transition-colors duration-300">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-serif text-2xl font-bold text-brand-blue tracking-tight leading-none group-hover:text-brand-gold-dark transition-colors duration-300">
                VidyaVistar
              </h1>
              <p className="text-[10px] uppercase font-semibold text-brand-gold tracking-widest leading-none mt-1">
                Book Supply
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-brand-gold relative group',
                  location.pathname === link.path ? 'text-brand-gold' : 'text-slate-700'
                )}
              >
                {link.name}
                <span className={cn(
                  'absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-gold transition-all duration-300 group-hover:w-full',
                  location.pathname === link.path && 'w-full'
                )} />
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-brand-blue transition-colors px-2 py-1 rounded-md hover:bg-slate-100"
            >
              <Globe className="w-4 h-4" />
              <span>{lang === 'en' ? 'HI' : 'EN'}</span>
            </button>
            <Link to="/search" className="text-slate-700 hover:text-brand-blue transition-colors">
              <Search className="w-5 h-5" />
            </Link>
            <Link to="/checkout" className="text-slate-700 hover:text-brand-blue transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-2 -right-2 bg-brand-gold text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </Link>
            <Link to="/account" className="w-9 h-9 rounded-full bg-brand-blue text-white flex items-center justify-center hover:bg-brand-blue-light transition-colors shadow-md shadow-brand-blue/20">
              <User className="w-5 h-5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-brand-blue p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass absolute top-full left-0 w-full overflow-hidden border-t border-slate-200"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-lg font-medium text-brand-blue p-2 hover:bg-slate-50 rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="w-full h-[1px] bg-slate-200 my-2" />
              <div className="flex items-center justify-between p-2">
                <button
                  onClick={toggleLanguage}
                  className="flex items-center gap-2 text-brand-blue font-medium"
                >
                  <Globe className="w-5 h-5" />
                  {lang === 'en' ? 'Switch to Hindi (HI)' : 'Switch to English (EN)'}
                </button>
                <div className="flex gap-4">
                  <Link to="/checkout" className="text-brand-blue relative" onClick={() => setMobileMenuOpen(false)}>
                    <ShoppingCart className="w-6 h-6" />
                    <span className="absolute -top-2 -right-2 bg-brand-gold text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
                  </Link>
                  <Link to="/account" className="text-brand-blue" onClick={() => setMobileMenuOpen(false)}>
                    <User className="w-6 h-6" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
