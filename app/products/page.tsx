'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import InstantInquiryModal from '@/components/InstantInquiryModal';
import { products, categories, carBrands, carModels, formatPrice } from '@/lib/data';
import { 
  ChevronLeft, 
  Filter, 
  Search, 
  ArrowUpDown, 
  X, 
  CheckCircle2, 
  Sparkles, 
  Flame, 
  SlidersHorizontal,
  LayoutGrid,
  ListFilter,
  Layers,
  Wrench,
  Car,
  Settings,
  Zap,
  Disc,
  Cog,
  ShieldCheck,
  Truck,
  RotateCcw,
  PhoneCall
} from 'lucide-react';

const categoryIcons: Record<string, React.ElementType> = {
  engine: Wrench,
  body: Car,
  suspension: Settings,
  electrical: Zap,
  consumable: Disc,
  transmission: Cog,
};

function ProductsContent() {
  const searchParams = useSearchParams();

  const initialBrand = searchParams.get('brand') || '';
  const initialModel = searchParams.get('model') || '';
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || '';

  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedModel, setSelectedModel] = useState(initialModel);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [priceFilter, setPriceFilter] = useState<'all' | 'under1m' | '1mTo5m' | 'above5m'>('all');
  const [sortBy, setSortBy] = useState<'bestselling' | 'price-asc' | 'price-desc' | 'stock'>('bestselling');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);

  const availableModels = selectedBrand ? carModels[selectedBrand] : [];

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesBrand = selectedBrand ? product.brandId === selectedBrand : true;
      const matchesModel = selectedModel ? product.modelId === selectedModel : true;
      const matchesCategory = selectedCategory ? product.categoryId === selectedCategory : true;
      const matchesStock = onlyInStock ? product.stock > 0 : true;
      
      let matchesPrice = true;
      if (priceFilter === 'under1m') matchesPrice = product.price < 1000000;
      else if (priceFilter === '1mTo5m') matchesPrice = product.price >= 1000000 && product.price <= 5000000;
      else if (priceFilter === 'above5m') matchesPrice = product.price > 5000000;

      const matchesQuery = !query.trim() || 
        product.name.toLowerCase().includes(query.trim().toLowerCase()) ||
        product.partNumber.toLowerCase().includes(query.trim().toLowerCase());

      return matchesBrand && matchesModel && matchesCategory && matchesStock && matchesPrice && matchesQuery;
    });
  }, [selectedBrand, selectedModel, selectedCategory, onlyInStock, priceFilter, query]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (sortBy === 'price-asc') return list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return list.sort((a, b) => b.price - a.price);
    if (sortBy === 'stock') return list.sort((a, b) => b.stock - a.stock);
    // 'bestselling': keep stock items first, then original priority
    return list.sort((a, b) => (b.stock > 0 ? 1 : 0) - (a.stock > 0 ? 1 : 0));
  }, [filteredProducts, sortBy]);

  const clearAllFilters = () => {
    setSelectedBrand('');
    setSelectedModel('');
    setSelectedCategory('');
    setQuery('');
    setPriceFilter('all');
    setOnlyInStock(false);
    setSortBy('bestselling');
  };

  const activeFiltersCount = 
    (selectedBrand ? 1 : 0) + 
    (selectedModel ? 1 : 0) + 
    (selectedCategory ? 1 : 0) + 
    (query ? 1 : 0) + 
    (onlyInStock ? 1 : 0) + 
    (priceFilter !== 'all' ? 1 : 0);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0d] text-slate-900 dark:text-zinc-100 flex flex-col font-sans dir-rtl">
      <Header />

      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-[#121218] text-white pt-8 pb-14 px-4 border-b border-slate-800/80">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ef4444_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-semibold">
            <Link href="/" className="hover:text-orange-400 transition-colors">خانه</Link>
            <ChevronLeft className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-red-400 font-extrabold flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 fill-red-500 text-red-500" />
              محصولات پرفروش
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 font-black text-xs mb-4">
                <motion.span
                  animate={{ scale: [1, 1.25, 1], rotate: [0, -10, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  className="inline-flex"
                >
                  <Flame className="w-4 h-4 fill-red-500 text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                </motion.span>
                <span>محبوب‌ترین قطعات بازار خودروهای چینی</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight mb-3">
                لیست پرفروش‌ترین لوازم یدکی شرکتی
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed mb-6">
                قطعاتی که بیشترین میزان رضایت، تقاضا و ثبت سفارش را داشته‌اند. تمامی قطعات ۱۰۰٪ شرکتی اصلی با ضمانت فیزیکی و ارسال سریع آماده تحویل هستند.
              </p>

              {/* Stats badges */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-extrabold">
                <div className="flex items-center gap-2 bg-slate-800/80 border border-slate-700/60 px-3.5 py-2 rounded-xl text-slate-200">
                  <Flame className="w-4 h-4 text-red-500 fill-red-500" />
                  <span>+۱,۴۵۰ سفارش این هفته</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-800/80 border border-slate-700/60 px-3.5 py-2 rounded-xl text-slate-200">
                  <Truck className="w-4 h-4 text-orange-400" />
                  <span>ارسال فوری ۲ ساعته</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-800/80 border border-slate-700/60 px-3.5 py-2 rounded-xl text-slate-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>ضمانت اصالت قطعه</span>
                </div>
              </div>
            </div>

            {/* Contact Us Box */}
            <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 p-5 rounded-3xl border border-slate-700/80 shadow-2xl backdrop-blur-md lg:w-80 shrink-0">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-black text-sm text-white">تماس با کارشناسان فروش</h3>
                  <span className="text-[10px] text-emerald-400 font-bold">پاسخگویی سریع فعال</span>
                </div>
              </div>
              <p className="text-xs text-slate-300 mb-4 font-medium leading-relaxed">
                برای استعلام قیمت دقیق، مشاوره تخصصی انتخاب قطعه و ثبت سفارش تلفنی با ما در ارتباط باشید.
              </p>
              <div className="space-y-2">
                <a
                  href="tel:02188888888"
                  className="w-full py-3 px-4 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-extrabold text-xs rounded-2xl shadow-lg shadow-orange-600/25 transition-all flex items-center justify-center gap-2 active:scale-98"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>تماس تلفنی: ۰۲۱-۸۸۸۸۸۸۸۸</span>
                </a>
                <Link
                  href="/contact"
                  className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-2xl transition-all flex items-center justify-center gap-1.5 border border-slate-700"
                >
                  <span>اطلاعات تماس و آدرس دفتر</span>
                  <ChevronLeft className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 py-8 flex-1 w-full">
        
        {/* Search & Filter Control Panel */}
        <div className="bg-white dark:bg-[#121216] rounded-3xl border border-slate-200/80 dark:border-zinc-800 p-5 mb-8 shadow-sm space-y-5">
          
          {/* Top Search Line */}
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-zinc-500" />
              <input 
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجوی نام قطعه، کد فنی (Part Number) یا برند..."
                className="w-full pl-10 pr-12 py-3 bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl text-xs sm:text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
              />
              {query && (
                <button 
                  onClick={() => setQuery('')}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-500 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* In-Stock Filter Toggle */}
            <label className="flex items-center gap-2.5 px-4 py-3 bg-slate-50 dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800 rounded-2xl cursor-pointer text-xs font-extrabold text-slate-800 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors w-full md:w-auto shrink-0 select-none">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="w-4 h-4 rounded text-orange-500 focus:ring-orange-500 accent-orange-500 cursor-pointer"
              />
              <span>فقط کالاهای موجود</span>
            </label>
          </div>

          {/* Category Chips Bar */}
          <div>
            <div className="text-[11px] font-black text-slate-400 dark:text-zinc-500 mb-2 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-orange-500" />
              <span>دسته‌بندی قطعات:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setSelectedCategory('')}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all ${
                  selectedCategory === '' 
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20' 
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
                        ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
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

          {/* Car Brand Filter Pills */}
          <div>
            <div className="text-[11px] font-black text-slate-400 dark:text-zinc-500 mb-2 flex items-center gap-1.5">
              <Car className="w-3.5 h-3.5 text-orange-500" />
              <span>فیلتر بر اساس برند خودرو:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => { setSelectedBrand(''); setSelectedModel(''); }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                  selectedBrand === '' 
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' 
                    : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-800'
                }`}
              >
                همه برندها
              </button>
              {carBrands.map((b) => {
                const isSelected = selectedBrand === b.id;
                return (
                  <button
                    key={b.id}
                    onClick={() => {
                      if (isSelected) {
                        setSelectedBrand('');
                        setSelectedModel('');
                      } else {
                        setSelectedBrand(b.id);
                        setSelectedModel('');
                      }
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                      isSelected
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                        : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {b.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Car Model Selector (If Brand selected) */}
          {selectedBrand && availableModels.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="pt-1 border-t border-slate-100 dark:border-zinc-800"
            >
              <div className="text-[11px] font-black text-slate-400 dark:text-zinc-500 mb-2">
                انتخاب مدل {carBrands.find(b => b.id === selectedBrand)?.name}:
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setSelectedModel('')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold ${
                    selectedModel === '' ? 'bg-orange-500/20 text-orange-600 dark:text-orange-400' : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400'
                  }`}
                >
                  همه مدل‌ها
                </button>
                {availableModels.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedModel(selectedModel === m.id ? '' : m.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      selectedModel === m.id
                        ? 'bg-orange-600 text-white'
                        : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Bottom Controls Line: Price Range & Sort */}
          <div className="pt-3 border-t border-slate-100 dark:border-zinc-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            
            {/* Price Filter Options */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-extrabold text-slate-500 dark:text-zinc-400">بازه قیمت:</span>
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-zinc-900 p-1 rounded-2xl">
                {[
                  { id: 'all', label: 'همه قیمت‌ها' },
                  { id: 'under1m', label: 'زیر ۱ میلیون' },
                  { id: '1mTo5m', label: '۱ تا ۵ میلیون' },
                  { id: 'above5m', label: 'بالای ۵ میلیون' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setPriceFilter(item.id as any)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                      priceFilter === item.id
                        ? 'bg-white dark:bg-zinc-800 text-orange-600 dark:text-orange-400 shadow-sm'
                        : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sorting & Layout View Toggle */}
            <div className="flex items-center justify-between w-full lg:w-auto gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold text-slate-500 dark:text-zinc-400 shrink-0 flex items-center gap-1">
                  <ArrowUpDown className="w-3.5 h-3.5 text-orange-500" />
                  مرتب‌سازی:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs font-extrabold text-slate-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
                >
                  <option value="bestselling">🔥 پرفروش‌ترین‌ها (محبوب‌ترین)</option>
                  <option value="price-asc">ارزان‌ترین قطعات</option>
                  <option value="price-desc">گران‌ترین قطعات</option>
                  <option value="stock">بیشترین موجودی انبار</option>
                </select>
              </div>

              {/* View toggle button */}
              <div className="flex items-center bg-slate-100 dark:bg-zinc-900 p-1 rounded-xl">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white dark:bg-zinc-800 text-orange-600 dark:text-orange-400 shadow-sm' : 'text-slate-400'}`}
                  title="نمایش شبکه‌ای"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white dark:bg-zinc-800 text-orange-600 dark:text-orange-400 shadow-sm' : 'text-slate-400'}`}
                  title="نمایش لیستی"
                >
                  <ListFilter className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Active Filters Bar */}
          {activeFiltersCount > 0 && (
            <div className="pt-3 border-t border-slate-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-extrabold text-slate-500 dark:text-zinc-400 ml-1">فیلترهای فعال ({activeFiltersCount}):</span>

                {selectedBrand && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-xl text-xs font-bold border border-orange-500/20">
                    برند: {carBrands.find(b => b.id === selectedBrand)?.name}
                    <button onClick={() => { setSelectedBrand(''); setSelectedModel(''); }} className="hover:text-rose-500"><X className="w-3.5 h-3.5" /></button>
                  </span>
                )}

                {selectedModel && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-xl text-xs font-bold border border-orange-500/20">
                    مدل: {availableModels.find(m => m.id === selectedModel)?.name}
                    <button onClick={() => setSelectedModel('')} className="hover:text-rose-500"><X className="w-3.5 h-3.5" /></button>
                  </span>
                )}

                {selectedCategory && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-xl text-xs font-bold border border-orange-500/20">
                    دسته: {categories.find(c => c.id === selectedCategory)?.name}
                    <button onClick={() => setSelectedCategory('')} className="hover:text-rose-500"><X className="w-3.5 h-3.5" /></button>
                  </span>
                )}

                {query && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-xl text-xs font-bold border border-orange-500/20">
                    جستجو: &quot;{query}&quot;
                    <button onClick={() => setQuery('')} className="hover:text-rose-500"><X className="w-3.5 h-3.5" /></button>
                  </span>
                )}

                {onlyInStock && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-xl text-xs font-bold border border-orange-500/20">
                    فقط کالاهای موجود
                    <button onClick={() => setOnlyInStock(false)} className="hover:text-rose-500"><X className="w-3.5 h-3.5" /></button>
                  </span>
                )}

                {priceFilter !== 'all' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-xl text-xs font-bold border border-orange-500/20">
                    بازه قیمت: {priceFilter === 'under1m' ? 'زیر ۱ میلیون' : priceFilter === '1mTo5m' ? '۱ تا ۵ میلیون' : 'بالای ۵ میلیون'}
                    <button onClick={() => setPriceFilter('all')} className="hover:text-rose-500"><X className="w-3.5 h-3.5" /></button>
                  </span>
                )}
              </div>

              <button
                onClick={clearAllFilters}
                className="text-xs font-extrabold text-rose-500 hover:text-rose-600 hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>حذف همه فیلترها</span>
              </button>
            </div>
          )}

        </div>

        {/* Results Info Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-red-500 fill-red-500" />
            <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              نمایش قطعات پرفروش
            </h2>
            <span className="bg-orange-500/10 text-orange-600 dark:text-orange-400 text-xs font-black px-2.5 py-0.5 rounded-full border border-orange-500/20">
              {sortedProducts.length} قطعه
            </span>
          </div>
        </div>

        {/* Products Results */}
        {sortedProducts.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 md:gap-4">
              {sortedProducts.map((product, idx) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  rank={idx < 5 ? idx + 1 : undefined}
                  isBestSeller={true}
                  rating={Number((4.7 + (idx % 3) * 0.1).toFixed(1))}
                  salesCount={120 + (15 - idx) * 25}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {sortedProducts.map((product, idx) => (
                <div 
                  key={product.id} 
                  className="bg-white dark:bg-[#121216] rounded-2xl p-4 border border-slate-200/80 dark:border-zinc-800 flex flex-col sm:flex-row items-center gap-5 hover:shadow-xl transition-all"
                >
                  <div className="w-28 h-28 shrink-0 relative bg-slate-100 dark:bg-zinc-900 rounded-xl overflow-hidden">
                    {/* Rank Badge */}
                    {idx < 5 && (
                      <div className="absolute top-2 right-2 z-10 bg-red-600 text-white font-black text-[10px] px-2 py-0.5 rounded-md flex items-center gap-1 shadow-md">
                        <Flame className="w-3 h-3 fill-white" />
                        <span>#{idx + 1}</span>
                      </div>
                    )}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>

                  <div className="flex-1 w-full text-right">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-mono text-slate-400 dark:text-zinc-500 bg-slate-100 dark:bg-zinc-900 px-2 py-0.5 rounded">
                        {product.partNumber}
                      </span>
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${product.stock > 0 ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-red-500/10 text-red-500'}`}>
                        {product.stock > 0 ? `موجود (${product.stock} عدد)` : 'اتمام موجودی'}
                      </span>
                    </div>

                    <Link href={`/products/${product.id}`} className="font-extrabold text-sm text-slate-900 dark:text-white hover:text-orange-600 transition-colors block mb-2">
                      {product.name}
                    </Link>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 line-clamp-1 font-medium">
                      {product.description || 'قطعه فابریک شرکتی دارای ضمانت سلامت فیزیکی'}
                    </p>
                  </div>

                  <div className="shrink-0 text-left sm:text-right w-full sm:w-auto flex sm:flex-col justify-between items-center sm:items-end gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-zinc-800">
                    <div className="text-lg font-black text-orange-600 dark:text-orange-400">
                      {formatPrice(product.price)}
                    </div>
                    <Link
                      href={`/products/${product.id}`}
                      className="px-5 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-extrabold text-xs rounded-xl shadow-md hover:shadow-orange-600/20 active:scale-95 transition-all"
                    >
                      مشاهده قطعه
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="bg-white dark:bg-[#121216] rounded-3xl border border-slate-200/80 dark:border-zinc-800 p-12 text-center my-8 shadow-sm">
            <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500 mx-auto mb-4">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="font-black text-lg text-slate-900 dark:text-white mb-2">هیچ قطعه‌ای مطابق فیلترهای انتخابی پیدا نشد</h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mb-6 font-medium max-w-md mx-auto">
              می‌توانید فیلترهای جستجو را پاک کرده یا درخواست ثبت سفارش قطعه سفارشی را ارسال کنید.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={clearAllFilters}
                className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold text-xs rounded-xl shadow-md active:scale-95 transition-all"
              >
                پاک کردن همه فیلترها
              </button>
              <Link
                href="/contact"
                className="px-6 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-extrabold text-xs rounded-xl shadow-md active:scale-95 transition-all flex items-center gap-1.5"
              >
                <PhoneCall className="w-4 h-4" />
                <span>تماس با کارشناسان فروش</span>
              </Link>
            </div>
          </div>
        )}

      </main>

      <InstantInquiryModal 
        isOpen={isInquiryModalOpen} 
        onClose={() => setIsInquiryModalOpen(false)} 
      />

      <Footer />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0d] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}

