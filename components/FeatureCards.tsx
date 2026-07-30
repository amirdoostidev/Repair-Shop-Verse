'use client';

import { ShieldCheck, Truck, PhoneCall, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function FeatureCards() {
  return (
    <div className="max-w-5xl mx-auto px-4 my-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 md:gap-4">
        
        {/* Card 1: Authentic Guarantee */}
        <div className="bg-white/90 dark:bg-[#121216]/90 backdrop-blur-sm border border-slate-200/90 dark:border-zinc-800/90 px-4 py-2.5 rounded-full shadow-sm hover:shadow-md hover:shadow-emerald-700/10 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-3 group">
          <div className="w-8.5 h-8.5 rounded-full bg-emerald-700/10 dark:bg-emerald-700/20 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 border border-emerald-700/20">
            <ShieldCheck className="w-4.5 h-4.5 text-emerald-700 dark:text-emerald-400" />
          </div>
          <div className="overflow-hidden">
            <h4 className="font-extrabold text-xs text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors truncate">
              ضمانت اصالت کالا
            </h4>
            <p className="text-[10px] md:text-[11px] text-slate-500 dark:text-zinc-400 font-semibold truncate">
              تضمین ۱۰۰٪ قطعات اورجینال
            </p>
          </div>
        </div>

        {/* Card 2: Express Shipping */}
        <div className="bg-white/90 dark:bg-[#121216]/90 backdrop-blur-sm border border-slate-200/90 dark:border-zinc-800/90 px-4 py-2.5 rounded-full shadow-sm hover:shadow-md hover:shadow-emerald-600/10 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-3 group">
          <div className="w-8.5 h-8.5 rounded-full bg-emerald-600/10 dark:bg-emerald-600/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 border border-emerald-600/20">
            <Truck className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="overflow-hidden">
            <h4 className="font-extrabold text-xs text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
              ارسال سریع کشوری
            </h4>
            <p className="text-[10px] md:text-[11px] text-slate-500 dark:text-zinc-400 font-semibold truncate">
              ارسال با پست و تیپاکس
            </p>
          </div>
        </div>

        {/* Card 3: Contact & Support */}
        <Link 
          href="/contact" 
          className="bg-white/90 dark:bg-[#121216]/90 backdrop-blur-sm border border-slate-200/90 dark:border-zinc-800/90 px-4 py-2.5 rounded-full shadow-sm hover:shadow-md hover:shadow-emerald-500/10 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-3 group"
        >
          <div className="w-8.5 h-8.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 border border-emerald-500/20">
            <PhoneCall className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="overflow-hidden">
            <h4 className="font-extrabold text-xs text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
              پشتیبانی و تماس با ما
            </h4>
            <p className="text-[10px] md:text-[11px] text-slate-500 dark:text-zinc-400 font-semibold truncate">
              مشاوره تخصصی رایگان
            </p>
          </div>
        </Link>

      </div>
    </div>
  );
}
