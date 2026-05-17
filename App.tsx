import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { LanguageProvider } from '@/lib/LanguageContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Phone, MessageCircle, X, MessageSquareText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Pages
import { Home } from '@/pages/Home';
import { Shop } from '@/pages/Shop';
import { SellBooks } from '@/pages/SellBooks';
import { Checkout } from '@/pages/Checkout';
import { Contact } from '@/pages/Contact';

function Placeholder({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-center min-h-[50vh] text-center px-4">
      <div>
        <h1 className="text-3xl font-serif text-brand-blue mb-4">{title}</h1>
        <p className="text-slate-500">This feature is being prepared for launch.</p>
      </div>
    </div>
  );
}

function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="flex flex-col gap-3"
          >
            <a
              href="tel:+919277062414"
              className="flex items-center gap-3 bg-brand-blue text-white px-4 py-3 rounded-full shadow-lg hover:bg-brand-blue-light transition-colors"
            >
              <span className="font-medium pr-2 border-r border-white/20 whitespace-nowrap">Call Us</span>
              <Phone className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/919277062414"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-lg hover:bg-[#20BE5A] transition-colors"
            >
              <span className="font-medium pr-2 border-r border-white/20 whitespace-nowrap">WhatsApp</span>
              <MessageCircle className="w-5 h-5" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-brand-gold text-brand-blue-dark rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquareText className="w-6 h-6" />}
      </button>
    </div>
  );
}

function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-gray">
      <Navbar />
      <main className="flex-grow pt-24 pb-12">
        <Outlet />
      </main>
      <FloatingContact />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="shop" element={<Shop />} />
            <Route path="sell" element={<SellBooks />} />
            <Route path="pickup" element={<SellBooks />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="contact" element={<Contact />} />
            <Route path="search" element={<Shop />} />
            <Route path="account" element={<Placeholder title="My Account" />} />
            <Route path="*" element={<Placeholder title="Page Not Found" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
