import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageCircle, BookOpen } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

export function Contact() {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue/5 mb-6"
        >
          <BookOpen className="w-4 h-4 text-brand-blue" />
          <span className="text-sm font-medium text-brand-blue tracking-wider uppercase">Contact Us</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-serif font-bold text-brand-blue mb-6"
        >
          Get in Touch
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-slate-600 max-w-2xl mx-auto"
        >
          Have questions about a book, bulk orders, or pickup services? We're here to help. Reach out to us through any of the channels below.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {/* Contact Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/40 text-center group hover:-translate-y-2 transition-transform duration-300"
        >
          <div className="w-16 h-16 bg-brand-blue/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-blue transition-colors">
            <Phone className="w-8 h-8 text-brand-blue group-hover:text-white transition-colors" />
          </div>
          <h3 className="text-xl font-serif font-bold text-slate-800 mb-2">Call Us</h3>
          <p className="text-slate-500 mb-6">Mon-Sat, 9AM to 8PM</p>
          <a href="tel:+919277062414" className="text-2xl font-bold text-brand-blue hover:text-brand-gold transition-colors block">
            +91 9277062414
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/40 text-center group hover:-translate-y-2 transition-transform duration-300"
        >
          <div className="w-16 h-16 bg-brand-blue/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#25D366] transition-colors">
            <MessageCircle className="w-8 h-8 text-brand-blue group-hover:text-white transition-colors" />
          </div>
          <h3 className="text-xl font-serif font-bold text-slate-800 mb-2">WhatsApp</h3>
          <p className="text-slate-500 mb-6">Quick chat support</p>
          <a href="https://wa.me/919277062414" target="_blank" rel="noreferrer" className="text-2xl font-bold text-brand-blue hover:text-[#25D366] transition-colors block">
            Chat Now
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/40 text-center group hover:-translate-y-2 transition-transform duration-300"
        >
          <div className="w-16 h-16 bg-brand-blue/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-gold transition-colors">
            <Mail className="w-8 h-8 text-brand-blue group-hover:text-white transition-colors" />
          </div>
          <h3 className="text-xl font-serif font-bold text-slate-800 mb-2">Email</h3>
          <p className="text-slate-500 mb-6">Write to us</p>
          <a href="mailto:shivanandsahani53@gmail.com" className="text-lg font-bold text-brand-blue hover:text-brand-gold transition-colors block truncate">
            shivanandsahani53@gmail.com
          </a>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        {/* Map / Address */}
        <div className="p-8 md:p-12 bg-brand-blue-dark text-white relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-blue/40 via-brand-blue-dark to-brand-blue-dark pointer-events-none" />
           <div className="relative z-10">
              <h2 className="text-3xl font-serif font-bold mb-8 text-white">Our Location</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-brand-gold shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Store Address</h4>
                    <p className="text-slate-300 leading-relaxed">
                      VidyaVistar Book Supply<br/>
                      Gorakhpur, Uttar Pradesh<br/>
                      India
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 glass-dark rounded-2xl border border-white/10">
                <h4 className="font-semibold text-brand-gold mb-3">Service Areas</h4>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  Currently offering free same-day pickup and delivery locally in Gorakhpur. PAN India shipping available!
                </p>
              </div>
           </div>
        </div>

        {/* Contact Form */}
        <div className="p-8 md:p-12">
          <h2 className="text-3xl font-serif font-bold text-brand-blue mb-8">Send a Message</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                <input type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold" placeholder="+91 xxxxx xxxxx" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
              <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold" placeholder="How can we help you?"></textarea>
            </div>
            <button type="button" className="w-full py-4 bg-brand-blue text-white rounded-xl font-bold hover:bg-brand-blue-light transition-colors shadow-[0_0_20px_rgba(11,31,94,0.2)]">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
