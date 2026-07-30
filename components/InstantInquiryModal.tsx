'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, PhoneCall, Sparkles, CheckCircle2, Car, Wrench, Send, ShieldCheck, Clock } from 'lucide-react';
import { carBrands, carModels } from '@/lib/data';

interface InstantInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProductName?: string;
}

export default function InstantInquiryModal({ isOpen, onClose, defaultProductName = '' }: InstantInquiryModalProps) {
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [partName, setPartName] = useState(defaultProductName);
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('price_and_stock');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const availableModels = brand ? carModels[brand] : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partName.trim() || !phone.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setPartName('');
    setPhone('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg bg-white dark:bg-[#121218] rounded-[2.5rem] border border-slate-100 dark:border-zinc-800 shadow-2xl p-6 sm:p-8 z-10 overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />
            
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 left-5 p-2 rounded-2xl bg-slate-100 dark:bg-zinc-800 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {!isSuccess ? (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-700/10 border border-emerald-700/20 flex items-center justify-center text-emerald-700 dark:text-emerald-400">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                      <span>استعلام قیمت و موجودی لحظه‌ای</span>
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">پاسخ‌دهی زیر ۵ دقیقه توسط کارشناسان مستر یدکی</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Brand & Model Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-600 dark:text-zinc-300 block mb-1.5 flex items-center gap-1.5">
                        <Car className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                        <span>برند خودرو</span>
                      </label>
                      <select
                        value={brand}
                        onChange={(e) => {
                          setBrand(e.target.value);
                          setModel('');
                        }}
                        className="w-full bg-slate-100/80 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-3 text-xs font-bold text-slate-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      >
                        <option value="">انتخاب برند...</option>
                        {carBrands.map((b) => (
                          <option key={b.id} value={b.id}>{b.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-600 dark:text-zinc-300 block mb-1.5">
                        مدل خودرو
                      </label>
                      <select
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                        disabled={!brand}
                        className="w-full bg-slate-100/80 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-3 text-xs font-bold text-slate-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:opacity-50"
                      >
                        <option value="">{brand ? 'انتخاب مدل...' : 'ابتدا برند'}</option>
                        {availableModels.map((m) => (
                          <option key={m.id} value={m.id}>{m.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Part Name / Code */}
                  <div>
                    <label className="text-xs font-bold text-slate-600 dark:text-zinc-300 block mb-1.5 flex items-center gap-1.5">
                      <Wrench className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                      <span>نام قطعه یا کد فنی <span className="text-rose-500">*</span></span>
                    </label>
                    <input
                      type="text"
                      required
                      value={partName}
                      onChange={(e) => setPartName(e.target.value)}
                      placeholder="مثال: لنت جلو تیگو ۵ یا کد فنی..."
                      className="w-full bg-slate-100/80 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-3.5 text-xs font-bold text-slate-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  {/* Phone number */}
                  <div>
                    <label className="text-xs font-bold text-slate-600 dark:text-zinc-300 block mb-1.5 flex items-center gap-1.5">
                      <PhoneCall className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                      <span>شماره موبایل جهت پیامک / تماس <span className="text-rose-500">*</span></span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                      dir="ltr"
                      className="w-full bg-slate-100/80 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-3.5 text-xs font-bold text-slate-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-left font-mono"
                    />
                  </div>

                  {/* Inquiry Type Radio */}
                  <div className="pt-2">
                    <span className="text-xs font-bold text-slate-500 dark:text-zinc-400 block mb-2">نوع درخواست:</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setInquiryType('price_and_stock')}
                        className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                          inquiryType === 'price_and_stock'
                            ? 'border-emerald-600 bg-emerald-700/10 text-emerald-700 dark:text-emerald-400'
                            : 'border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400'
                        }`}
                      >
                        قیمت و موجودی
                      </button>
                      <button
                        type="button"
                        onClick={() => setInquiryType('technical_consult')}
                        className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                          inquiryType === 'technical_consult'
                            ? 'border-emerald-600 bg-emerald-700/10 text-emerald-700 dark:text-emerald-400'
                            : 'border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400'
                        }`}
                      >
                        مشاوره فنی تطبیق قطعه
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-4 bg-gradient-to-r from-emerald-800 via-emerald-700 to-green-800 hover:from-emerald-700 hover:to-green-700 text-white font-black text-sm py-4 px-6 rounded-2xl shadow-lg shadow-emerald-900/25 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>ارسال فوری درخواست استعلام</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-4 text-[11px] text-slate-400 dark:text-zinc-500 pt-2 font-medium">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      پاسخ فوری ۵ دقیقه‌ای
                    </span>
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                      تضمین اصالت قیمت
                    </span>
                  </div>
                </form>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">درخواست شما با موفقیت ثبت شد</h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mb-6 leading-relaxed max-w-sm mx-auto">
                  کارشناسان بخش پشتیبانی مستر یدکی ظرف ۵ دقیقه آینده، قیمت روز و وضعیت موجودی قطعه را از طریق SMS ارسال می‌کنند.
                </p>
                <button
                  onClick={handleReset}
                  className="bg-slate-900 dark:bg-zinc-800 hover:bg-slate-800 dark:hover:bg-zinc-700 text-white font-bold text-xs py-3 px-8 rounded-2xl transition-all"
                >
                  متوجه شدم
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
