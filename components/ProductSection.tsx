'use client';

import { useState, useMemo, useEffect } from 'react';
import { 
  Filter, 
  RotateCcw, 
  SlidersHorizontal, 
  Check, 
  X, 
  ArrowUpDown, 
  Search, 
  PackageSearch,
  PackageX,
  CheckCircle2,
  DollarSign,
  PhoneCall,
  RefreshCw
} from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import ProductGridSkeleton from '@/components/ProductSkeleton';
import { products, carBrands, categories, formatPrice } from '@/lib/data';

type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'stock-desc';

const MIN_POSSIBLE_PRICE = 0;
const MAX_POSSIBLE_PRICE = 6000000;

export default function ProductSection() {
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [minPrice, setMinPrice] = useState<number | ''>('');
  const [maxPrice, setMaxPrice] = useState<number | ''>('');
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initial mount loading simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, []);

  const triggerLoading = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 400);
  };

  const handleBrandChange = (brandId: string) => {
    triggerLoading();
    setSelectedBrand(brandId);
  };

  const handleCategoryChange = (catId: string) => {
    triggerLoading();
    setSelectedCategory(catId);
  };

  const handleSortChange = (option: SortOption) => {
    triggerLoading();
    setSortBy(option);
  };

  const handleManualRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  };

  // Price presets
  const applyPricePreset = (min: number | '', max: number | '') => {
    triggerLoading();
    setMinPrice(min);
    setMaxPrice(max);
  };

  const isPresetActive = (min: number | '', max: number | '') => {
    return minPrice === min && maxPrice === max;
  };

  // Active filter count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (selectedBrand !== 'all') count++;
    if (selectedCategory !== 'all') count++;
    if (minPrice !== '' || maxPrice !== '') count++;
    if (onlyInStock) count++;
    if (searchQuery.trim() !== '') count++;
    return count;
  }, [selectedBrand, selectedCategory, minPrice, maxPrice, onlyInStock, searchQuery]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Brand filter
        if (selectedBrand !== 'all' && product.brandId !== selectedBrand) {
          return false;
        }

        // Category filter
        if (selectedCategory !== 'all' && product.categoryId !== selectedCategory) {
          return false;
        }

        // Price range filter
        if (minPrice !== '' && product.price < Number(minPrice)) {
          return false;
        }
        if (maxPrice !== '' && product.price > Number(maxPrice)) {
          return false;
        }

        // Stock status filter
        if (onlyInStock && product.stock === 0) {
          return false;
        }

        // Keyword search filter
        if (searchQuery.trim() !== '') {
          const q = searchQuery.trim().toLowerCase();
          const matchesName = product.name.toLowerCase().includes(q);
          const matchesPartNo = product.partNumber.toLowerCase().includes(q);
          if (!matchesName && !matchesPartNo) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') {
          return a.price - b.price;
        }
        if (sortBy === 'price-desc') {
          return b.price - a.price;
        }
        if (sortBy === 'stock-desc') {
          return b.stock - a.stock;
        }
        // Default: newest (or standard order)
        return 0;
      });
  }, [selectedBrand, selectedCategory, minPrice, maxPrice, onlyInStock, searchQuery, sortBy]);

  const handleResetFilters = () => {
    triggerLoading();
    setSelectedBrand('all');
    setSelectedCategory('all');
    setMinPrice('');
    setMaxPrice('');
    setOnlyInStock(false);
    setSearchQuery('');
    setSortBy('newest');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      {/* Search & Top Filter Bar Container */}
      <div className="bg-white dark:bg-[#121216] border border-slate-100 dark:border-zinc-800/80 rounded-[2rem] p-5 shadow-xl shadow-slate-200/50 dark:shadow-black/60 mb-8 space-y-4 transition-colors duration-300">
        
        {/* Main Search & Sort Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Keyword Search Input */}
          <div className="relative flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجوی سریع قطعه (نام، شماره فنی یا کد T11)..."
              className="w-full bg-slate-50 dark:bg-zinc-900 border border-slate-200/70 dark:border-zinc-800 rounded-2xl py-3 px-4 pr-11 text-xs md:text-sm text-slate-800 dark:text-zinc-100 dark:placeholder-zinc-500 focus:outline-none focus:bg-white dark:focus:bg-zinc-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10 transition-all font-medium"
            />
            <Search className="w-4 h-4 text-slate-400 dark:text-zinc-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-400 hover:text-slate-600 dark:hover:text-zinc-200 bg-slate-200/60 dark:bg-zinc-800 p-1 rounded-full transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Quick Filter Action Buttons & Sort Dropdown */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            {/* Price & Stock Drawer Toggle */}
            <button
              onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
              className={`flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-2xl border transition-all duration-300 active:scale-95 whitespace-nowrap shrink-0 ${
                minPrice !== '' || maxPrice !== '' || onlyInStock || isFilterPanelOpen
                  ? 'bg-gradient-to-r from-emerald-800 to-green-800 text-white border-emerald-700 shadow-md shadow-emerald-900/20'
                  : 'bg-slate-50 dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 border-slate-200/80 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-800 hover:border-slate-300'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>فیلتر قیمت و موجودی</span>
              {(minPrice !== '' || maxPrice !== '') && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              )}
            </button>

            {/* Sort Select */}
            <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-slate-700 dark:text-zinc-300 shrink-0">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-500" />
              <select
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value as SortOption)}
                className="bg-transparent border-none text-slate-800 dark:text-zinc-200 font-bold focus:outline-none cursor-pointer text-xs"
              >
                <option value="newest" className="dark:bg-zinc-900">جدیدترین</option>
                <option value="price-asc" className="dark:bg-zinc-900">ارزان‌ترین</option>
                <option value="price-desc" className="dark:bg-zinc-900">گران‌ترین</option>
                <option value="stock-desc" className="dark:bg-zinc-900">بیشترین موجودی</option>
              </select>
            </div>
          </div>
        </div>

        {/* Brand Horizontal Chips Selector */}
        <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-zinc-800/80">
          <span className="text-[11px] font-bold text-slate-400 dark:text-zinc-500 block pr-1">برند خودرو:</span>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <button
              onClick={() => handleBrandChange('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 active:scale-95 whitespace-nowrap shrink-0 ${
                selectedBrand === 'all'
                  ? 'bg-slate-900 dark:bg-zinc-100 text-white dark:text-zinc-900 shadow-md shadow-slate-900/20 dark:shadow-black/40'
                  : 'bg-slate-100/80 dark:bg-zinc-900 text-slate-600 dark:text-zinc-300 hover:bg-slate-200/80 dark:hover:bg-zinc-800'
              }`}
            >
              همه برندها
            </button>
            {carBrands.map((brand) => (
              <button
                key={brand.id}
                onClick={() => handleBrandChange(brand.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 active:scale-95 whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  selectedBrand === brand.id
                    ? 'bg-gradient-to-r from-emerald-800 to-green-800 text-white shadow-md shadow-emerald-900/25'
                    : 'bg-slate-100/80 dark:bg-zinc-900 text-slate-600 dark:text-zinc-300 hover:bg-slate-200/80 dark:hover:bg-zinc-800'
                }`}
              >
                <span>{brand.name}</span>
                {selectedBrand === brand.id && <Check className="w-3.5 h-3.5" />}
              </button>
            ))}
          </div>
        </div>

        {/* Category Horizontal Chips Selector */}
        <div className="space-y-1.5 pt-1">
          <span className="text-[11px] font-bold text-slate-400 dark:text-zinc-500 block pr-1">نوع قطعه:</span>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <button
              onClick={() => handleCategoryChange('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 active:scale-95 whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? 'bg-slate-900 dark:bg-zinc-100 text-white dark:text-zinc-900 shadow-md shadow-slate-900/20 dark:shadow-black/40'
                  : 'bg-slate-100/80 dark:bg-zinc-900 text-slate-600 dark:text-zinc-300 hover:bg-slate-200/80 dark:hover:bg-zinc-800'
              }`}
            >
              همه قطعات
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 active:scale-95 whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-emerald-800 to-green-800 text-white shadow-md shadow-emerald-900/25'
                    : 'bg-slate-100/80 dark:bg-zinc-900 text-slate-600 dark:text-zinc-300 hover:bg-slate-200/80 dark:hover:bg-zinc-800'
                }`}
              >
                <span>{cat.name}</span>
                {selectedCategory === cat.id && <Check className="w-3.5 h-3.5" />}
              </button>
            ))}
          </div>
        </div>

        {/* Expandable Minimal Price & Stock Range Box */}
        {isFilterPanelOpen && (
          <div className="pt-4 border-t border-slate-100 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/60 p-4 rounded-2xl space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Quick Budget Preset Pills */}
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-700 dark:text-zinc-300 block">بازه قیمتی پیشنهادی:</span>
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <button
                    onClick={() => applyPricePreset('', '')}
                    className={`px-3 py-1.5 rounded-lg font-bold text-[11px] transition-all ${
                      isPresetActive('', '')
                        ? 'bg-emerald-700 dark:bg-emerald-600 text-white'
                        : 'bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-700'
                    }`}
                  >
                    همه
                  </button>
                  <button
                    onClick={() => applyPricePreset('', 1000000)}
                    className={`px-3 py-1.5 rounded-lg font-bold text-[11px] transition-all ${
                      isPresetActive('', 1000000)
                        ? 'bg-emerald-700 dark:bg-emerald-600 text-white'
                        : 'bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-700'
                    }`}
                  >
                    زیر ۱ میلیون
                  </button>
                  <button
                    onClick={() => applyPricePreset(1000000, 3000000)}
                    className={`px-3 py-1.5 rounded-lg font-bold text-[11px] transition-all ${
                      isPresetActive(1000000, 3000000)
                        ? 'bg-emerald-700 dark:bg-emerald-600 text-white'
                        : 'bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-700'
                    }`}
                  >
                    ۱ تا ۳ میلیون
                  </button>
                  <button
                    onClick={() => applyPricePreset(3000000, '')}
                    className={`px-3 py-1.5 rounded-lg font-bold text-[11px] transition-all ${
                      isPresetActive(3000000, '')
                        ? 'bg-emerald-700 dark:bg-emerald-600 text-white'
                        : 'bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-700'
                    }`}
                  >
                    بالای ۳ میلیون
                  </button>
                </div>
              </div>

              {/* Stock Toggle */}
              <label className="flex items-center gap-2 cursor-pointer bg-white dark:bg-zinc-800 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-zinc-700 self-start sm:self-auto">
                <CheckCircle2 className={`w-4 h-4 ${onlyInStock ? 'text-emerald-500' : 'text-slate-300 dark:text-zinc-600'}`} />
                <span className="text-xs font-bold text-slate-700 dark:text-zinc-200">فقط قطعات موجود</span>
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="sr-only"
                />
              </label>
            </div>

            {/* Custom Min/Max Inputs */}
            <div className="flex items-center gap-2 max-w-md pt-1">
              <input
                type="number"
                placeholder="حداقل قیمت (تومان)"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value ? Number(e.target.value) : '')}
                className="w-full bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl p-2 px-3 text-xs text-slate-800 dark:text-zinc-200 focus:outline-none focus:border-emerald-600"
              />
              <span className="text-slate-400 dark:text-zinc-500 text-xs font-bold">تا</span>
              <input
                type="number"
                placeholder="حداکثر قیمت (تومان)"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : '')}
                className="w-full bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl p-2 px-3 text-xs text-slate-800 dark:text-zinc-200 focus:outline-none focus:border-emerald-600"
              />
            </div>
          </div>
        )}

        {/* Active Filter Badges */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-zinc-800/80">
            <span className="text-[11px] font-bold text-slate-400 dark:text-zinc-500">فیلترهای فعال:</span>

            {selectedBrand !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold px-2.5 py-1 rounded-xl border border-emerald-200 dark:border-emerald-800/50">
                برند: {carBrands.find(b => b.id === selectedBrand)?.name}
                <button onClick={() => setSelectedBrand('all')} className="hover:text-red-500 mr-0.5">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {selectedCategory !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold px-2.5 py-1 rounded-xl border border-emerald-200 dark:border-emerald-800/50">
                دسته: {categories.find(c => c.id === selectedCategory)?.name}
                <button onClick={() => setSelectedCategory('all')} className="hover:text-red-500 mr-0.5">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {(minPrice !== '' || maxPrice !== '') && (
              <span className="inline-flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold px-2.5 py-1 rounded-xl border border-emerald-200 dark:border-emerald-800/50">
                قیمت: {minPrice !== '' ? formatPrice(Number(minPrice)) : '۰'} تا {maxPrice !== '' ? formatPrice(Number(maxPrice)) : 'بی‌نهایت'}
                <button onClick={() => applyPricePreset('', '')} className="hover:text-red-500 mr-0.5">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {onlyInStock && (
              <span className="inline-flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold px-2.5 py-1 rounded-xl border border-emerald-200 dark:border-emerald-800/50">
                فقط موجود
                <button onClick={() => setOnlyInStock(false)} className="hover:text-red-500 mr-0.5">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {searchQuery && (
              <span className="inline-flex items-center gap-1 bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 text-xs font-bold px-2.5 py-1 rounded-xl">
                عبارت: &quot;{searchQuery}&quot;
                <button onClick={() => setSearchQuery('')} className="hover:text-red-500 mr-0.5">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            <button
              onClick={handleResetFilters}
              className="text-xs text-red-500 hover:text-red-400 font-bold mr-auto transition-colors flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>حذف همه</span>
            </button>
          </div>
        )}
      </div>

      {/* Results Header Info */}
      <div className="flex items-center justify-between mb-6 px-1">
        <h3 className="text-lg md:text-xl font-black text-slate-800 dark:text-zinc-100 flex items-center gap-2">
          <span>لیست محصولات</span>
          <span className="text-xs bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 font-bold px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800/40">
            {isLoading ? 'در حال دریافت...' : `${filteredProducts.length} کالا`}
          </span>
        </h3>

        <button
          onClick={handleManualRefresh}
          disabled={isLoading}
          title="به‌روزرسانی لیست محصولات"
          className="flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 bg-white dark:bg-[#121216] border border-slate-200/80 dark:border-zinc-800 px-3 py-1.5 rounded-xl transition-all shadow-sm active:scale-95 disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-emerald-600' : ''}`} />
          <span className="hidden sm:inline">به‌روزرسانی</span>
        </button>
      </div>

      {/* Loading Skeleton vs Products Grid vs Empty State */}
      {isLoading ? (
        <ProductGridSkeleton count={6} />
      ) : filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 md:gap-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
            /* Enhanced Empty State UI */
            <div className="bg-white dark:bg-[#121216] border border-slate-100 dark:border-zinc-800/90 rounded-[2.5rem] p-8 md:p-12 text-center flex flex-col items-center justify-center my-4 shadow-sm relative overflow-hidden">
              <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950/40 rounded-3xl flex items-center justify-center mb-5 text-emerald-600 border border-emerald-100 dark:border-emerald-800/40 shadow-inner">
                <PackageX className="w-10 h-10" />
              </div>

              <h4 className="text-xl font-black text-slate-800 dark:text-zinc-100 mb-2">
                هیچ قطعه‌ای با این فیلترها یافت نشد
              </h4>
              
              <p className="text-slate-500 dark:text-zinc-400 text-sm max-w-md mb-6 leading-relaxed">
                نتیجه‌ای برای ترکیب فیلترهای انتخابی شما پیدا نشد. می‌توانید با حذف یا بازنشانی فیلترها، تمامی محصولات موجود را مشاهده کنید.
              </p>

              {/* Suggestions Box */}
              <div className="bg-slate-50 dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl p-4 mb-8 max-w-md w-full text-right text-xs space-y-2">
                <span className="font-bold text-slate-700 dark:text-zinc-200 block mb-1">💡 پیشنهاد کارشناسان:</span>
                <ul className="text-slate-600 dark:text-zinc-400 space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>محدوده قیمت تعیین شده را گستره‌تر کنید.</li>
                  <li>در صورت انتخاب برند یا نوع قطعه خاص، حالت «همه» را برگزینید.</li>
                  <li>عبارت جستجو شده در کادر عنوان/کد قطعه را بررسی کنید.</li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md">
                <button
                  onClick={handleResetFilters}
                  className="w-full sm:w-auto bg-gradient-to-r from-emerald-800 to-green-800 hover:from-emerald-700 hover:to-green-700 text-white font-bold text-xs py-3.5 px-6 rounded-2xl transition-all shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2 hover:scale-[1.02]"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>حذف فیلترها و مشاهده همه محصولات</span>
                </button>

                <button
                  onClick={() => alert('تماس با واحد پشتیبانی: ۰۲۱-۸۸۸۸۸۸۸۸')}
                  className="w-full sm:w-auto bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 font-bold text-xs py-3.5 px-5 rounded-2xl transition-all flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-4 h-4 text-slate-500 dark:text-zinc-400" />
                  <span>استعلام تلفنی قطعه</span>
                </button>
              </div>
            </div>
          )}
    </section>
  );
}
