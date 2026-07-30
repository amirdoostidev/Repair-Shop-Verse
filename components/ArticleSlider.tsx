'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Clock, ChevronRight, ChevronLeft, Sparkles, ArrowLeft } from 'lucide-react';

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  image: string;
  date: string;
}

const articles: Article[] = [
  {
    id: '1',
    title: 'راهنمای جامع تشخیص قطعات اصلی ام وی ام و چری از نمونه‌های تقلبی',
    excerpt: 'با افزایش قطعات طرح و فیک در بازار، آشنایی با علائم حک شده، هولوگرام اصلی و بسته‌بندی شرکتی برای سلامت موتور خودروی شما حیاتی است.',
    category: 'آموزشی و فنی',
    readTime: '۵ دقیقه',
    date: '۵ مرداد ۱۴۰۵',
    image: 'https://picsum.photos/seed/car-parts-1/800/600',
  },
  {
    id: '2',
    title: 'زمان‌بندی طلایی تعویض تسمه تایم و لنت ترمز در خودروهای جک و لیفان',
    excerpt: 'بررسی دقیق کیلومتر تعویض قطعات مصرفی و علائم خرابی زودرس جلوبندی که مانع خسارات سنگین چند ده میلیونی به گیربکس و موتور می‌شود.',
    category: 'نگهداری خودرو',
    readTime: '۴ دقیقه',
    date: '۲ مرداد ۱۴۰۵',
    image: 'https://picsum.photos/seed/car-engine-2/800/600',
  },
  {
    id: '3',
    title: 'بررسی کامل سیستم تعلیق و جلوبندی جیلی سواری و شاسی‌بلند',
    excerpt: 'چگونه نرمی فرمان و پایداری سیستم تعلیق خودروی جیلی را با انتخاب صحیح بوش‌ها و طبق‌های اورجینال حفظ کنیم؟ نکات کلیدی کارشناسان.',
    category: 'تحلیل تخصصی',
    readTime: '۶ دقیقه',
    date: '۲۸ تیر ۱۴۰۵',
    image: 'https://picsum.photos/seed/car-suspension-3/800/600',
  },
];

export default function ArticleSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const [direction, setDirection] = useState<number>(1); // 1 = next (left-to-right), -1 = prev

  // Auto slide from left to right smoothly
  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % articles.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + articles.length) % articles.length);
  };

  useEffect(() => {
    if (!isHovered) {
      autoPlayRef.current = setInterval(() => {
        nextSlide();
      }, 3200);
    }
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isHovered]);

  return (
    <div 
      className="max-w-7xl mx-auto px-4 my-4 md:my-6"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="bg-gradient-to-r from-slate-900 via-zinc-900 to-slate-950 dark:from-[#111116] dark:via-[#16161d] dark:to-[#0f0f13] border border-slate-800/80 dark:border-zinc-800/90 rounded-2xl md:rounded-3xl p-4 md:p-5 shadow-xl relative overflow-hidden">
        
        {/* Decorative background glow */}
        <div className="absolute top-0 left-0 w-60 h-60 bg-emerald-700/15 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-60 h-60 bg-green-600/10 rounded-full blur-2xl pointer-events-none"></div>

        {/* Header section */}
        <div className="flex items-center justify-between mb-3.5 relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-emerald-700/20 text-emerald-400 border border-emerald-600/30 flex items-center justify-center shadow-md">
              <BookOpen className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] md:text-xs font-extrabold text-emerald-400 uppercase tracking-wide">مجله تخصصی یدکی چین</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              </div>
              <h3 className="text-base md:text-lg font-black text-white">آخرین مقالات و راهنماهای فنی</h3>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={prevSlide}
              aria-label="مقاله قبلی"
              className="p-1.5 md:p-2 rounded-xl bg-white/10 hover:bg-emerald-700 text-white border border-white/15 hover:border-emerald-600 transition-all duration-300 active:scale-90"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="مقاله بعدی"
              className="p-1.5 md:p-2 rounded-xl bg-white/10 hover:bg-emerald-700 text-white border border-white/15 hover:border-emerald-600 transition-all duration-300 active:scale-90"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Article Cards - Lightweight Fast Transition for All Devices */}
        <div className="relative z-10 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={articles[currentIndex].id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: "linear" }}
              className="bg-white/5 backdrop-blur-md rounded-xl md:rounded-2xl p-3.5 md:p-4 border border-white/10 hover:border-emerald-700/40 transition-all group"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                {/* Image */}
                <div className="md:col-span-4 relative h-36 md:h-40 rounded-lg md:rounded-xl overflow-hidden border border-white/10 group-hover:shadow-lg transition-all duration-500">
                  <Image
                    src={articles[currentIndex].image}
                    alt={articles[currentIndex].title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <span className="absolute top-2.5 right-2.5 bg-emerald-700 text-white text-[10px] md:text-xs font-black px-2.5 py-0.5 rounded-full shadow-md">
                    {articles[currentIndex].category}
                  </span>
                </div>

                {/* Content */}
                <div className="md:col-span-8 flex flex-col justify-between space-y-2.5">
                  <div>
                    <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-300 mb-1.5">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-emerald-400" />
                        زمان مطالعه: {articles[currentIndex].readTime}
                      </span>
                      <span>•</span>
                      <span>{articles[currentIndex].date}</span>
                    </div>

                    <h4 className="text-sm md:text-base font-black text-white group-hover:text-emerald-400 transition-colors leading-snug mb-1.5">
                      {articles[currentIndex].title}
                    </h4>

                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-medium line-clamp-2">
                      {articles[currentIndex].excerpt}
                    </p>
                  </div>

                  <div className="pt-1 flex items-center justify-between">
                    <button 
                      onClick={() => alert(`مطالعه مقاله: ${articles[currentIndex].title}`)}
                      className="inline-flex items-center gap-1.5 bg-gradient-to-r from-emerald-800 to-green-800 hover:from-emerald-700 hover:to-green-700 text-white text-xs font-bold px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl shadow-md shadow-emerald-900/20 active:scale-95 transition-all"
                    >
                      <span>مطالعه مقاله</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>

                    {/* Pagination indicators */}
                    <div className="flex items-center gap-1.5">
                      {articles.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentIndex(idx)}
                          aria-label={`اسلاید ${idx + 1}`}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            idx === currentIndex ? 'w-5 bg-emerald-500' : 'w-2 bg-white/20 hover:bg-white/40'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
