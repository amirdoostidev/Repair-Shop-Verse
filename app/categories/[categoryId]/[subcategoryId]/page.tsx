'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import AdvancedSearch from '@/components/AdvancedSearch';
import { getCategoryById, getSubcategoryById, getProductsBySubcategory } from '@/lib/data';
import { ChevronLeft, Layers, Filter, Wrench, Car, Zap, Disc, Cog, CheckCircle2, ArrowUpDown, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface SubcategoryPageProps {
  params: Promise<{
    categoryId: string;
    subcategoryId: string;
  }>;
}

export default function SubcategoryPage({ params }: SubcategoryPageProps) {
  const resolvedParams = use(params);
  const category = getCategoryById(resolvedParams.categoryId);
  const subcategory = getSubcategoryById(resolvedParams.categoryId, resolvedParams.subcategoryId);

  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');

  if (!category || !subcategory) {
    notFound();
  }

  const subProducts = getProductsBySubcategory(category.id, subcategory.id);

  // Sort subproducts
  const sortedProducts = [...subProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0d] text-slate-900 dark:text-zinc-100 flex flex-col font-sans">
      <Header />

      {/* Hero Header */}
      <section className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-10 pb-24 px-4 overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.18),transparent_50%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium flex-wrap">
            <Link href="/" className="hover:text-orange-400 transition-colors">خانه</Link>
            <ChevronLeft className="w-3.5 h-3.5" />
            <Link href="/categories" className="hover:text-orange-400 transition-colors">دسته‌بندی‌ها</Link>
            <ChevronLeft className="w-3.5 h-3.5" />
            <Link href={`/categories/${category.id}`} className="hover:text-orange-400 transition-colors">{category.name}</Link>
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="text-orange-400 font-bold">{subcategory.name}</span>
          </nav>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Link
                  href={`/categories/${category.id}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-orange-400 hover:text-orange-300 text-xs font-bold transition-colors border border-slate-700"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span>بازگشت به {category.name}</span>
                </Link>
              </div>

              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                {subcategory.name} ({category.name})
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm mt-1 font-medium">
                تامین قطعات فابریک و شرکتی با شناسه رهگیری و تضمین بهترین قیمت بازار
              </p>
            </div>

            <div className="flex items-center gap-3 bg-slate-800/80 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-slate-700 text-xs font-bold text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>موجودی این بخش: {subProducts.length} قطعه</span>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Advanced Search bar */}
      <div className="px-4">
        <AdvancedSearch />
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-12 flex-1 w-full">
        {/* Sibling Subcategories Navigation Quick Strip */}
        <div className="mb-10 bg-white dark:bg-[#121216] rounded-3xl border-2 border-emerald-600/60 dark:border-emerald-500/60 p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3 mb-3">
            <span className="text-xs font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>سایر زیرمجموعه‌های {category.name}:</span>
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {category.subcategories?.map((sub) => {
              const isActive = sub.id === subcategory.id;
              return (
                <Link
                  key={sub.id}
                  href={`/categories/${category.id}/${sub.id}`}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-800 to-green-800 text-white shadow-md shadow-emerald-900/20'
                      : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-300 hover:bg-slate-200 dark:hover:bg-zinc-800 border border-slate-200/60 dark:border-zinc-800'
                  }`}
                >
                  {sub.name}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Toolbar & Sort Options */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-200 dark:border-zinc-800">
          <div>
            <h2 className="font-extrabold text-lg text-slate-900 dark:text-white">
              قطعات {subcategory.name}
            </h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">
              نمایش {sortedProducts.length} قطعه اختصاصی
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs font-bold text-slate-500 dark:text-zinc-400 shrink-0 flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5 text-orange-500" />
              مرتب‌سازی:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white dark:bg-[#121216] border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="default">پیش‌فرض (محبوب‌ترین)</option>
              <option value="price-asc">ارزان‌ترین</option>
              <option value="price-desc">گران‌ترین</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-[#121216] rounded-3xl border border-slate-200 dark:border-zinc-800 p-12 text-center my-8">
            <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-4">
              <Filter className="w-8 h-8" />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-2">هنوز قطعه‌ای در این زیرمجموعه قرار داده نشده است</h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mb-6 font-medium">
              می‌توانید درخواست استعلام قیمت فوری را ثبت فرمایید تا همکاران ما قطعه مدنظرتان را موجود کنند.
            </p>
            <Link
              href={`/categories/${category.id}`}
              className="px-6 py-2.5 bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md inline-block"
            >
              مشاهده سایر قطعات {category.name}
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
