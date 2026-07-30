'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import AdvancedSearch from '@/components/AdvancedSearch';
import { getProductById, getCategoryById, getSubcategoryById, products, formatPrice, carBrands, carModels } from '@/lib/data';
import { ChevronLeft, CheckCircle2, XCircle, AlertCircle, ShoppingCart, ShieldCheck, Truck, RefreshCw, PhoneCall, Car, Wrench, ArrowRight } from 'lucide-react';

interface ProductDetailPageProps {
  params: Promise<{
    productId: string;
  }>;
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const resolvedParams = use(params);
  const product = getProductById(resolvedParams.productId);

  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    notFound();
  }

  const category = getCategoryById(product.categoryId);
  const subcategory = product.subcategoryId ? getSubcategoryById(product.categoryId, product.subcategoryId) : undefined;

  const brandName = carBrands.find((b) => b.id === product.brandId)?.name || '';
  const modelName = carModels[product.brandId]?.find((m) => m.id === product.modelId)?.name || '';

  // Related products
  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.categoryId === product.categoryId || p.brandId === product.brandId))
    .slice(0, 4);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0d] text-slate-900 dark:text-zinc-100 flex flex-col font-sans">
      <Header />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 py-8 flex-1 w-full">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-zinc-400 mb-6 font-medium flex-wrap">
          <Link href="/" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">خانه</Link>
          <ChevronLeft className="w-3.5 h-3.5" />
          <Link href="/categories" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">دسته‌بندی‌ها</Link>
          {category && (
            <>
              <ChevronLeft className="w-3.5 h-3.5" />
              <Link href={`/categories/${category.id}`} className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">{category.name}</Link>
            </>
          )}
          {category && subcategory && (
            <>
              <ChevronLeft className="w-3.5 h-3.5" />
              <Link href={`/categories/${category.id}/${subcategory.id}`} className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">{subcategory.name}</Link>
            </>
          )}
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="text-emerald-700 dark:text-emerald-400 font-bold truncate max-w-xs">{product.name}</span>
        </nav>

        {/* Product Details Section */}
        <div className="bg-white dark:bg-[#121216] rounded-[2rem] border-2 border-emerald-600/70 dark:border-emerald-500/70 p-5 sm:p-7 md:p-8 shadow-lg shadow-emerald-950/5 dark:shadow-emerald-900/10 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            
            {/* Image Gallery Column - Compact & Optimized */}
            <div className="lg:col-span-5 flex flex-col gap-3.5 w-full max-w-sm lg:max-w-none mx-auto">
              <div className="relative aspect-[4/3] sm:aspect-square max-h-[300px] w-full bg-slate-50 dark:bg-zinc-900/90 rounded-2xl overflow-hidden border-2 border-emerald-600/50 dark:border-emerald-500/50 shadow-md group p-3 flex items-center justify-center">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  priority
                />

                {/* Stock Tag on image */}
                <div className="absolute top-3 right-3 z-10">
                  {product.stock <= 0 ? (
                    <span className="inline-flex items-center gap-1 bg-rose-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md">
                      <XCircle className="w-3.5 h-3.5" />
                      اتمام موجودی
                    </span>
                  ) : product.stock <= 3 ? (
                    <span className="inline-flex items-center gap-1 bg-amber-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md">
                      <AlertCircle className="w-3.5 h-3.5" />
                      موجودی محدود ({product.stock} عدد)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      موجود در انبار
                    </span>
                  )}
                </div>
              </div>

              {/* Vehicle Compatibility Badges */}
              <div className="bg-emerald-50/50 dark:bg-emerald-950/20 p-3.5 rounded-xl border-2 border-emerald-600/40 dark:border-emerald-500/40">
                <span className="text-[11px] font-bold text-slate-600 dark:text-zinc-300 block mb-2 flex items-center gap-1.5">
                  <Car className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>سازگار با خودرو:</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-700/10 dark:bg-emerald-700/20 text-emerald-800 dark:text-emerald-300 text-[11px] font-extrabold border border-emerald-600/30">
                    {brandName}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-200/80 dark:bg-zinc-800 text-slate-800 dark:text-zinc-200 text-[11px] font-extrabold border border-slate-300/50 dark:border-zinc-700">
                    {modelName}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-200/80 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 text-[11px] font-bold border border-slate-300/50 dark:border-zinc-700">
                    کد: {product.partNumber}
                  </span>
                </div>
              </div>
            </div>

            {/* Product Info Column */}
            <div className="lg:col-span-7 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between gap-3 mb-2.5 flex-wrap">
                  <span className="text-[11px] font-mono font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-2.5 py-0.5 rounded-lg border border-emerald-500/30">
                    PART-NO: {product.partNumber}
                  </span>
                  <Link
                    href="/contact"
                    className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 flex items-center gap-1 transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>مشاوره و پشتیبانی تلفنی</span>
                  </Link>
                </div>

                <h1 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-relaxed mb-3">
                  {product.name}
                </h1>

                <p className="text-xs sm:text-xs text-slate-600 dark:text-zinc-300 leading-relaxed font-medium mb-5">
                  {product.description || 'قطعه اورجینال فابریکی خودروهای چینی با بالاترین استاندارد کیفی، مقاومت حرارتی و تطبیق کامل با گیربکس و موتور.'}
                </p>

                {/* Technical Specifications Highlights */}
                {product.specifications && (
                  <div className="mb-5 border-t border-emerald-600/20 dark:border-emerald-500/20 pt-3">
                    <h3 className="text-xs font-extrabold text-slate-800 dark:text-zinc-200 mb-2.5 flex items-center gap-1.5">
                      <Wrench className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>مشخصات و ویژگی‌های اصلی:</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {Object.entries(product.specifications).map(([key, val]) => (
                        <div key={key} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-zinc-900/80 border border-emerald-600/20 dark:border-emerald-500/20">
                          <span className="text-slate-500 dark:text-zinc-400 font-bold text-[11px]">{key}:</span>
                          <span className="text-slate-800 dark:text-zinc-200 font-extrabold text-[11px]">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Price & Buying Block */}
              <div className="bg-emerald-50/30 dark:bg-[#0e1411] p-4 sm:p-5 rounded-2xl border-2 border-emerald-600/50 dark:border-emerald-500/50 mt-2">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <span className="text-[11px] text-slate-500 dark:text-zinc-400 font-bold block mb-0.5">قیمت مصرف کننده:</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                        {formatPrice(product.price)}
                      </span>
                      <span className="text-xs font-bold text-slate-500 dark:text-zinc-400">تومان</span>
                    </div>
                  </div>

                  <div className="text-left">
                    <span className="text-[10px] sm:text-[11px] text-emerald-700 dark:text-emerald-300 font-bold bg-emerald-500/15 px-2.5 py-1 rounded-full block border border-emerald-500/30">
                      ضمانت اصالت و سلامت
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    onClick={handleAddToCart}
                    disabled={product.stock <= 0}
                    className={`py-3 px-5 rounded-xl font-black text-xs transition-all duration-300 flex items-center justify-center gap-2 shadow-md ${
                      addedToCart
                        ? 'bg-emerald-600 text-white'
                        : product.stock > 0
                        ? 'bg-gradient-to-r from-emerald-800 via-emerald-700 to-green-800 hover:from-emerald-700 hover:to-green-700 text-white shadow-emerald-900/20 active:scale-95'
                        : 'bg-slate-300 dark:bg-zinc-800 text-slate-500 dark:text-zinc-500 cursor-not-allowed'
                    }`}
                  >
                    {addedToCart ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>به سبد خرید افزوده شد</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        <span>افزودن به سبد خرید</span>
                      </>
                    )}
                  </button>

                  <Link
                    href="/contact"
                    className="py-3 px-5 rounded-xl bg-slate-900 dark:bg-zinc-800 hover:bg-slate-800 dark:hover:bg-zinc-700 text-white font-extrabold text-xs transition-all flex items-center justify-center gap-2 border-2 border-emerald-600/60 dark:border-emerald-500/60"
                  >
                    <PhoneCall className="w-4 h-4 text-emerald-400" />
                    <span>تماس با کارشناسان فنی</span>
                  </Link>
                </div>

                {/* Trust Badges Bar */}
                <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-emerald-600/20 dark:border-emerald-500/20 text-center text-[10px] sm:text-[11px] font-bold text-slate-600 dark:text-zinc-300">
                  <span className="flex flex-col sm:flex-row items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    ضمانت اصالت
                  </span>
                  <span className="flex flex-col sm:flex-row items-center justify-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    ارسال اکسپرس
                  </span>
                  <span className="flex flex-col sm:flex-row items-center justify-center gap-1">
                    <RefreshCw className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    ۷ روز مهلت بازگشت
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Embedded Advanced Search for continuous shopping */}
        <div className="mb-12">
          <div className="mb-4">
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
              جستجوی قطعه بعدی:
            </h3>
          </div>
          <AdvancedSearch />
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section className="mt-12">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200 dark:border-zinc-800">
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  محصولات مرتبط با این قطعه
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">
                  قطعات موتوری و تعلیق پیشنهادی مناسب برای {brandName} {modelName}
                </p>
              </div>
              <Link
                href="/products"
                className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
              >
                <span>مشاهده همه</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
