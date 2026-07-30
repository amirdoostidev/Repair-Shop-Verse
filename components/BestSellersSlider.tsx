'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, ShoppingCart, Check, Star, ChevronRight, ChevronLeft, ShieldCheck, Sparkles, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';
import { products, carBrands, Product } from '@/lib/data';
import { useCart } from '@/context/CartContext';

// Select best seller / popular products
const bestSellerProducts = products.filter(p => p.stock > 0).slice(0, 5);

export default function BestSellersSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();
  const [addedMap, setAddedMap] = useState<Record<string, boolean>>({});
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const activeProduct = bestSellerProducts[currentIndex] || bestSellerProducts[0];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % bestSellerProducts.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + bestSellerProducts.length) % bestSellerProducts.length);
  };

  useEffect(() => {
    if (!isHovered) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 3500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered, currentIndex]);

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, 1);
    setAddedMap((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedMap((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  const brandName = carBrands.find(b => b.id === activeProduct.brandId)?.name || 'قطعات شرکتی';

  return (
    <div className="max-w-7xl mx-auto px-4 my-5 relative">
      {/* Frame Container - Luxury Dark Bezel with Green Accent Glow */}
      <div 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative bg-gradient-to-br from-slate-950 via-[#121815] to-zinc-950 rounded-2xl p-4 sm:p-5 border border-emerald-700/40 dark:border-emerald-600/40 shadow-xl shadow-emerald-950/20 overflow-hidden"
      >
        {/* Glowing Background FX */}
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Top Header Badge & Title */}
        <div className="flex flex-row items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10 relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-800 to-green-600 flex items-center justify-center text-white shadow-md shadow-emerald-900/30 shrink-0">
              <Flame className="w-4.5 h-4.5 text-white fill-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] font-black uppercase tracking-wider text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                  HOT DEALS
                </span>
                <span className="text-[11px] text-zinc-400 font-semibold hidden md:inline">
                  • پرفروش‌ترین قطعات
                </span>
              </div>
              <h2 className="text-sm sm:text-base md:text-lg font-black text-white tracking-tight font-sans mt-0.5">
                محصولات پرفروش و پیشنهادات ویژه
              </h2>
            </div>
          </div>

          {/* Controller buttons & Dots */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 bg-black/40 border border-white/10 rounded-full px-2.5 py-1">
              {bestSellerProducts.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex 
                      ? 'w-4 bg-gradient-to-r from-emerald-500 to-green-500' 
                      : 'w-1.5 bg-white/30 hover:bg-white/60'
                  }`}
                  aria-label={`اسلاید ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={prevSlide}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-emerald-700 text-white flex items-center justify-center transition-all border border-white/10 active:scale-95"
                aria-label="قبلی"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={nextSlide}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-emerald-700 text-white flex items-center justify-center transition-all border border-white/10 active:scale-95"
                aria-label="بعدی"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Slideshow Active Card View */}
        <div className="relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.18, ease: "easeInOut" }}
              className="w-full grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
            >
              {/* Product Image Box */}
              <div className="sm:col-span-4 lg:col-span-3 relative aspect-[16/10] sm:aspect-square rounded-xl overflow-hidden bg-zinc-900 border border-white/10 group max-h-[160px] sm:max-h-[180px] w-full">
                <Image
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute top-2 right-2 bg-emerald-700 text-white text-[9px] font-black px-2 py-0.5 rounded-full flex items-center gap-0.5 shadow-md">
                  <TrendingUp className="w-2.5 h-2.5" />
                  <span>پرفروش</span>
                </div>

                <div className="absolute bottom-2 left-2 bg-black/80 backdrop-blur-md text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-bold px-2 py-0.5 rounded-md">
                  کد: {activeProduct.partNumber}
                </div>
              </div>

              {/* Product Info & Actions */}
              <div className="sm:col-span-8 lg:col-span-9 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                      {brandName}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                      <ShieldCheck className="w-3 h-3" />
                      اصلی
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">
                      <Star className="w-2.5 h-2.5 fill-amber-400" />
                      ۴.۹
                    </span>
                  </div>

                  <Link href={`/products/${activeProduct.id}`} className="block group">
                    <h3 className="text-sm md:text-base font-black text-white group-hover:text-emerald-400 transition-colors leading-snug mb-1.5 line-clamp-1">
                      {activeProduct.name}
                    </h3>
                  </Link>

                  <p className="text-[11px] text-zinc-300 line-clamp-2 leading-relaxed mb-3 opacity-85">
                    {activeProduct.description || 'قطعه اورجینال با دوام عالی و ضمانت اصالت فیزیکی.'}
                  </p>
                </div>

                {/* Price and Cart Button Bar */}
                <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
                  <div>
                    <span className="block text-[10px] text-zinc-400 font-semibold">قیمت ویژه:</span>
                    <span className="text-base sm:text-lg font-black text-emerald-400 font-sans">
                      {formatPrice(activeProduct.price)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/products/${activeProduct.id}`}
                      className="hidden md:inline-flex items-center justify-center text-xs font-bold text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-2 rounded-lg border border-white/10 transition-colors"
                    >
                      جزئیات
                    </Link>

                    <button
                      onClick={(e) => handleAddToCart(activeProduct, e)}
                      className={`flex items-center gap-1.5 font-bold text-xs px-3.5 py-2 rounded-lg transition-all duration-300 shadow-md ${
                        addedMap[activeProduct.id]
                          ? 'bg-emerald-600 text-white shadow-emerald-600/30'
                          : 'bg-gradient-to-r from-emerald-800 to-green-800 hover:from-emerald-700 hover:to-green-700 text-white shadow-emerald-900/20 hover:scale-105 active:scale-95'
                      }`}
                    >
                      {addedMap[activeProduct.id] ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-white animate-in zoom-in-75" />
                          <span>ثبت شد</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>افزودن به سبد</span>
                        </>
                      )}
                    </button>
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
