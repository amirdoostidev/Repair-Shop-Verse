'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Smartphone, ShieldCheck, ArrowRight, CheckCircle2, AlertCircle, RefreshCw, Sparkles, User, Car } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPage() {
  const router = useRouter();
  const { user, loginWithPhone } = useAuth();

  const [step, setStep] = useState<'phone' | 'otp' | 'success'>('phone');
  const [phone, setPhone] = useState('09123456789');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timer, setTimer] = useState(120);
  const [demoOtpHint, setDemoOtpHint] = useState('1234');

  // If already logged in, redirect user to profile
  useEffect(() => {
    if (user?.isLoggedIn && step !== 'success') {
      // User can still re-authenticate or go to profile
    }
  }, [user, step]);

  // OTP Countdown timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === 'otp' && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const toEnglishDigits = (str: string) => {
    return str
      .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d).toString())
      .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d).toString());
  };

  const handlePhoneChange = (val: string) => {
    const cleaned = toEnglishDigits(val).replace(/\D/g, '');
    if (cleaned.length <= 11) {
      setPhone(cleaned);
      setError('');
    }
  };

  const handleOtpChange = (val: string) => {
    const cleaned = toEnglishDigits(val).replace(/\D/g, '');
    if (cleaned.length <= 4) {
      setOtpCode(cleaned);
      setError('');
    }
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanPhone = toEnglishDigits(phone).trim();
    if (!cleanPhone || !/^09\d{9}$/.test(cleanPhone)) {
      setError('لطفاً یک شماره موبایل معتبر ۱۱ رقمی (مانند ۰۹۱۲۳۴۵۶۷۸۹) وارد کنید.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      // Generate a random 4-digit code for realism
      const generatedCode = Math.floor(1000 + Math.random() * 9000).toString();
      setDemoOtpHint(generatedCode);
      setTimer(120);
      setStep('otp');
    }, 700);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanOtp = toEnglishDigits(otpCode).trim();
    if (cleanOtp !== demoOtpHint && cleanOtp !== '1234') {
      setError('کد وارد شده اشتباه است. (کد تست: ' + demoOtpHint + ')');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      loginWithPhone(phone, firstName || 'امیرحسین', lastName || 'احمدی');
      setStep('success');

      // Redirect to profile after 1.5 seconds
      setTimeout(() => {
        router.push('/profile');
      }, 1500);
    }, 800);
  };

  const handleResendOtp = () => {
    if (timer > 0) return;
    const generatedCode = Math.floor(1000 + Math.random() * 9000).toString();
    setDemoOtpHint(generatedCode);
    setTimer(120);
    setError('');
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0a0a0c] text-slate-900 dark:text-zinc-100 font-sans selection:bg-orange-500 selection:text-white transition-colors duration-300">
      <Header />

      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-orange-500/10 dark:bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-amber-500/10 dark:bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-md relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="bg-white/80 dark:bg-[#121218]/80 backdrop-blur-2xl border border-slate-200/80 dark:border-zinc-800/80 rounded-[2.5rem] p-6 sm:p-8 shadow-2xl shadow-slate-900/10 dark:shadow-black/60 relative overflow-hidden"
          >
            {/* Top Brand Tag */}
            <div className="flex justify-center mb-6">
              <Link href="/" className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-orange-500/10 dark:bg-orange-500/20 border border-orange-500/20 backdrop-blur-md text-orange-600 dark:text-orange-400 font-bold text-xs">
                <Car className="w-4 h-4" />
                <span>فروشگاه مستر یدکی</span>
              </Link>
            </div>

            <AnimatePresence mode="wait">
              {step === 'phone' && (
                <motion.div
                  key="step-phone"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="text-center mb-6">
                    <h1 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-zinc-100 mb-2">
                      ورود یا ثبت‌نام
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
                      برای ادامه خرید و مشاهده سفارشات، شماره موبایل خود را وارد کنید.
                    </p>
                  </div>

                  {error && (
                    <div className="mb-4 p-3.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 rounded-2xl text-xs text-rose-600 dark:text-rose-400 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <form onSubmit={handleSendOtp} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-zinc-400 mb-2">
                        شماره موبایل
                      </label>
                      <div className="relative">
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => handlePhoneChange(e.target.value)}
                          placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                          dir="ltr"
                          inputMode="numeric"
                          className="w-full bg-slate-100/70 dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800 text-slate-800 dark:text-zinc-100 text-left font-bold text-base py-3.5 px-4 pr-11 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 dark:focus:border-orange-500 transition-all"
                        />
                        <Smartphone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-zinc-500" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 dark:text-zinc-400 mb-1.5">
                          نام (اختیاری)
                        </label>
                        <input
                          type="text"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="امیرحسین"
                          className="w-full bg-slate-100/70 dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800 text-slate-800 dark:text-zinc-100 font-medium text-xs py-2.5 px-3 rounded-xl focus:outline-none focus:border-orange-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 dark:text-zinc-400 mb-1.5">
                          نام خانوادگی (اختیاری)
                        </label>
                        <input
                          type="text"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="احمدی"
                          className="w-full bg-slate-100/70 dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800 text-slate-800 dark:text-zinc-100 font-medium text-xs py-2.5 px-3 rounded-xl focus:outline-none focus:border-orange-500"
                        />
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-2 bg-gradient-to-r from-orange-700 via-amber-700 to-orange-700 dark:from-orange-600 dark:via-amber-600 dark:to-orange-600 hover:from-orange-800 hover:to-amber-800 dark:hover:from-orange-500 dark:hover:to-amber-500 text-white font-extrabold text-sm py-4 px-6 rounded-2xl shadow-lg shadow-orange-700/25 dark:shadow-orange-600/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <RefreshCw className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          <span>دریافت کد تایید</span>
                          <ArrowRight className="w-4 h-4 rotate-180" />
                        </>
                      )}
                    </motion.button>
                  </form>

                  <p className="text-[11px] text-slate-400 dark:text-zinc-500 text-center mt-6">
                    ورود شما به معنای پذیرش{' '}
                    <a href="#" className="text-orange-500 hover:underline">
                      قوانین و مقررات
                    </a>{' '}
                    مستر یدکی است.
                  </p>
                </motion.div>
              )}

              {step === 'otp' && (
                <motion.div
                  key="step-otp"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-orange-500/10 dark:bg-orange-500/20 text-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-orange-500/20">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <h1 className="text-xl font-black text-slate-800 dark:text-zinc-100 mb-1">
                      کد تایید را وارد کنید
                    </h1>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">
                      کد تایید برای شماره <span className="font-bold font-mono text-slate-800 dark:text-zinc-200">{phone}</span> ارسال شد.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStep('phone')}
                      className="text-xs font-bold text-orange-500 hover:underline mt-1.5 inline-block"
                    >
                      ویرایش شماره
                    </button>
                  </div>

                  {/* Demo OTP Banner with Click-to-Fill */}
                  <div
                    onClick={() => {
                      setOtpCode(demoOtpHint);
                      setError('');
                    }}
                    className="mb-5 p-3.5 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-2xl text-center backdrop-blur-md cursor-pointer transition-all active:scale-95 group"
                    title="جهت جایگذاری خودکار کلیک کنید"
                  >
                    <div className="text-[11px] font-bold text-amber-600 dark:text-amber-400 flex items-center justify-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 group-hover:rotate-12 transition-transform" />
                      <span>کد پیامک‌شده (تست - جهت درج کلیک کنید):</span>
                      <span className="font-mono text-base font-black px-2.5 py-0.5 bg-amber-500/20 rounded-lg tracking-widest text-amber-700 dark:text-amber-300 border border-amber-500/30">
                        {demoOtpHint}
                      </span>
                    </div>
                  </div>

                  {error && (
                    <div className="mb-4 p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 rounded-2xl text-xs text-rose-600 dark:text-rose-400 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <form onSubmit={handleVerifyOtp} className="space-y-5">
                    {/* 4-Box Visual OTP Input */}
                    <div className="relative my-2">
                      <input
                        type="tel"
                        maxLength={4}
                        value={otpCode}
                        onChange={(e) => handleOtpChange(e.target.value)}
                        autoFocus
                        inputMode="numeric"
                        className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer"
                      />
                      <div className="flex items-center justify-center gap-3" dir="ltr">
                        {[0, 1, 2, 3].map((index) => {
                          const digit = otpCode[index] || '';
                          const isFocused = otpCode.length === index || (otpCode.length === 4 && index === 3);
                          return (
                            <div
                              key={index}
                              className={`w-14 h-16 rounded-2xl border-2 flex items-center justify-center text-2xl font-black font-mono transition-all duration-200 ${
                                isFocused
                                  ? 'border-orange-500 bg-orange-500/10 shadow-lg shadow-orange-500/20 text-orange-500 scale-105'
                                  : digit
                                  ? 'border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-800 dark:text-zinc-100 shadow-sm'
                                  : 'border-slate-200 dark:border-zinc-800 bg-slate-100/60 dark:bg-zinc-900/60 text-slate-400'
                              }`}
                            >
                              {digit ? digit : (otpCode.length === index ? <span className="animate-pulse text-orange-500 font-normal">|</span> : '•')}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400 px-1">
                      <span>زمان باقی‌مانده:</span>
                      {timer > 0 ? (
                        <span className="font-mono font-bold text-orange-500">{formatTimer(timer)}</span>
                      ) : (
                        <button
                          type="button"
                          onClick={handleResendOtp}
                          className="font-bold text-orange-500 hover:underline flex items-center gap-1"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>ارسال مجدد کد</span>
                        </button>
                      )}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={isSubmitting || !otpCode}
                      className="w-full bg-gradient-to-r from-orange-700 via-amber-700 to-orange-700 dark:from-orange-600 dark:via-amber-600 dark:to-orange-600 hover:from-orange-800 hover:to-amber-800 dark:hover:from-orange-500 dark:hover:to-amber-500 text-white font-extrabold text-sm py-4 px-6 rounded-2xl shadow-lg shadow-orange-700/25 dark:shadow-orange-600/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <RefreshCw className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          <CheckCircle2 className="w-5 h-5" />
                          <span>تایید و ورود به حساب</span>
                        </>
                      )}
                    </motion.button>
                  </form>
                </motion.div>
              )}

              {step === 'success' && (
                <motion.div
                  key="step-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6"
                >
                  <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-emerald-500/20 shadow-xl">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h2 className="text-xl font-black text-slate-800 dark:text-zinc-100 mb-2">
                    ورود موفقیت‌آمیز بود!
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-zinc-400">
                    در حال انتقال به صفحه پروفایل کاربر...
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
