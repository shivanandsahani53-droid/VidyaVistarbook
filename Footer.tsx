import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/LanguageContext';
import { Phone, Mail, MapPin, BookOpen, MessageCircle } from 'lucide-react';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-brand-blue-dark text-slate-300 pt-16 pb-8 border-t-4 border-brand-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-brand-gold p-2 rounded-lg text-brand-blue-dark">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-white tracking-tight leading-none">
                  VidyaVistar
                </h2>
                <p className="text-[10px] uppercase font-semibold text-brand-gold tracking-widest leading-none mt-1">
                  Book Supply
                </p>
              </div>
            </Link>
            <p className="text-sm text-slate-400 mt-2 max-w-xs leading-relaxed">
              {t('footer.tagline')} - {t('hero.subtitle')}
            </p>
            <div className="flex gap-3 mt-2">
              <a href="https://whatsapp.com/channel/0029Vb7uUTWGehEVbEDBiW11" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all text-slate-400">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="https://t.me/booksupply1" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all text-slate-400">
                <span className="font-bold text-lg leading-none mt-[-2px]">↗</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-serif font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              <li><Link to="/shop" className="hover:text-brand-gold transition-colors">{t('nav.shop')}</Link></li>
              <li><Link to="/sell" className="hover:text-brand-gold transition-colors">{t('nav.sell')}</Link></li>
              <li><Link to="/pickup" className="hover:text-brand-gold transition-colors">{t('nav.pickup')}</Link></li>
              <li><Link to="/" className="hover:text-brand-gold transition-colors">Bulk Orders</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-serif font-semibold text-lg mb-4">{t('nav.categories')}</h3>
            <ul className="flex flex-col gap-3">
              <li><Link to="/shop?category=school" className="hover:text-brand-gold transition-colors">{t('cat.school')}</Link></li>
              <li><Link to="/shop?category=upsc" className="hover:text-brand-gold transition-colors">{t('cat.upsc')}</Link></li>
              <li><Link to="/shop?category=neet" className="hover:text-brand-gold transition-colors">{t('cat.neet')}</Link></li>
              <li><Link to="/shop?category=story" className="hover:text-brand-gold transition-colors">{t('cat.story')}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-serif font-semibold text-lg mb-4">{t('nav.contact')}</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <span className="text-sm">{t('contact.address')}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                <a href="tel:+919277062414" className="text-sm hover:text-white transition-colors">+91 9277062414</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                <a href="mailto:shivanandsahani53@gmail.com" className="text-sm hover:text-white transition-colors">shivanandsahani53@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="w-full h-[1px] bg-slate-800 mb-8" />
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} VidyaVistar Book Supply. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
