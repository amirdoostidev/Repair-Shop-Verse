'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, Wrench, CheckCircle2, XCircle, ArrowLeft, Car, Filter, X, Sparkles, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { carBrands, carModels, products, formatPrice } from '@/lib/data';

interface AdvancedSearchProps {
  initialBrand?: string;
  initialModel?: string;
  initialQuery?: string;
  initialMinPrice?: string;
  initialMaxPrice?: string;
  isCompact?: boolean;
}

export default function AdvancedSearch({ 
  initialBrand = '', 
  initialModel = '', 
  initialQuery = '', 
  initialMinPrice = '', 
  initialMaxPrice = '', 
  isCompact = false 
}: AdvancedSearchProps) {
  const router = useRouter();
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedModel, setSelectedModel] = useState(initialModel);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [minPrice, setMinPrice] = useState(initialMinPrice);
  const [maxPrice, setMaxPrice] = useState(initialMaxPrice);
  const [prevProps, setPrevProps] = useState({ initialBrand, initialModel, initialQuery, initialMinPrice, initialMaxPrice });
  const [isFocused, setIsFocused] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  if (
    prevProps.initialBrand !== initialBrand ||
    prevProps.initialModel !== initialModel ||
    prevProps.initialQuery !== initialQuery ||
    prevProps.initialMinPrice !== initialMinPrice ||
    prevProps.initialMaxPrice !== initialMaxPrice
  ) {
    setPrevProps({ initialBrand, initialModel, initialQuery, initialMinPrice, initialMaxPrice });
    setSelectedBrand(initialBrand);
    setSelectedModel(initialModel);
    setSearchQuery(initialQuery);
    setMinPrice(initialMinPrice);
    setMaxPrice(initialMaxPrice);
  }

  const availableModels = selectedBrand ? carModels[selectedBrand] : [];

  // Close suggestions dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter matching parts
  const filteredProducts = products.filter((product) => {
    const matchesBrand = selectedBrand ? product.brandId === selectedBrand : true;
    const matchesModel = selectedModel ? product.modelId === selectedModel : true;
    const matchesQuery = searchQuery.trim() === '' || 
      product.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      product.partNumber.toLowerCase().includes(searchQuery.trim().toLowerCase());
    const matchesMinPrice = minPrice ? product.price >= Number(minPrice) : true;
    const matchesMaxPrice = maxPrice ? product.price <= Number(maxPrice) : true;

    return matchesBrand && matchesModel && matchesQuery && matchesMinPrice && matchesMaxPrice;
  });

  const showSuggestions = isFocused && searchQuery.trim().length > 0;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsFocused(false);
    const params = new URLSearchParams();
    if (selectedBrand) params.set('brand', selectedBrand);
    if (selectedModel) params.set('model', selectedModel);
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);

    const queryString = params.toString();
    router.push(`/products${queryString ? `?${queryString}` : ''}`);
  };

  const handleSelectProduct = (product: typeof products[0]) => {
    setSearchQuery(product.name);
    setIsFocused(false);
    router.push(`/products/${product.id}`);
  };

  const clearFilters = () => {
    setSelectedBrand('');
    setSelectedModel('');
    setSearchQuery('');
    setMinPrice('');
    setMaxPrice('');
  };

  const hasActiveFilters = selectedBrand || selectedModel || searchQuery || minPrice || maxPrice;

  return (
    <div className="max-w-5xl mx-auto relative z-30 px-2 sm:px-4">
      {/* Main Rectangular Card Container */}
      <div className="relative rounded-2xl bg-white/95 dark:bg-[#121218]/95 backdrop-blur-xl border border-slate-200 dark:border-zinc-800 shadow-xl p-4 md:p-5 transition-all duration-300 overflow-visible group">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-slate-200/80 dark:border-zinc-800/80 relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-700/10 dark:bg-emerald-700/20 border border-emerald-700/20 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shadow-sm">
              <Search className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xs sm:text-sm font-black text-slate-800 dark:text-zinc-100 flex items-center gap-2">
                <span>جستجوی هوشمند و تخصصی قطعات</span>
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-[11px] font-bold text-slate-500 dark:text-zinc-400 hover:text-rose-500 dark:hover:text-rose-400 flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-zinc-800 hover:bg-rose-500/10 dark:hover:bg-rose-500/10 transition-colors border border-slate-200 dark:border-zinc-700"
              >
                <X className="w-3 h-3" />
                <span>پاکسازی فیلترها</span>
              </button>
            )}
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-700/10 border border-emerald-700/20 px-2.5 py-1 rounded-full">
              <Sparkles className="w-3 h-3" />
              استعلام دقیق
            </span>
          </div>
        </div>

        {/* RECTANGULAR QUICK SEARCH FORM */}
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 relative z-10">
          
          {/* Brand Select Box */}
          <div className="bg-slate-100/90 dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 rounded-xl p-2.5 hover:border-emerald-700/50 focus-within:border-emerald-700 focus-within:ring-2 focus-within:ring-emerald-700/20 transition-all duration-300 shadow-sm flex flex-col justify-between min-h-[56px]">
            <label className="text-[10px] font-extrabold text-slate-400 dark:text-zinc-500 flex items-center gap-1 mb-0.5">
              <Car className="w-3 h-3 text-emerald-700 dark:text-emerald-400" />
              <span>برند خودرو</span>
            </label>
            <div className="relative flex items-center">
              <select
                value={selectedBrand}
                onChange={(e) => {
                  setSelectedBrand(e.target.value);
                  setSelectedModel('');
                }}
                className="w-full appearance-none bg-transparent text-slate-800 dark:text-zinc-100 font-bold text-xs focus:outline-none cursor-pointer pr-0.5 pl-5"
              >
                <option value="" className="dark:bg-zinc-900 text-slate-500">همه برندها</option>
                {carBrands.map((brand) => (
                  <option key={brand.id} value={brand.id} className="dark:bg-zinc-900 text-slate-800 dark:text-zinc-200">
                    {brand.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute left-0.5 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Model Select Box */}
          <div className={`bg-slate-100/90 dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 rounded-xl p-2.5 hover:border-emerald-700/50 focus-within:border-emerald-700 focus-within:ring-2 focus-within:ring-emerald-700/20 transition-all duration-300 shadow-sm flex flex-col justify-between min-h-[56px] ${!selectedBrand ? 'opacity-70' : ''}`}>
            <label className="text-[10px] font-extrabold text-slate-400 dark:text-zinc-500 flex items-center gap-1 mb-0.5">
              <Filter className="w-3 h-3 text-emerald-700 dark:text-emerald-400" />
              <span>مدل خودرو</span>
            </label>
            <div className="relative flex items-center">
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                disabled={!selectedBrand}
                className="w-full appearance-none bg-transparent text-slate-800 dark:text-zinc-100 font-bold text-xs focus:outline-none cursor-pointer disabled:cursor-not-allowed pr-0.5 pl-5"
              >
                <option value="" className="dark:bg-zinc-900 text-slate-500">
                  {selectedBrand ? 'همه مدل‌ها' : 'انتخاب برند...'}
                </option>
                {availableModels?.map((model) => (
                  <option key={model.id} value={model.id} className="dark:bg-zinc-900 text-slate-800 dark:text-zinc-200">
                    {model.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute left-0.5 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Search Input Box & Autocomplete Suggestions */}
          <div 
            className="bg-slate-100/90 dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 rounded-xl p-2.5 hover:border-emerald-700/50 focus-within:border-emerald-700 focus-within:ring-2 focus-within:ring-emerald-700/20 transition-all duration-300 shadow-sm relative flex flex-col justify-between min-h-[56px]" 
            ref={dropdownRef}
          >
            <label className="text-[10px] font-extrabold text-slate-400 dark:text-zinc-500 flex items-center gap-1 mb-0.5">
              <Wrench className="w-3 h-3 text-emerald-700 dark:text-emerald-400" />
              <span>نام یا کد فنی قطعه</span>
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              placeholder="مثال: لنت، تسمه تایم..."
              className="w-full bg-transparent text-slate-800 dark:text-zinc-100 font-bold text-xs focus:outline-none placeholder-slate-400 dark:placeholder-zinc-600"
            />

            {/* Suggestions Dropdown */}
            <AnimatePresence>
              {showSuggestions && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 left-0 lg:w-[400px] top-full mt-2 bg-white/95 dark:bg-[#14141a]/95 backdrop-blur-2xl border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-50 divide-y divide-slate-100 dark:divide-zinc-800/60 max-h-80 overflow-y-auto"
                >
                  <div className="px-4 py-2 bg-slate-100/80 dark:bg-zinc-900/80 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-zinc-400">
                    <span>پیشنهادها ({filteredProducts.length})</span>
                    <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold">انتخاب مستقیم</span>
                  </div>

                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => handleSelectProduct(product)}
                        className="p-3 hover:bg-emerald-700/10 cursor-pointer transition-colors flex items-center gap-3 group backdrop-blur-md"
                      >
                        <div className="w-10 h-10 relative rounded-xl overflow-hidden bg-slate-100 dark:bg-zinc-800 shrink-0 border border-slate-200 dark:border-zinc-700 shadow-sm">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-300"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-xs text-slate-800 dark:text-zinc-100 truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                            {product.name}
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                            <span className="font-mono bg-slate-200 dark:bg-zinc-800 px-1 rounded text-[10px] text-slate-600 dark:text-zinc-300">
                              {product.partNumber}
                            </span>
                            <span>•</span>
                            <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                              {formatPrice(product.price)}
                            </span>
                          </div>
                        </div>

                        <div className="shrink-0 flex items-center gap-1">
                          {product.stock > 0 ? (
                            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                              موجود
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/20">
                              ناموجود
                            </span>
                          )}
                          <ArrowLeft className="w-3.5 h-3.5 text-slate-300 group-hover:text-emerald-700 transition-colors" />
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-6 text-center text-slate-400 dark:text-zinc-500 text-xs flex flex-col items-center gap-2">
                      <Wrench className="w-6 h-6 opacity-40 text-slate-400" />
                      <span>قطعه‌ای یافت نشد</span>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Submit Button */}
          <div className="flex items-stretch">
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-800 via-emerald-700 to-green-800 hover:from-emerald-700 hover:to-green-700 text-white font-black text-xs md:text-sm py-2.5 px-3 rounded-xl shadow-md shadow-emerald-900/20 border border-emerald-600/30 transition-all duration-300 flex items-center justify-center gap-2 min-h-[56px]"
            >
              <Search className="w-4 h-4 stroke-[2.5]" />
              <span>جستجوی قطعه</span>
            </motion.button>
          </div>

        </form>
      </div>
    </div>
  );
}
