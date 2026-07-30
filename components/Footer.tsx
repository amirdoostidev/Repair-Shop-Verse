'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Instagram, Send, Car, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 text-zinc-300 mt-16 pt-6 border-t border-zinc-800/80 relative">
      {/* Top Bar with Back To Top Button at the VERY start of footer */}
      <div className="max-w-7xl mx-auto px-4 mb-6 pb-6 border-b border-zinc-800/60 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-zinc-400 hover:text-emerald-400 transition-colors cursor-default">
            فروشگاه تخصصی لوازم یدکی چین
          </span>
        </div>
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 text-xs font-bold text-zinc-200 hover:text-white bg-zinc-900/90 hover:bg-emerald-700 px-4 py-2 rounded-full border border-zinc-800 hover:border-emerald-600 transition-all duration-300 shadow-lg group active:scale-95 cursor-pointer"
        >
          <span>بازگشت به بالای صفحه</span>
          <ArrowUp className="w-4 h-4 text-emerald-400 group-hover:text-white group-hover:-translate-y-0.5 transition-all" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-zinc-800/80">
        
        {/* About */}
        <div>
          <div className="flex items-center gap-3 mb-5 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-tr from-emerald-800 via-emerald-700 to-green-800 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-900/25 group-hover:scale-105 transition-transform">
              <Car className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-black text-xl text-white tracking-tight group-hover:text-emerald-400 transition-colors">یدکی چین</h2>
          </div>
          <p className="text-xs leading-relaxed text-zinc-400 hover:text-emerald-300 transition-colors mb-5">
            فروشگاه اینترنتی یدکی چین، بررسی، انتخاب و خرید آنلاین قطعات و لوازم یدکی خودروهای چینی شامل ام وی ام، چری، جک، لیفان و جیلی با ضمانت اصالت کالا و ارسال سریع.
          </p>
          <div className="flex gap-3">
            <a href="#" className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-emerald-700 hover:border-emerald-700 hover:text-white transition-all">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-emerald-700 hover:border-emerald-700 hover:text-white transition-all">
              <Send className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-extrabold text-sm text-white mb-4">دسترسی سریع</h3>
          <ul className="space-y-3 text-xs">
            <li><Link href="#" className="hover:text-emerald-400 text-zinc-400 transition-colors">درباره ما</Link></li>
            <li><Link href="#" className="hover:text-emerald-400 text-zinc-400 transition-colors">تماس با ما</Link></li>
            <li><Link href="#" className="hover:text-emerald-400 text-zinc-400 transition-colors">قوانین و مقررات</Link></li>
            <li><Link href="#" className="hover:text-emerald-400 text-zinc-400 transition-colors">سوالات متداول</Link></li>
            <li><Link href="#" className="hover:text-emerald-400 text-zinc-400 transition-colors">پیگیری سفارشات</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-extrabold text-sm text-white mb-4">دسته‌بندی‌های اصلی</h3>
          <ul className="space-y-3 text-xs">
            <li><Link href="#" className="hover:text-emerald-400 text-zinc-400 transition-colors">لوازم یدکی چری</Link></li>
            <li><Link href="#" className="hover:text-emerald-400 text-zinc-400 transition-colors">لوازم یدکی جک</Link></li>
            <li><Link href="#" className="hover:text-emerald-400 text-zinc-400 transition-colors">لوازم یدکی لیفان</Link></li>
            <li><Link href="#" className="hover:text-emerald-400 text-zinc-400 transition-colors">لوازم یدکی ام وی ام</Link></li>
            <li><Link href="#" className="hover:text-emerald-400 text-zinc-400 transition-colors">لوازم یدکی جیلی</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-extrabold text-sm text-white mb-4">ارتباط با ما</h3>
          <ul className="space-y-3 text-xs">
            <li className="flex items-start gap-2.5 group cursor-pointer">
              <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <span className="leading-relaxed text-zinc-400 group-hover:text-emerald-400 transition-colors">تهران، خیابان امیرکبیر، کوچه ناظم الاطباء، پاساژ سبحان، پلاک ۱۲</span>
            </li>
            <li className="flex items-center gap-2.5 group cursor-pointer">
              <Phone className="w-4 h-4 text-emerald-500 shrink-0 group-hover:scale-110 transition-transform" />
              <span dir="ltr" className="text-zinc-400 group-hover:text-emerald-400 transition-colors">۰۲۱ - ۱۲۳۴۵۶۷۸</span>
            </li>
            <li className="flex items-center gap-2.5 group cursor-pointer">
              <Mail className="w-4 h-4 text-emerald-500 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="text-zinc-400 group-hover:text-emerald-400 transition-colors">info@yadakichin.ir</span>
            </li>
          </ul>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="bg-[#070709] py-4 px-4 text-xs text-zinc-500 text-center max-w-7xl mx-auto">
        <p className="hover:text-emerald-400 transition-colors cursor-default">تمامی حقوق این سایت متعلق به فروشگاه یدکی چین می‌باشد.</p>
      </div>
    </footer>
  );
}
