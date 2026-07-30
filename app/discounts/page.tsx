'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { products, categories, carBrands, carModels, formatPrice } from '@/lib/data';
import { 
  BadgePercent, 
  ChevronLeft, 
  Filter, 
  Search, 
  ArrowUpDown, 
  X, 
  Sparkles, 
  Flame, 
  Timer, 
  ShieldCheck, 
  Truck, 
  Check, 
  ShoppingCart, 
  Star, 
  Clock, 
  Layers, 
  Car, 
  Wrench, 
  Settings, 
  Zap, 
  Disc, 
  Cog, 
  PhoneCall, 
  Tag, 
  ArrowLeft,
  Percent,
  TrendingDown
} from 'lucide-react';

// Category icon map
const categoryIcons: Record<string, React.ElementType> = {
  engine: Wrench,
  body: Car,
  suspension: Settings,
  electrical: Zap,
  consumable: Disc,
  transmission: Cog,
};

// Map items to have structured discounts (e.g., 15% to 42% off)
const discountedProductsList = products.map((product, index) => {
  // Determine realistic discount percentage based on index
  const discountPercentages = [35, 25, 40, 20, 30, 45, 15, 38, 28, 50, 22, 33];
  const discountPercent = discountPercentages[index % discountPercentages.length];
  const originalPrice = Math.round((product.price / (1 - discountPercent / 100)) / 1000) * 1000;
  const savings = originalPrice - product.price;
  const claimedPercent = 60 + ((index * 7) % 35); // simulated stock claimed %

  return {
    ...product,
    discountPercent,
    originalPrice,
    savings,
    claimedPercent,
    rating: Number((4.7 + (index % 3) * 0.1).toFixed(1)),
    salesCount: 85 + (index * 12)
  };
});

function DiscountsContent() {
  const searchParams = useSearchParams();
  
  const initialBrand = searchParams.get('brand') || '';
  const initialCategory = searchParams.get('category') || '';
  
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [query, setQuery] = useState('');
  const [minDiscountTier, setMinDiscountTier] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'discount-desc' | 'price-asc' | 'price-desc' | 'popular'>('discount-desc');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});

  // Countdown timer state for daily blitz deal
  const [timeLeft, setTimeLeft] = useState({ hours: 7, minutes: 42, seconds: 15 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAddToCart = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAddedItems(prev => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [id]: false }));
    }, 2500);
  };

  // Filter products
  const filteredProducts = useMemo(() => {
    return discountedProductsList.filter((product) => {
      const matchesBrand = selectedBrand ? product.brandId === selectedBrand : true;
      const matchesCategory = selectedCategory ? product.categoryId === selectedCategory : true;
      const matchesStock = onlyInStock ? product.stock > 0 : true;
      const matchesDiscountTier = product.discountPercent >= minDiscountTier;
      const matchesQuery = !query.trim() || 
        product.name.toLowerCase().includes(query.trim().toLowerCase()) ||
        product.partNumber.toLowerCase().includes(query.trim().toLowerCase());

      return matchesBrand && matchesCategory && matchesStock && matchesDiscountTier && matchesQuery;
    });
  }, [selectedBrand, selectedCategory, onlyInStock, minDiscountTier, query]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (sortBy === 'discount-desc') return list.sort((a, b) => b.discountPercent - a.discountPercent);
    if (sortBy === 'price-asc') return list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return list.sort((a, b) => b.price - a.price);
    if (sortBy === 'popular') return list.sort((a, b) => b.salesCount - a.salesCount);
    return list;
  }, [filteredProducts, sortBy]);

  const topFlashDeals = useMemo(() => {
    return [...discountedProductsList].sort((a, b) => b.discountPercent - a.discountPercent).slice(0, 4);
  }, []);

  const clearAllFilters = () => {
    setSelectedBrand('');
    setSelectedCategory('');
    setQuery('');
    setMinDiscountTier(0);
    setOnlyInStock(false);
    setSortBy('discount-desc');
  };

  const activeFiltersCount = 
    (selectedBrand ? 1 : 0) + 
    (selectedCategory ? 1 : 0) + 
    (query ? 1 : 0) + 
    (onlyInStock ? 1 : 0) + 
    (minDiscountTier > 0 ? 1 : 0);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0d] text-slate-900 dark:text-zinc-100 flex flex-col font-sans dir-rtl">
      <Header />

      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-[#160b0c] to-[#0d0d12] text-white pt-8 pb-16 px-4 border-b border-red-950/50">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ef4444_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-semibold">
            <Link href="/" className="hover:text-red-400 transition-colors">خانه</Link>
            <ChevronLeft className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-red-400 font-extrabold flex items-center gap-1">
              <BadgePercent className="w-4 h-4 text-red-500 fill-red-500/20" />
              تخفیف‌های ویژه و حراج شگفت‌انگیز
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Right Text Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/15 border border-red-500/30 text-red-400 font-black text-xs mb-4">
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
                  className="inline-flex"
                >
                  <BadgePercent className="w-4 h-4 text-red-500 fill-red-500/30 drop-shadow-[0_0_10px_rgba(239,68,68,0.9)]" />
                </motion.span>
                <span>پیشنهادهای شگفت‌انگیز محدود امروز</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-4">
                حراج ویژه <span className="bg-gradient-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">لوازم یدکی شرکتی</span> خودرو
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed mb-6 max-w-xl">
                بهترین قطعات اصلی انواع خودروهای چری، ام وی ام، جک، لیفان و جیلی با تخفیف‌های ویژه تا ۴۵٪. تمامی قطعات ۱۰۰٪ شرکتی با تضمین سلامت فیزیکی و تحویل فوری به سراسر کشور.
              </p>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-extrabold">
                <div className="flex items-center gap-2 bg-red-950/60 border border-red-800/50 px-3.5 py-2 rounded-xl text-red-200">
                  <TrendingDown className="w-4 h-4 text-red-400" />
                  <span>تخفیف مستقیم از انبار مرکزی</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-800/80 border border-slate-700/60 px-3.5 py-2 rounded-xl text-slate-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>ضمانت اصالت ۱۰۰٪</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-800/80 border border-slate-700/60 px-3.5 py-2 rounded-xl text-slate-200">
                  <Truck className="w-4 h-4 text-amber-400" />
                  <span>ارسال به تمام نقاط ایران</span>
                </div>
              </div>
            </div>

            {/* Left Countdown Blitz Box - Modern Minimal Black Glassmorphism */}
            <div className="lg:col-span-5">
              <div className="bg-black/60 backdrop-blur-xl p-6 sm:p-7 rounded-[2rem] border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.6)] relative overflow-hidden group">
                {/* Glowing subtle top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-80" />
                <div className="absolute -top-16 -right-16 w-32 h-32 bg-red-600/20 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between mb-5 pb-3.5 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                    </span>
                    <span className="font-extrabold text-xs sm:text-sm text-zinc-100 tracking-wide">زمان باقی‌مانده از حراج امروز</span>
                  </div>
                  <span className="bg-red-500/10 border border-red-500/30 text-red-400 text-[10px] font-black px-2.5 py-1 rounded-full backdrop-blur-md">
                    فرصت محدود
                  </span>
                </div>

                {/* Glass Clock Digits */}
                <div className="grid grid-cols-3 gap-3 text-center my-5">
                  <div className="bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 rounded-2xl p-3.5 sm:p-4 backdrop-blur-md transition-all shadow-inner">
                    <span className="block text-3xl sm:text-4xl font-black text-white font-mono tracking-tight drop-shadow-sm">
                      {String(timeLeft.hours).padStart(2, '۰')}
                    </span>
                    <span className="text-[11px] font-bold text-zinc-400 mt-1.5 block">ساعت</span>
                  </div>
                  <div className="bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 rounded-2xl p-3.5 sm:p-4 backdrop-blur-md transition-all shadow-inner">
                    <span className="block text-3xl sm:text-4xl font-black text-amber-400 font-mono tracking-tight drop-shadow-sm">
                      {String(timeLeft.minutes).padStart(2, '۰')}
                    </span>
                    <span className="text-[11px] font-bold text-zinc-400 mt-1.5 block">دقیقه</span>
                  </div>
                  <div className="bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 rounded-2xl p-3.5 sm:p-4 backdrop-blur-md transition-all shadow-inner">
                    <span className="block text-3xl sm:text-4xl font-black text-red-500 font-mono tracking-tight drop-shadow-sm">
                      {String(timeLeft.seconds).padStart(2, '۰')}
                    </span>
                    <span className="text-[11px] font-bold text-zinc-400 mt-1.5 block">ثانیه</span>
                  </div>
                </div>

                {/* Glass Contact Footer */}
                <div className="bg-white/[0.03] p-3.5 rounded-2xl border border-white/10 backdrop-blur-md flex items-center justify-between text-xs font-bold text-zinc-300">
                  <span className="text-zinc-400">مشاوره و ثبت سفارش تلفنی:</span>
                  <a href="tel:02188888888" className="text-amber-400 hover:text-amber-300 font-black flex items-center gap-1.5 transition-colors">
                    <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
                    ۰۲۱-۸۸۸۸۸۸۸۸
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Main Content Body */}
      <main className="max-w-7xl mx-auto px-4 py-8 flex-1 w-full space-y-10">

        {/* Top Flash Deals Highlights Row */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center">
                <Flame className="w-4 h-4 fill-red-500 text-red-500" />
              </div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                برترین تخفیف‌های لحظه‌ای (پیشنهاد طلایی)
              </h2>
            </div>
            <span className="text-xs font-extrabold text-red-500 dark:text-red-400 bg-red-500/10 px-3 py-1 rounded-full border border-red-500/20">
              بیشترین درصد تخفیف
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {topFlashDeals.map((item) => (
              <div 
                key={`flash-${item.id}`}
                className="bg-white dark:bg-[#121216] rounded-3xl border border-red-200 dark:border-red-950/80 p-4 hover:shadow-xl hover:shadow-red-950/10 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden"
              >
                {/* Top Badge */}
                <div className="absolute top-3 right-3 z-10 bg-gradient-to-r from-red-600 to-rose-600 text-white font-black text-xs px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Percent className="w-3.5 h-3.5" />
                  <span>{item.discountPercent}٪ تخفیف</span>
                </div>

                <div>
                  <Link href={`/products/${item.id}`} className="block relative aspect-square bg-slate-50 dark:bg-zinc-900 rounded-2xl overflow-hidden mb-3 border border-slate-100 dark:border-zinc-800">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </Link>

                  <div className="text-[10px] font-mono text-slate-400 dark:text-zinc-500 bg-slate-100 dark:bg-zinc-900 px-2 py-0.5 rounded w-max mb-1.5">
                    {item.partNumber}
                  </div>

                  <Link href={`/products/${item.id}`} className="font-extrabold text-xs text-slate-900 dark:text-white hover:text-red-500 transition-colors line-clamp-2 leading-snug mb-3">
                    {item.name}
                  </Link>
                </div>

                <div>
                  {/* Progress claimed bar */}
                  <div className="mb-3">
                    <div className="flex justify-between text-[10px] font-extrabold text-slate-500 dark:text-zinc-400 mb-1">
                      <span>فروش رفته:</span>
                      <span className="text-red-500">{item.claimedPercent}٪</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-orange-500 to-red-600 rounded-full" style={{ width: `${item.claimedPercent}%` }} />
                    </div>
                  </div>

                  {/* Prices */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-zinc-800/80">
                    <div>
                      <div className="text-[11px] text-slate-400 line-through font-bold">
                        {formatPrice(item.originalPrice)}
                      </div>
                      <div className="text-sm font-black text-red-600 dark:text-red-400">
                        {formatPrice(item.price)}
                      </div>
                    </div>

                    <button
                      onClick={(e) => handleAddToCart(item.id, e)}
                      className={`p-2.5 rounded-xl text-xs font-bold transition-all shadow-md ${
                        addedItems[item.id]
                          ? 'bg-emerald-600 text-white'
                          : 'bg-red-600 hover:bg-red-700 text-white shadow-red-600/20'
                      }`}
                    >
                      {addedItems[item.id] ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* Comprehensive Filter Panel */}
        <section className="bg-white dark:bg-[#121216] rounded-3xl border border-slate-200/80 dark:border-zinc-800 p-5 shadow-sm space-y-5">
          
          {/* Search input */}
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-zinc-500" />
              <input 
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجوی قطعه تخفیف‌دار بر اساس نام یا کد فنی..."
                className="w-full pl-10 pr-12 py-3 bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl text-xs sm:text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
              />
              {query && (
                <button onClick={() => setQuery('')} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-500 p-1">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* In-Stock filter */}
            <label className="flex items-center gap-2.5 px-4 py-3 bg-slate-50 dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800 rounded-2xl cursor-pointer text-xs font-extrabold text-slate-800 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors w-full md:w-auto shrink-0 select-none">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="w-4 h-4 rounded text-red-500 focus:ring-red-500 accent-red-500 cursor-pointer"
              />
              <span>فقط کالاهای موجود در انبار</span>
            </label>
          </div>

          {/* Discount Tier Buttons */}
          <div>
            <div className="text-[11px] font-black text-slate-400 dark:text-zinc-500 mb-2 flex items-center gap-1.5">
              <Percent className="w-3.5 h-3.5 text-red-500" />
              <span>میزان تخفیف:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {[
                { label: 'همه تخفیف‌ها', value: 0 },
                { label: 'بالای ۲۰٪ تخفیف', value: 20 },
                { label: 'بالای ۳۰٪ تخفیف', value: 30 },
                { label: 'بالای ۴۰٪ تخفیف', value: 40 },
              ].map((tier) => (
                <button
                  key={tier.value}
                  onClick={() => setMinDiscountTier(tier.value)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all ${
                    minDiscountTier === tier.value
                      ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                      : 'bg-slate-100 dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:bg-slate-200 dark:hover:bg-zinc-800'
                  }`}
                >
                  {tier.label}
                </button>
              ))}
            </div>
          </div>

          {/* Car Brand Filter Pills */}
          <div>
            <div className="text-[11px] font-black text-slate-400 dark:text-zinc-500 mb-2 flex items-center gap-1.5">
              <Car className="w-3.5 h-3.5 text-red-500" />
              <span>فیلتر بر اساس خودرو:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setSelectedBrand('')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                  selectedBrand === '' 
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' 
                    : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-800'
                }`}
              >
                همه خودروها
              </button>
              {carBrands.map((b) => (
                <button
                  key={b.id}
                  onClick={() => setSelectedBrand(selectedBrand === b.id ? '' : b.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                    selectedBrand === b.id
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                      : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-800'
                  }`}
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>

          {/* Category Chips Bar */}
          <div>
            <div className="text-[11px] font-black text-slate-400 dark:text-zinc-500 mb-2 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-red-500" />
              <span>دسته‌بندی قطعات:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setSelectedCategory('')}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all ${
                  selectedCategory === '' 
                    ? 'bg-red-600 text-white shadow-md shadow-red-600/20' 
                    : 'bg-slate-100 dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:bg-slate-200 dark:hover:bg-zinc-800'
                }`}
              >
                همه دسته‌ها
              </button>
              {categories.map((cat) => {
                const IconComp = categoryIcons[cat.id] || Layers;
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(isSelected ? '' : cat.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all ${
                      isSelected
                        ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                        : 'bg-slate-100 dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:bg-slate-200 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <IconComp className="w-3.5 h-3.5" />
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Control Bar: Sort */}
          <div className="pt-3 border-t border-slate-100 dark:border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold text-slate-500 dark:text-zinc-400 shrink-0 flex items-center gap-1">
                <ArrowUpDown className="w-3.5 h-3.5 text-red-500" />
                مرتب‌سازی بر اساس:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs font-extrabold text-slate-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-500 cursor-pointer"
              >
                <option value="discount-desc">🔥 بیشترین درصد تخفیف</option>
                <option value="popular">محبوب‌ترین و پرفروش‌ترین</option>
                <option value="price-asc">ارزان‌ترین قیمت</option>
                <option value="price-desc">گران‌ترین قیمت</option>
              </select>
            </div>

            {activeFiltersCount > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-xs font-extrabold text-rose-500 hover:underline flex items-center gap-1"
              >
                <span>حذف همه فیلترها</span>
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </section>

        {/* Results Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BadgePercent className="w-5 h-5 text-red-600 fill-red-500/20" />
            <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              کلیه محصولات حراج‌شده
            </h2>
            <span className="bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-black px-2.5 py-0.5 rounded-full border border-red-500/20">
              {sortedProducts.length} قطعه
            </span>
          </div>
        </div>

        {/* Main Products Grid */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
              <div 
                key={product.id}
                className="bg-white dark:bg-[#121216] rounded-[2rem] border border-slate-200/80 dark:border-zinc-800 p-5 hover:shadow-2xl hover:shadow-red-950/10 hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full relative"
              >
                {/* Discount Badge */}
                <div className="absolute top-3 right-3 z-10 bg-red-600 text-white font-black text-xs px-3 py-1 rounded-full shadow-lg shadow-red-600/30 flex items-center gap-1">
                  <Percent className="w-3.5 h-3.5" />
                  <span>{product.discountPercent}٪ تخفیف</span>
                </div>

                <Link href={`/products/${product.id}`} className="block relative aspect-square bg-slate-50 dark:bg-zinc-900/90 rounded-[1.5rem] overflow-hidden mb-4 border border-slate-100 dark:border-zinc-800/50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </Link>

                <div className="flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-mono font-bold text-slate-400 dark:text-zinc-500 bg-slate-100 dark:bg-zinc-900 px-2.5 py-0.5 rounded-lg">
                      {product.partNumber}
                    </span>
                    <div className="flex items-center gap-1 text-amber-500 text-xs font-bold bg-amber-500/10 dark:bg-amber-500/20 px-2 py-0.5 rounded-md">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      <span>{product.rating}</span>
                    </div>
                  </div>

                  <Link href={`/products/${product.id}`} className="font-extrabold text-sm text-slate-900 dark:text-white hover:text-red-600 transition-colors line-clamp-2 leading-snug mb-3">
                    {product.name}
                  </Link>

                  {/* Savings callout */}
                  <div className="mt-auto pt-3 border-t border-slate-100 dark:border-zinc-800">
                    <div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                      سود شما از خرید: {formatPrice(product.savings)}
                    </div>

                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <div className="text-xs text-slate-400 line-through font-bold">
                          {formatPrice(product.originalPrice)}
                        </div>
                        <div className="text-base font-black text-red-600 dark:text-red-400">
                          {formatPrice(product.price)}
                        </div>
                      </div>

                      <button
                        onClick={(e) => handleAddToCart(product.id, e)}
                        className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 shadow-md ${
                          addedItems[product.id]
                            ? 'bg-emerald-600 text-white'
                            : 'bg-red-600 hover:bg-red-700 text-white shadow-red-600/25 active:scale-95'
                        }`}
                      >
                        {addedItems[product.id] ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>افزوده شد</span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-4 h-4" />
                            <span>خرید قطعه</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-[#121216] rounded-3xl border border-slate-200/80 dark:border-zinc-800 p-12 text-center my-8 shadow-sm">
            <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500 mx-auto mb-4">
              <BadgePercent className="w-8 h-8" />
            </div>
            <h3 className="font-black text-lg text-slate-900 dark:text-white mb-2">قطعه تخفیف‌داری مطابق این شرایط پیدا نشد</h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mb-6 font-medium max-w-md mx-auto">
              می‌توانید فیلترهای اعمال‌شده را بازنشانی کنید تا تمام لوازم یدکی دارای تخفیف ویژه نمایش داده شوند.
            </p>
            <button
              onClick={clearAllFilters}
              className="px-6 py-2.5 bg-red-600 text-white font-extrabold text-xs rounded-xl shadow-md active:scale-95 transition-all"
            >
              پاک کردن همه فیلترها
            </button>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}

export default function DiscountsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0d] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <DiscountsContent />
    </Suspense>
  );
}
