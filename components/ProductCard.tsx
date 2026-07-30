'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, CheckCircle2, AlertCircle, XCircle, Bell, Check, Flame, Star } from 'lucide-react';
import { formatPrice } from '@/lib/data';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    partNumber: string;
    stock: number;
  };
  rank?: number;
  isBestSeller?: boolean;
  rating?: number;
  salesCount?: number;
}

export default function ProductCard({ product, rank, isBestSeller = true, rating = 4.8, salesCount }: ProductCardProps) {
  const [isAdded, setIsAdded] = useState(false);
  const [isNotified, setIsNotified] = useState(false);

  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAdded) return;
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1800);
  };

  const handleNotifyMe = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isNotified) return;
    setIsNotified(true);
    setTimeout(() => {
      setIsNotified(false);
    }, 2000);
  };

  return (
    <div className={`bg-white dark:bg-[#121216] rounded-2xl border-2 border-emerald-600/60 dark:border-emerald-500/60 hover:border-emerald-600 dark:hover:border-emerald-400 p-2.5 sm:p-3 hover:shadow-xl hover:shadow-emerald-950/10 dark:hover:shadow-emerald-900/20 hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full relative ${isOutOfStock ? 'opacity-90' : ''}`}>
      
      {/* Rank Badge if specified */}
      {rank && (
        <div className="absolute -top-2 -right-1 z-20 bg-gradient-to-r from-red-600 to-orange-600 text-white font-black text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full shadow-md shadow-red-600/30 border-2 border-white dark:border-[#121216] flex items-center gap-1">
          <Flame className="w-2.5 h-2.5 fill-white text-white animate-pulse" />
          <span># {rank}</span>
        </div>
      )}

      <Link href={`/products/${product.id}`} className="block relative aspect-[4/3] bg-slate-50 dark:bg-zinc-900/90 rounded-xl overflow-hidden mb-2 border border-transparent dark:border-zinc-800/50">
        <Image 
          src={product.image} 
          alt={product.name}
          fill
          className={`object-cover group-hover:scale-105 transition-transform duration-500 ease-out ${isOutOfStock ? 'grayscale contrast-75' : ''}`}
          referrerPolicy="no-referrer"
        />

        {/* Stock Status Badge overlay on image */}
        <div className="absolute top-1.5 right-1.5 flex flex-col gap-1 z-10">
          {isOutOfStock ? (
            <span className="inline-flex items-center gap-1 bg-slate-900/85 dark:bg-black/85 backdrop-blur-md text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
              <XCircle className="w-2.5 h-2.5 text-red-400" />
              ناموجود
            </span>
          ) : isLowStock ? (
            <span className="inline-flex items-center gap-1 bg-amber-500/90 backdrop-blur-md text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
              <AlertCircle className="w-2.5 h-2.5 text-amber-100 animate-pulse" />
              ({product.stock})
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 bg-emerald-500/90 backdrop-blur-md text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
              <CheckCircle2 className="w-2.5 h-2.5 text-emerald-100" />
              موجود
            </span>
          )}
        </div>

        {/* Best seller flame tag if no rank */}
        {!rank && isBestSeller && (
          <div className="absolute bottom-1.5 right-1.5 bg-red-600/90 backdrop-blur-md text-white text-[8px] sm:text-[9px] font-black px-1.5 py-0.5 rounded-md flex items-center gap-0.5 shadow-md">
            <Flame className="w-2.5 h-2.5 fill-white text-white" />
            <span>پرفروش</span>
          </div>
        )}
      </Link>
      
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-1 mb-1">
            <span className="text-[9px] text-slate-400 dark:text-zinc-500 font-mono bg-slate-100 dark:bg-zinc-900 px-1 py-0.2 rounded">
              {product.partNumber}
            </span>

            <div className="flex items-center gap-0.5 text-amber-500 text-[9px] font-bold bg-amber-500/10 px-1 py-0.2 rounded">
              <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
              <span>{rating}</span>
            </div>
          </div>

          <Link href={`/products/${product.id}`} className="font-bold text-[11px] sm:text-xs text-slate-800 dark:text-zinc-100 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors line-clamp-2 leading-tight min-h-[2rem]">
            {product.name}
          </Link>
        </div>
        
        <div className="mt-2 pt-1 border-t border-slate-100 dark:border-zinc-800/80">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-slate-400 font-medium">قیمت شرکتی:</span>
            <div className={`font-black text-xs sm:text-sm ${isOutOfStock ? 'text-slate-400 dark:text-zinc-600 line-through' : 'text-emerald-700 dark:text-emerald-400'}`}>
              {formatPrice(product.price)}
            </div>
          </div>
          
          {isOutOfStock ? (
            <button 
              onClick={handleNotifyMe}
              className={`w-full mt-2 flex items-center justify-center gap-1 font-bold text-[11px] py-2 rounded-xl active:scale-95 transition-all duration-300 ${
                isNotified
                  ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20'
                  : 'bg-slate-100 dark:bg-zinc-900 text-slate-500 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-800'
              }`}
            >
              <Bell className={`w-3 h-3 ${isNotified ? 'text-white animate-bounce' : 'text-slate-400'}`} />
              <span>{isNotified ? 'ثبت شد' : 'خبرم کن'}</span>
            </button>
          ) : (
            <button 
              onClick={handleAddToCart}
              className={`w-full mt-2 flex items-center justify-center gap-1 font-extrabold text-[11px] py-2 rounded-xl active:scale-95 transition-all duration-300 ${
                isAdded 
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30' 
                  : 'bg-gradient-to-r from-emerald-800 to-green-800 hover:from-emerald-700 hover:to-green-700 text-white shadow-sm'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-3 h-3 text-white" />
                  <span>افزوده شد!</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-3 h-3" />
                  <span>افزودن به سبد</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
