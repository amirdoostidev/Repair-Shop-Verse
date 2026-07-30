import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Send, ChevronLeft, ShieldCheck, Headphones, MessageSquare } from 'lucide-react';

export const metadata = {
  title: 'تماس با ما | مستر یدکی',
  description: 'ارتباط مستقیم با کارشناسان فروش و پشتیبانی فنی لوازم یدکی خودروهای چینی در فروشگاه مستر یدکی.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0d] text-slate-900 dark:text-zinc-100 flex flex-col font-sans">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-10 flex-1 w-full">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-zinc-400 mb-8 font-medium">
          <Link href="/" className="hover:text-orange-500 transition-colors">خانه</Link>
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="text-orange-600 dark:text-orange-400 font-bold">تماس با ما</span>
        </nav>

        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 text-xs font-black border border-orange-500/20 mb-3">
            <Headphones className="w-4 h-4" />
            پشتیبانی و مشاوره فنی
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white mb-3">
            با کارشناسان مستر یدکی در تماس باشید
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 font-medium leading-relaxed">
            برای استعلام کد فنی قطعات، مشاوره تخصصی قبل از خرید یا پیگیری سفارش با ما ارتباط بگیرید.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-[#121216] p-6 rounded-3xl border border-slate-200/80 dark:border-zinc-800/80 shadow-sm flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center mb-4">
              <Phone className="w-7 h-7" />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-2">تلفن‌های تماس</h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mb-4 font-medium">پاسخگویی در ساعات کاری</p>
            <div className="space-y-1 font-bold text-sm text-slate-800 dark:text-zinc-200" dir="ltr">
              <p>۰۲۱ - ۱۲۳۴۵۶۷۸</p>
              <p>۰۹۱۲ - ۳۴۵۶۷۸۹</p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#121216] p-6 rounded-3xl border border-slate-200/80 dark:border-zinc-800/80 shadow-sm flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
              <MapPin className="w-7 h-7" />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-2">آدرس فروشگاه حضوری</h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mb-4 font-medium">امکان تحویل حضوری مرسوله‌ها</p>
            <p className="text-xs text-slate-700 dark:text-zinc-300 font-bold leading-relaxed">
              تهران، خیابان امیرکبیر، کوچه ناظم‌الاطباء، پاساژ سبحان، پلاک ۱۲
            </p>
          </div>

          <div className="bg-white dark:bg-[#121216] p-6 rounded-3xl border border-slate-200/80 dark:border-zinc-800/80 shadow-sm flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
              <Clock className="w-7 h-7" />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-2">ساعات کاری مجموعه</h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mb-4 font-medium">پشتیبانی آنلاین و تلفنی</p>
            <div className="text-xs text-slate-700 dark:text-zinc-300 font-bold space-y-1">
              <p>شنبه تا چهارشنبه: ۹:۰۰ الی ۱۸:۰۰</p>
              <p>پنج‌شنبه‌ها: ۹:۰۰ الی ۱۴:۰۰</p>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="bg-white dark:bg-[#121216] rounded-3xl border border-slate-200/80 dark:border-zinc-800/80 p-6 sm:p-10 shadow-sm">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-zinc-800">
            <MessageSquare className="w-6 h-6 text-orange-500" />
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">ارسال پیام مستقیم به پشتیبانی</h2>
          </div>

          <form className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-2">نام و نام خانوادگی</label>
              <input
                type="text"
                placeholder="مثال: علی محمدی"
                className="w-full bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-3.5 text-xs font-bold text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-2">شماره تماس (همراه)</label>
              <input
                type="tel"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                className="w-full bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-3.5 text-xs font-bold text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-2">موضوع یا کد فنی قطعه</label>
              <input
                type="text"
                placeholder="مثال: استعلام لنت ترمز جلو تیگو ۵"
                className="w-full bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-3.5 text-xs font-bold text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-2">متن پیام یا توضیحات</label>
              <textarea
                rows={4}
                placeholder="توضیحات خودرو، سال ساخت یا کد VIN قطعه مورد نظر خود را بنویسید..."
                className="w-full bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-3.5 text-xs font-bold text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
              ></textarea>
            </div>

            <div className="sm:col-span-2 flex justify-end">
              <button
                type="button"
                className="px-8 py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-black text-xs rounded-2xl shadow-lg shadow-orange-600/20 active:scale-95 transition-all flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>ارسال پیام</span>
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
