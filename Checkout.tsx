import React, { useState } from 'react';
import { motion } from 'motion/react';
import { QrCode, Upload, ShieldCheck, CreditCard, Banknote, IndianRupee, Copy, Check } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

export function Checkout() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const upiId = "9277062414@pthdfc";

  const handleCopy = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-serif font-bold text-brand-blue mb-8">Secure Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Left Column - Payment Details */}
        <div className="lg:col-span-2 space-y-8">
          
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-bl-full pointer-events-none" />
            <h2 className="text-2xl font-serif font-semibold text-brand-blue flex items-center gap-2 mb-6">
              <QrCode className="w-6 h-6 text-brand-gold" /> Pay via UPI or QR Code
            </h2>
            
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* QR Code Placeholder */}
              <div className="bg-slate-50 p-4 rounded-2xl border-2 border-brand-blue/10 flex-shrink-0 text-center mx-auto md:mx-0">
                <div className="w-48 h-48 bg-white rounded-xl border border-slate-200 flex items-center justify-center mb-4">
                  <div className="text-center p-4">
                    <QrCode className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                    <p className="text-xs text-slate-500 font-medium">[Paytm QR Code Image Goes Here]</p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-brand-blue-dark">Shivanand Sahani</p>
                <div className="flex gap-2 justify-center mt-3">
                  {/* Fake app icons */}
                  <div className="w-6 h-6 bg-slate-200 rounded-full"></div>
                  <div className="w-6 h-6 bg-slate-200 rounded-full"></div>
                  <div className="w-6 h-6 bg-slate-200 rounded-full"></div>
                </div>
              </div>

              {/* UPI Details */}
              <div className="flex-1 space-y-6 w-full">
                <div>
                  <label className="text-sm font-medium text-slate-500 block mb-1">UPI ID</label>
                  <div className="flex bg-slate-50 rounded-xl overflow-hidden border border-slate-200">
                    <input type="text" readOnly value={upiId} className="px-4 py-3 bg-transparent font-medium text-slate-800 w-full focus:outline-none" />
                    <button onClick={handleCopy} className="px-4 border-l border-slate-200 hover:bg-slate-100 transition-colors flex items-center text-brand-blue group">
                      {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 group-hover:scale-110 transition-transform" />}
                    </button>
                  </div>
                </div>

                <div className="bg-brand-blue-dark rounded-xl p-6 text-white text-center md:text-left relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-20 h-20 bg-brand-gold/20 rounded-bl-full pointer-events-none" />
                  <p className="text-sm text-slate-300 mb-4">You can also pay directly using any UPI app on your phone.</p>
                  <button className="gold-gradient px-6 py-3 rounded-xl font-bold text-brand-blue-dark w-full sm:w-auto shadow-lg shadow-brand-gold/20 hover:shadow-brand-gold/40 transition-all hover:-translate-y-0.5">
                    Open UPI App to Pay
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-100">
              <label className="block text-sm font-medium text-slate-700 mb-2">Upload Payment Screenshot (Required)</label>
              <div className="w-full h-24 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center text-slate-500 hover:bg-slate-50 hover:border-brand-gold transition-colors cursor-pointer group bg-slate-50/50">
                <Upload className="w-5 h-5 mb-1 group-hover:text-brand-gold transition-colors" />
                <span className="text-sm font-medium">Click to upload screenshot for verification</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
             <h2 className="text-xl font-serif font-semibold text-brand-blue mb-4">Other Methods</h2>
             <div className="flex flex-col gap-3">
               <label className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl cursor-pointer hover:border-brand-blue transition-colors group opacity-50">
                 <input type="radio" name="payment" className="w-4 h-4 text-brand-blue" disabled />
                 <CreditCard className="w-5 h-5 text-slate-400" />
                 <div>
                   <p className="font-medium text-slate-800">Debit / Credit Card</p>
                   <p className="text-xs text-slate-500">Coming soon via Razorpay</p>
                 </div>
               </label>
               <label className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl cursor-pointer hover:border-brand-blue transition-colors group">
                 <input type="radio" name="payment" className="w-4 h-4 text-brand-blue" />
                 <Banknote className="w-5 h-5 text-slate-600 group-hover:text-brand-blue" />
                 <div>
                   <p className="font-medium text-slate-800">Cash on Delivery</p>
                   <p className="text-xs text-slate-500">Pay when you receive the books</p>
                 </div>
               </label>
             </div>
          </div>

        </div>

        {/* Right Column - Order Summary */}
        <div className="lg:col-span-1 border-l-0 lg:border-l border-slate-100 lg:pl-12">
          <div className="sticky top-24">
            <h3 className="text-2xl font-serif font-bold text-slate-800 mb-6">Order Summary</h3>
            <div className="space-y-4 mb-6">
              {/* Dummy Cart Item */}
              <div className="flex gap-4 items-start">
                <div className="w-16 h-20 bg-slate-200 rounded-md"></div>
                <div>
                  <p className="font-medium text-slate-800">NCERT Physics Class 12</p>
                  <p className="text-sm text-slate-500 mb-1">Qty: 1</p>
                  <p className="font-semibold text-brand-blue">₹250</p>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4 space-y-3 mb-6">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-medium text-slate-800">₹250.00</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery (Gorakhpur)</span>
                <span className="font-medium text-green-600">FREE</span>
              </div>
              <div className="border-t border-slate-200 pt-3 flex justify-between items-center">
                <span className="font-serif font-bold text-lg text-slate-800">Total</span>
                <span className="font-bold text-2xl text-brand-blue">₹250.00</span>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-6 text-sm text-green-700 bg-green-50 p-3 rounded-xl border border-green-100">
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <p>Safe & secure checkout. Payment verification may take up to 2 hours.</p>
            </div>

            <button className="w-full py-4 bg-brand-blue text-white rounded-xl font-bold text-lg hover:bg-brand-blue-light transition-all shadow-[0_0_20px_rgba(11,31,94,0.3)] hover:-translate-y-0.5">
              Confirm Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
