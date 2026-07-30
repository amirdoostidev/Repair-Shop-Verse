'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import AdvancedSearch from '@/components/AdvancedSearch';
import { getCategoryById, getProductsByCategory, categories } from '@/lib/data';
import { ChevronLeft, Layers, Filter, Wrench, Car, Zap, Disc, Cog, ArrowLeft, CheckCircle2, ArrowUpDown, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

const categoryIcons: Record<string, React.ElementType> = {
  engine: Wrench,
  body: Car,
  suspension: Cog,
  electrical: Zap,
  consumable: Disc,
  transmission: Cog,
};

interface CategoryPageProps {
  params: Promise<{
    categoryId: string;
  }>;
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const resolvedParams = use(params);
  const category = getCategoryById(resolvedParams.categoryId);

  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [selectedSubId, setSelectedSubId] = useState<string>('all');

  if (!category) {
    notFound();
  }

  const Icon = categoryIcons[category.id] || Wrench;
  const categoryProducts = getProductsByCategory(category.id);

  // Subcategory filter
  const filteredProducts = selectedSubId === 'all'
    ? categoryProducts
    : categoryProducts.filter((p) => p.subcategoryId === selectedSubId);

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0d] text-slate-900 dark:text-zinc-100 flex flex-col font-sans">
      <Header />

      {/* Category Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-10 pb-24 px-4 overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.18),transparent_50%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium flex-wrap">
            <Link href="/" className="hover:text-orange-400 transition-colors">خانه</Link>
            <ChevronLeft className="w-3.5 h-3.5" />
            <Link href="/categories" className="hover:text-orange-400 transition-colors">دسته‌بندی‌ها</Link>
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="text-orange-400 font-bold">{category.name}</span>
          </nav>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0 shadow-lg shadow-orange-500/10">
                <Icon className="w-8 h-8" />
              </div>
              <div>
                <span className="text-xs font-bold text-orange-400 uppercase tracking-wider block mb-1">
                  مجموعه قطعات اصلی
                </span>
                <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                  {category.name}
                </h1>
                <p className="text-slate-400 text-xs sm:text-sm mt-1 font-medium">
                  نمایش قطعات با تضمین اصالت کالا و ارسال سریع به سراسر ایران
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-slate-800/80 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-slate-700 text-xs font-bold text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>تعداد کل قطعات: {categoryProducts.length} عدد</span>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Search bar embedded */}
      <div className="px-4">
        <AdvancedSearch />
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-12 flex-1 w-full">
        {/* Subcategories Filter Pills */}
        <div className="mb-10 bg-white dark:bg-[#121216] rounded-3xl border-2 border-emerald-600/60 dark:border-emerald-500/60 p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>زیرمجموعه‌های {category.name}</span>
            </h2>
            <span className="text-xs font-bold text-slate-400">
              {category.subcategories?.length || 0} زیرمجموعه
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedSubId('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedSubId === 'all'
                  ? 'bg-gradient-to-r from-emerald-800 to-green-800 text-white shadow-md shadow-emerald-900/20'
                  : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-300 hover:bg-slate-200 dark:hover:bg-zinc-800 border border-slate-200/60 dark:border-zinc-800'
              }`}
            >
              همه زیرمجموعه‌ها ({categoryProducts.length})
            </button>

            {category.subcategories?.map((sub) => {
              const count = categoryProducts.filter((p) => p.subcategoryId === sub.id).length;
              return (
                <Link
                  key={sub.id}
                  href={`/categories/${category.id}/${sub.id}`}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    selectedSubId === sub.id
                      ? 'bg-gradient-to-r from-emerald-800 to-green-800 text-white shadow-md shadow-emerald-900/20'
                      : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-300 hover:bg-slate-200 dark:hover:bg-zinc-800 border border-slate-200/60 dark:border-zinc-800'
                  }`}
                >
                  <span>{sub.name}</span>
                  <span className="text-[10px] opacity-70 bg-black/10 dark:bg-white/10 px-1.5 py-0.2 rounded-full">
                    {count}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Toolbar & Sort Options */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-200 dark:border-zinc-800">
          <div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
              لیست قطعات {category.name}
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">
              نمایش {sortedProducts.length} محصول از {categoryProducts.length} قطعه موجود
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
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-2">قطعه‌ای در این زیرمجموعه یافت نشد</h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mb-6 font-medium">
              برای مشاهده قطعات سایر بخش‌ها از فیلترهای بالا استفاده کنید یا استعلام مستقیم ثبت کنید.
            </p>
            <button
              onClick={() => setSelectedSubId('all')}
              className="px-6 py-2.5 bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md"
            >
              نمایش همه قطعات {category.name}
            </button>
          </div>
        )}

        {/* Related Categories Links */}
        <div className="mt-16 pt-8 border-t border-slate-200 dark:border-zinc-800">
          <h4 className="font-extrabold text-sm text-slate-800 dark:text-zinc-200 mb-4">
            سایر مجموعه‌های مرتبط:
          </h4>
          <div className="flex flex-wrap gap-2">
            {categories.filter((c) => c.id !== category.id).map((otherCat) => (
              <Link
                key={otherCat.id}
                href={`/categories/${otherCat.id}`}
                className="px-4 py-2 rounded-xl bg-white dark:bg-[#121216] border border-slate-200/80 dark:border-zinc-800 hover:border-orange-500/50 text-xs font-bold text-slate-700 dark:text-zinc-300 transition-all"
              >
                {otherCat.name}
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
