'use client';

import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AdvancedSearch from '@/components/AdvancedSearch';
import { categories, products, formatPrice } from '@/lib/data';
import { Layers, ChevronLeft, Wrench, Car, Zap, Disc, Cog, ArrowLeft, PackageCheck, Sparkles, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

const categoryIcons: Record<string, React.ElementType> = {
  engine: Wrench,
  body: Car,
  suspension: Cog,
  electrical: Zap,
  consumable: Disc,
  transmission: Cog,
};

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0d] text-slate-900 dark:text-zinc-100 flex flex-col font-sans">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-12 pb-28 px-4 overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.15),transparent_50%)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <Link href="/" className="hover:text-orange-400 transition-colors">خانه</Link>
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="text-orange-400 font-bold">دسته‌بندی‌های لوازم یدکی</span>
          </div>

          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-4xl font-black mb-4 tracking-tight"
          >
            دسته‌بندی جامع قطعات و لوازم یدکی خودروهای چینی
          </motion.h1>
          <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto font-medium leading-relaxed mb-8">
            دسترسی سریع به قطعات اصلی موتوری، بدنه، تعلیق، برقی، گیربکس و مصرفی با امکان استعلام قیمت و جستجوی فیلتردار
          </p>
        </div>
      </section>

      {/* Embedded Advanced Search Filter */}
      <div className="px-4">
        <AdvancedSearch />
      </div>

      {/* Main Categories & Subcategories Section */}
      <main className="max-w-7xl mx-auto px-4 py-16 flex-1 w-full">
        <div className="flex items-center justify-between mb-10 pb-4 border-b border-slate-200 dark:border-zinc-800">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
              <Layers className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              <span>همه مجموعه‌ها و زیرمجموعه‌ها</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 font-medium">
              دسته‌بندی مورد نظر خود را انتخاب کنید تا زیرمجموعه‌ها و قطعات مربوطه را مشاهده کنید
            </p>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-bold border border-emerald-500/20">
            <PackageCheck className="w-4 h-4" />
            {categories.length} مجموعه اصلی
          </span>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, index) => {
            const Icon = categoryIcons[cat.id] || Wrench;
            const categoryProducts = products.filter((p) => p.categoryId === cat.id);

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.08 }}
                className="bg-white dark:bg-[#121216] rounded-[2.2rem] border-2 border-emerald-600/60 dark:border-emerald-500/60 p-6 shadow-sm hover:shadow-xl hover:shadow-emerald-950/10 dark:hover:shadow-emerald-900/20 hover:border-emerald-600 dark:hover:border-emerald-400 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <Link href={`/categories/${cat.id}`} className="font-extrabold text-base text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">
                          {cat.name}
                        </Link>
                        <span className="block text-[11px] text-slate-400 dark:text-zinc-500 font-bold mt-0.5">
                          {categoryProducts.length} قطعه آماده تحویل
                        </span>
                      </div>
                    </div>

                    <Link
                      href={`/categories/${cat.id}`}
                      className="p-2.5 rounded-2xl bg-slate-100 dark:bg-zinc-800 text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                      title="مشاهده همه زیرمجموعه‌ها"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </Link>
                  </div>

                  {/* Subcategories List */}
                  <div className="space-y-2 mb-6">
                    <span className="text-[11px] font-bold text-slate-400 dark:text-zinc-500 block mb-2">
                      زیرمجموعه‌های اختصاصی:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.subcategories?.map((sub) => {
                        const subProducts = categoryProducts.filter((p) => p.subcategoryId === sub.id);
                        return (
                          <Link
                            key={sub.id}
                            href={`/categories/${cat.id}/${sub.id}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100/90 dark:bg-zinc-900 hover:bg-emerald-500/10 dark:hover:bg-emerald-500/15 hover:text-emerald-700 dark:hover:text-emerald-400 text-slate-700 dark:text-zinc-300 text-xs font-bold transition-all border border-emerald-600/30 dark:border-emerald-500/30 hover:border-emerald-600 dark:hover:border-emerald-400"
                          >
                            <span>{sub.name}</span>
                            {subProducts.length > 0 && (
                              <span className="text-[10px] bg-slate-200 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 px-1.5 py-0.2 rounded-full">
                                {subProducts.length}
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Card Footer Action */}
                <Link
                  href={`/categories/${cat.id}`}
                  className="w-full mt-2 py-3 px-4 rounded-2xl bg-slate-100 dark:bg-zinc-900 group-hover:bg-gradient-to-r group-hover:from-emerald-800 group-hover:to-green-800 text-slate-700 dark:text-zinc-300 group-hover:text-white font-extrabold text-xs transition-all duration-300 flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>ورود به مجموعه {cat.name}</span>
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 to-zinc-900 border border-slate-800 rounded-[2.5rem] p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg mb-1">قطعه مورد نظرتان را پیدا نکردید؟</h3>
              <p className="text-xs text-slate-400 font-medium">
                کارشناسان فنی ما قطعه کمیاب خودروی شما را مستقیماً از انبار مرکزی استعلام و تامین می‌کنند.
              </p>
            </div>
          </div>
          <Link
            href="/products"
            className="shrink-0 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-orange-700 to-amber-700 hover:from-orange-800 hover:to-amber-800 text-white font-bold text-xs transition-all shadow-lg shadow-orange-700/25 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>مشاهده همه محصولات + فیلتر پیشرفته</span>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
