'use client';

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdvancedSearch from "@/components/AdvancedSearch";
import ArticleSlider from "@/components/ArticleSlider";
import FeatureCards from "@/components/FeatureCards";
import ProductSection from "@/components/ProductSection";
import BestSellersSlider from "@/components/BestSellersSlider";
import { carBrands, carModels, categories } from "@/lib/data";
import Reveal from "@/components/Reveal";
import { ChevronLeft, Wrench, Car, Settings, Zap, Disc, Cog, PhoneCall } from "lucide-react";

const IconMap: Record<string, React.ElementType> = {
  Wrench,
  Car,
  Settings,
  Zap,
  Disc,
  Cog,
};

function CategoryIcon({ name, className }: { name: string, className?: string }) {
  const Icon = IconMap[name] || Car;
  return <Icon className={className} />;
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0a0a0c] text-slate-900 dark:text-zinc-100 transition-colors duration-300">
      <Header />
      
      <main className="flex-1">
        {/* Article Slider (First after Header) */}
        <Reveal>
          <section className="pt-4 md:pt-6 relative z-20">
            <ArticleSlider />
          </section>
        </Reveal>

        {/* Advanced Search (Second, after Article Slider) */}
        <Reveal delay={0.1}>
          <section className="px-4 relative z-20 my-5 md:my-8">
            <AdvancedSearch />
          </section>
        </Reveal>

        {/* Feature Cards (Authenticity, Express Shipping, Contact Us) */}
        <Reveal delay={0.15}>
          <section className="relative z-20">
            <FeatureCards />
          </section>
        </Reveal>

        {/* Categories */}
        <Reveal delay={0.1}>
          <section className="max-w-7xl mx-auto px-4 py-8 md:py-10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl md:text-2xl font-black text-slate-800 dark:text-zinc-100">دسته‌بندی‌ها</h3>
              <Link href="/categories" className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1">
                <span>مشاهده همه</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 md:gap-4">
              {categories.map((cat) => (
                <div key={cat.id} className="bg-white dark:bg-[#121216] p-4.5 rounded-2xl border-2 border-emerald-600/60 dark:border-emerald-500/60 flex flex-col hover:shadow-xl hover:shadow-emerald-950/10 dark:hover:shadow-emerald-900/20 hover:border-emerald-600 dark:hover:border-emerald-400 hover:-translate-y-0.5 transition-all duration-300 group">
                  <Link href={`/categories/${cat.id}`} className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl flex items-center justify-center group-hover:bg-emerald-600/20 group-hover:scale-105 transition-all duration-300 shrink-0 border border-emerald-500/30">
                      <CategoryIcon name={cat.icon} className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                    </div>
                    <h4 className="font-extrabold text-sm text-slate-800 dark:text-zinc-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">{cat.name}</h4>
                  </Link>
                  <ul className="space-y-2 mb-4">
                    {cat.subcategories?.slice(0, 3).map((sub) => (
                      <li key={sub.id}>
                        <Link 
                          href={`/categories/${cat.id}/${sub.id}`} 
                          className="text-xs text-slate-500 dark:text-zinc-400 hover:text-emerald-700 dark:hover:text-emerald-400 flex items-center gap-2 transition-colors group/sub"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 group-hover/sub:bg-emerald-500 transition-colors shrink-0"></span>
                          <span className="leading-snug truncate">{sub.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link 
                    href={`/categories/${cat.id}`}
                    className="mt-auto pt-3 border-t border-emerald-100 dark:border-emerald-900/40 flex items-center justify-between text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 transition-all duration-300"
                  >
                    <span>همه قطعات {cat.name}</span>
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Best Sellers Showcase Slider */}
        <Reveal>
          <BestSellersSlider />
        </Reveal>

        {/* Popular Brands Showcase with Optimized Lightweight Animation */}
        <Reveal>
          <section className="bg-gradient-to-b from-white via-slate-50/50 to-white dark:from-[#0e0e11] dark:via-[#131318] dark:to-[#0e0e11] py-12 border-y border-slate-200/80 dark:border-zinc-800/80 transition-colors duration-300 relative overflow-hidden">
            {/* Background subtle luxury glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-32 bg-emerald-700/5 dark:bg-emerald-700/10 blur-3xl rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
              <div className="text-center mb-8">
                <span className="inline-block text-[11px] font-black uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400 bg-emerald-700/10 border border-emerald-700/20 px-3.5 py-1 rounded-full mb-2">
                  AUTOTRADE LUXURY SELECTION
                </span>
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-zinc-100 tracking-tight">
                  برندهای تحت پوشش و کمپانی‌های معتبر
                </h3>
                <p className="text-xs md:text-sm text-slate-500 dark:text-zinc-400 font-semibold mt-1">
                  تأمین مستقیم قطعات اورجینال از برترین تولیدکنندگان خودرو در چین
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-5 md:gap-8">
                {carBrands.map((brand, index) => (
                  <Link 
                    key={brand.id} 
                    href={`/products?brand=${brand.id}`}
                    className="group"
                  >
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.2, delay: index * 0.03 }}
                      whileHover={{ y: -4, scale: 1.03 }}
                      className="flex flex-col items-center gap-2.5 cursor-pointer"
                    >
                      <div className="w-20 h-20 md:w-24 md:h-24 relative rounded-2xl overflow-hidden bg-white dark:bg-[#16161c] shadow-md border border-slate-200 dark:border-zinc-800/90 p-3 group-hover:border-emerald-600 group-hover:shadow-lg group-hover:shadow-emerald-900/15 transition-all duration-200 flex items-center justify-center">
                        <Image 
                          src={brand.logo} 
                          alt={brand.name} 
                          fill 
                          className="object-cover group-hover:scale-105 transition-transform duration-300 ease-out" 
                          referrerPolicy="no-referrer" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      </div>
                      
                      <div className="text-center">
                        <span className="block text-xs md:text-sm font-black text-slate-700 dark:text-zinc-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors tracking-wide">
                          {brand.name.split(' ')[0]}
                        </span>
                        <span className="block text-[10px] font-mono text-slate-400 dark:text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          {(carModels[brand.id] || []).length} مدل
                        </span>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* Products Section with Filters */}
        <Reveal>
          <ProductSection />
        </Reveal>

        {/* Promotional Banner */}
        <Reveal delay={0.1}>
          <section className="max-w-7xl mx-auto px-4 pb-16">
            <div className="bg-gradient-to-r from-emerald-950 via-zinc-900 to-green-950 dark:from-zinc-900 dark:via-[#121815] dark:to-emerald-950 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-2xl shadow-emerald-950/20 border border-emerald-700/30">
              <div className="absolute -left-24 -bottom-24 w-72 h-72 bg-emerald-600/10 rounded-full blur-3xl"></div>
              <div className="absolute -right-12 -top-12 w-64 h-64 bg-green-500/10 rounded-full blur-3xl"></div>
              
              <div className="relative z-10 text-white max-w-lg">
                <span className="inline-block bg-emerald-700/20 backdrop-blur-md text-emerald-300 border border-emerald-600/30 text-xs font-bold px-3.5 py-1.5 rounded-full mb-4">
                  مشاوره تخصصی و رایگان
                </span>
                <h3 className="text-3xl md:text-4xl font-black mb-4 leading-tight">پشتیبانی تخصصی قطعات خودروهای چینی</h3>
                <p className="text-zinc-300 mb-8 text-base md:text-lg opacity-90 leading-relaxed font-medium">
                  برای اطمینان از مطابقت و خرید قطعه مناسب خودروی خود (چری، ام وی ام، جک، لیفان و جیلی) با کارشناسان فنی ما تماس بگیرید.
                </p>
                <button 
                  onClick={() => alert('تماس با واحد مشاوره: ۰۲۱-۸۸۸۸۸۸۸۸')}
                  className="bg-white/10 hover:bg-emerald-700 text-white border border-white/20 hover:border-emerald-600 text-sm font-bold py-3 px-6 rounded-2xl backdrop-blur-md active:scale-95 transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-emerald-900/20 flex items-center gap-2.5 group self-start"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-400 group-hover:text-white transition-colors" />
                  <span>تماس با کارشناسان</span>
                </button>
              </div>
              <div className="relative z-10 w-full md:w-2/5 aspect-[4/3] rounded-[2rem] overflow-hidden border border-white/20 dark:border-zinc-700/80 shadow-2xl group">
                <Image
                  src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=800&auto=format&fit=crop"
                  alt="مشاوره رایگان لوازم یدکی"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/30 to-transparent flex items-end p-6">
                  <div className="text-white">
                    <p className="text-sm font-bold">پاسخگویی سریع</p>
                    <p className="text-xs text-zinc-300 opacity-90">شنبه تا چهارشنبه ۸ الی ۲۰</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

      </main>

      <Footer />
    </div>
  );
}
