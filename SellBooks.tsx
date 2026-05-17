import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, Book, IndianRupee, MapPin, CheckCircle, Smartphone } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

export function SellBooks() {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);

  const nextStep = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(s => Math.min(s + 1, 3));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-bold text-brand-blue mb-4">Sell Your Old Books</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Turn your old books into cash. We offer competitive prices, free pickup in Gorakhpur, and easy payments via UPI.
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        {/* Progress Bar */}
        <div className="flex border-b border-slate-100 relative">
          <div className="absolute bottom-0 left-0 h-1 bg-brand-gold transition-all duration-500 ease-out" style={{ width: `${(step / 3) * 100}%` }} />
          {['Book Details', 'Pickup Info', 'Confirmation'].map((name, i) => (
            <div key={i} className={`flex-1 p-4 text-center font-medium text-sm transition-colors ${step >= i + 1 ? 'text-brand-blue' : 'text-slate-400'}`}>
              Step {i + 1}: {name}
            </div>
          ))}
        </div>

        <div className="p-8 md:p-12">
          {step === 1 && (
            <motion.form initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} onSubmit={nextStep} className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-brand-blue flex items-center gap-2 mb-6">
                <Book className="w-6 h-6 text-brand-gold" /> Book Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Book Name</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold" placeholder="e.g. NCERT Physics Class 12" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Author / Publisher</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold" placeholder="e.g. HC Verma" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">Book Condition</label>
                  <div className="grid grid-cols-3 gap-4">
                    {['Like New', 'Good', 'Fair'].map(cond => (
                      <label key={cond} className="cursor-pointer">
                        <input type="radio" name="condition" className="peer sr-only" required />
                        <div className="text-center px-4 py-3 border border-slate-200 rounded-xl peer-checked:border-brand-blue peer-checked:bg-brand-blue/5 peer-checked:text-brand-blue font-medium transition-all">
                          {cond}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Expected Price</label>
                  <div className="relative">
                    <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input required type="number" className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold" placeholder="Amount" />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">Upload Photos</label>
                  <div className="w-full h-32 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center text-slate-500 hover:bg-slate-50 hover:border-brand-gold transition-colors cursor-pointer group">
                    <Upload className="w-6 h-6 mb-2 group-hover:text-brand-gold transition-colors" />
                    <span className="text-sm">Click to upload front, back, and index pages</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-end pt-6">
                <button type="submit" className="px-8 py-3 bg-brand-blue text-white rounded-xl font-medium hover:bg-brand-blue-light transition-colors">
                  Continue to Pickup
                </button>
              </div>
            </motion.form>
          )}

          {step === 2 && (
            <motion.form initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} onSubmit={nextStep} className="space-y-6">
               <h2 className="text-2xl font-serif font-bold text-brand-blue flex items-center gap-2 mb-6">
                <MapPin className="w-6 h-6 text-brand-gold" /> Pickup Details
              </h2>
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Full Address</label>
                  <textarea required rows={3} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold" placeholder="House no, Street, Landmark..." />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">City</label>
                    <input required type="text" defaultValue="Gorakhpur" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none" readOnly />
                    <p className="text-xs text-slate-500 mt-1">Currently pickups are only in Gorakhpur.</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                    <div className="relative">
                      <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input required type="tel" className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold" placeholder="10-digit number" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between pt-6">
                <button type="button" onClick={() => setStep(1)} className="px-8 py-3 text-brand-blue font-medium hover:bg-slate-50 rounded-xl transition-colors">
                  Back
                </button>
                <button type="submit" className="px-8 py-3 gold-gradient text-brand-blue-dark rounded-xl font-bold hover:shadow-lg transition-all shadow-brand-gold/30">
                  Confirm Request
                </button>
              </div>
            </motion.form>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-brand-blue mb-4">Request Submitted!</h2>
              <p className="text-lg text-slate-600 max-w-md mx-auto mb-8">
                We have received your old book pickup request. Our team will contact you shortly to confirm the price and schedule the pickup.
              </p>
              <button onClick={() => setStep(1)} className="px-8 py-3 border-2 border-brand-blue text-brand-blue rounded-xl font-medium hover:bg-brand-blue hover:text-white transition-colors">
                Submit Another Book
              </button>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}
