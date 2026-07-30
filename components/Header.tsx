'use client';

import { useState, useSyncExternalStore } from 'react';
import { ShoppingCart, User, Menu, Phone, Sun, Moon, Search, Layers, X, Flame, HelpCircle, PhoneCall, Wrench, Car, Settings, Zap, Disc, Cog, Sparkles, BadgePercent, ChevronLeft, ShieldCheck, ArrowLeft, LayoutDashboard } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { categories, carBrands, carModels, products } from '@/lib/data';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

const emptySubscribe = () => () => {};
function useIsMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

const categoryIcons: Record<string, React.ElementType> = {
  Wrench,
  Car,
  Settings,
  Zap,
  Disc,
  Cog,
};

function MiniCategoryIcon({ name, className }: { name: string; className?: string }) {
  const Icon = categoryIcons[name] || Car;
  return <Icon className={className} />;
}

const menuContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.05,
    },
  },
} as const;

const menuItemVariants = {
  hidden: { opacity: 0, x: 18 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring' as const,
      damping: 24,
      stiffness: 280,
    },
  },
} as const;

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const { totalItems } = useCart();
  const router = useRouter();
  const mounted = useIsMounted();

  const [headerSearch, setHeaderSearch] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaCategory, setActiveMegaCategory] = useState(categories[0]?.id || 'engine');
  const [isMegaMenuHovered, setIsMegaMenuHovered] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!headerSearch.trim()) return;
    router.push(`/products?q=${encodeURIComponent(headerSearch.trim())}`);
  };

  const selectedMegaCatObj = categories.find((c) => c.id === activeMegaCategory) || categories[0];

  return (
    <>
      <header className="bg-white dark:bg-[#111115] border-b border-slate-100 dark:border-zinc-800/80 shadow-sm sticky top-0 z-40 transition-colors duration-300">
        {/* Top Announcement Bar - Black with Red Font for Special Sale & Admin Link */}
        <div className="bg-black text-red-500 py-2 px-4 text-xs font-black border-b border-red-950/60 shadow-sm relative z-50">
          <div className="max-w-7xl mx-auto flex justify-between items-center gap-3">
            <div className="flex items-center gap-2 overflow-hidden">
              <span className="flex h-2 w-2 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <Flame className="w-3.5 h-3.5 text-red-500 fill-red-500/30 shrink-0" />
              <p className="text-red-500 font-extrabold tracking-wide truncate text-[11px] sm:text-xs">
                فروش ویژه و جشنواره تخفیف‌های اختصاصی - تا ۳۰٪ تخفیف روی تمامی قطعات مصرفی خودروهای چینی!
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {/* Admin Panel Button ONLY in Top Bar */}
              <Link
                href="/admin"
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-900 hover:bg-zinc-800 text-amber-400 hover:text-amber-300 text-[10px] sm:text-[11px] font-extrabold transition-all border border-zinc-700/80 shadow-sm"
                title="ورود به پنل مدیریت با توکن امنیتی"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>پنل مدیریت</span>
              </Link>

              <Link 
                href="/discounts" 
                className="bg-red-600 hover:bg-red-700 text-white font-extrabold px-3 py-1 rounded-full text-[10px] sm:text-[11px] transition-all shadow-md shadow-red-600/30 hover:scale-105 active:scale-95"
              >
                مشاهده تخفیف‌ها
              </Link>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="max-w-7xl mx-auto px-4 py-3.5 sm:py-4">
          <div className="flex items-center justify-between gap-4 sm:gap-6">
            
            {/* Logo */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2.5 rounded-2xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-200 lg:hidden hover:bg-slate-200 dark:hover:bg-zinc-800 transition-colors"
                aria-label="منوی سایت"
              >
                <Menu className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
              </button>

              <Link href="/" className="flex items-center gap-3 group">
                <div className="w-11 h-11 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-800 via-emerald-700 to-green-800 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-900/25 group-hover:scale-105 transition-transform duration-300">
                  <Car className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="font-black text-xl sm:text-2xl text-slate-900 dark:text-white leading-tight group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">یدکی چین</h1>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400 hidden sm:block font-semibold">فروشگاه تخصصی لوازم یدکی خودروهای چینی</p>
                </div>
              </Link>
            </div>

            {/* Desktop Quick Search */}
            <form onSubmit={handleSearchSubmit} className="hidden lg:flex flex-1 max-w-xl relative">
              <input 
                type="text" 
                value={headerSearch}
                onChange={(e) => setHeaderSearch(e.target.value)}
                placeholder="جستجوی نام یا کد فنی قطعه..."
                className="w-full bg-slate-100 dark:bg-zinc-900/90 text-slate-900 dark:text-zinc-100 dark:placeholder-zinc-500 border border-transparent dark:border-zinc-800/80 py-2.5 pr-4 pl-12 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-700 text-xs font-bold"
              />
              <button 
                type="submit"
                className="absolute left-1.5 top-1/2 -translate-y-1/2 p-2 bg-gradient-to-r from-emerald-800 to-green-800 dark:from-emerald-700 dark:to-green-700 text-white rounded-xl hover:shadow-md active:scale-95 transition-all"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Actions & Theme Toggle */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Theme Toggle Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                onClick={toggleTheme}
                title={mounted && theme === 'dark' ? 'حالت روشن' : 'حالت تاریک'}
                aria-label="تغییر تم"
                className="relative p-2.5 border-2 border-emerald-600/70 dark:border-emerald-500/70 hover:border-emerald-600 dark:hover:border-emerald-400 bg-white dark:bg-zinc-900 text-slate-700 dark:text-emerald-400 rounded-2xl transition-all shadow-sm flex items-center justify-center overflow-hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mounted && theme === 'dark' ? (
                    <motion.div
                      key="sun"
                      initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                    >
                      <Sun className="w-4 h-4 text-emerald-400" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                    >
                      <Moon className="w-4 h-4 text-slate-700 dark:text-emerald-400" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              <Link
                href={mounted && user?.isLoggedIn ? '/profile' : '/register'}
                className="flex items-center gap-2.5 p-2 sm:px-4 sm:py-2.5 border-2 border-emerald-600/70 dark:border-emerald-500/70 hover:border-emerald-600 dark:hover:border-emerald-400 bg-white dark:bg-zinc-900 rounded-2xl hover:bg-slate-50 dark:hover:bg-zinc-800 active:scale-95 transition-all duration-200 shadow-sm"
              >
                <User className="w-7 h-7 text-emerald-700 dark:text-emerald-400 shrink-0 stroke-[2.2]" />
                <span className="text-xs font-bold text-slate-700 dark:text-zinc-200 hidden sm:inline">
                  {mounted && user?.isLoggedIn ? (user.firstName ? `پروفایل (${user.firstName})` : 'پروفایل من') : 'ورود / ثبت‌نام'}
                </span>
              </Link>

              <Link 
                href="/cart"
                title="سبد خرید"
                aria-label="سبد خرید"
                className="p-3 bg-gradient-to-r from-emerald-800 to-green-800 dark:from-emerald-700 dark:to-green-700 text-white rounded-2xl hover:shadow-md hover:shadow-emerald-800/25 dark:hover:shadow-emerald-700/25 active:scale-95 transition-all duration-200 relative font-bold flex items-center justify-center"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-2 -right-2 px-1.5 py-0.5 min-w-[21px] h-[21px] bg-red-600 text-white border-2 border-white dark:border-zinc-900 rounded-full flex items-center justify-center text-[10px] font-black shadow-md shadow-red-600/40 leading-none tracking-tighter">
                  {mounted ? totalItems : 0}
                </span>
              </Link>
            </div>

          </div>
        </div>

        {/* DESKTOP NAVIGATION WITH DESKTOP-ONLY MEGA MENU */}
        <nav className="hidden lg:block border-t border-slate-100 dark:border-zinc-800/80 bg-slate-50/50 dark:bg-[#0d0d10] relative">
          <div className="max-w-7xl mx-auto px-4">
            <ul className="flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-zinc-300 py-1.5">
              
              {/* DESKTOP MEGA MENU DROPDOWN TRIGGER */}
              <li 
                className="relative py-1"
                onMouseEnter={() => setIsMegaMenuHovered(true)}
                onMouseLeave={() => setIsMegaMenuHovered(false)}
              >
                <Link 
                  href="/categories" 
                  className={`px-3.5 py-2 rounded-xl text-slate-800 dark:text-zinc-100 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-white dark:hover:bg-zinc-900 transition-all flex items-center gap-1.5 font-extrabold ${
                    isMegaMenuHovered ? 'bg-white dark:bg-zinc-900 text-emerald-700 dark:text-emerald-400 shadow-sm' : ''
                  }`}
                >
                  <Layers className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                  <span>دسته‌بندی قطعات (مگا منو)</span>
                  <ChevronLeft className={`w-3.5 h-3.5 transition-transform duration-200 -rotate-90 ${isMegaMenuHovered ? 'rotate-90 text-emerald-600' : 'text-slate-400'}`} />
                </Link>

                {/* DESKTOP CASCADING CASCADED MEGA MENU CONTAINER (RTL) */}
                <AnimatePresence>
                  {isMegaMenuHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute right-0 top-full pt-1.5 w-[820px] z-50 pointer-events-auto"
                    >
                      <div className="bg-white/95 dark:bg-[#14141a]/95 backdrop-blur-2xl border border-slate-200/90 dark:border-zinc-800 rounded-2xl shadow-xl overflow-hidden p-0 grid grid-cols-12 min-h-[310px]">
                        
                        {/* RIGHT STEP: MAIN CATEGORY NAVIGATION (RTL) */}
                        <div className="col-span-4 bg-slate-50/80 dark:bg-zinc-900/80 border-l border-slate-200/70 dark:border-zinc-800/80 p-2 space-y-0.5">
                          <div className="px-2.5 py-1.5 text-[10px] font-black text-emerald-800 dark:text-emerald-300 uppercase tracking-wider flex items-center justify-between border-b border-slate-200/60 dark:border-zinc-800/80 mb-1">
                            <span>گروه‌های اصلی قطعات</span>
                            <Sparkles className="w-3 h-3 text-emerald-600" />
                          </div>

                          {categories.map((cat) => {
                            const isActive = cat.id === activeMegaCategory;
                            return (
                              <button
                                key={cat.id}
                                onMouseEnter={() => setActiveMegaCategory(cat.id)}
                                onClick={() => router.push(`/categories/${cat.id}`)}
                                className={`w-full text-right py-1.5 px-2.5 rounded-xl flex items-center justify-between transition-all font-extrabold text-[11px] group ${
                                  isActive
                                    ? 'bg-gradient-to-l from-emerald-800 to-green-800 text-white shadow-sm shadow-emerald-900/20'
                                    : 'text-slate-700 dark:text-zinc-200 hover:bg-slate-200/60 dark:hover:bg-zinc-800/80'
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                                    isActive ? 'bg-white/20 text-white' : 'bg-white dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 group-hover:text-emerald-600'
                                  }`}>
                                    <MiniCategoryIcon name={cat.icon} className="w-3.5 h-3.5" />
                                  </div>
                                  <span className="truncate">{cat.name}</span>
                                </div>
                                <ChevronLeft className={`w-3 h-3 transition-transform ${isActive ? 'rotate-180 text-white' : 'text-slate-400 group-hover:text-emerald-600'}`} />
                              </button>
                            );
                          })}
                        </div>

                        {/* LEFT STEP: SUBCATEGORIES & CAR BRANDS CASCADING DISPLAY */}
                        <div className="col-span-8 p-3.5 flex flex-col justify-between">
                          <div>
                            {/* Selected Header */}
                            <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-100 dark:border-zinc-800">
                              <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-lg bg-emerald-700/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold">
                                  <MiniCategoryIcon name={selectedMegaCatObj.icon} className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                                </div>
                                <div>
                                  <h3 className="font-black text-xs text-slate-800 dark:text-zinc-100">
                                    {selectedMegaCatObj.name}
                                  </h3>
                                  <p className="text-[9px] text-slate-400 dark:text-zinc-500">
                                    اصالت شرکتی + ارسال فوری قطعات
                                  </p>
                                </div>
                              </div>

                              <Link
                                href={`/categories/${selectedMegaCatObj.id}`}
                                className="text-[10px] font-black text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
                              >
                                <span>همه قطعات این گروه</span>
                                <ArrowLeft className="w-3 h-3" />
                              </Link>
                            </div>

                            {/* Cascading Subcategories Grid - Bigger and Clears Brands */}
                            <div className="grid grid-cols-2 gap-2.5 my-2">
                              {selectedMegaCatObj.subcategories?.map((sub, idx) => {
                                const subName = typeof sub === 'string' ? sub : sub.name;
                                return (
                                  <Link
                                    key={idx}
                                    href={`/products?category=${selectedMegaCatObj.id}&query=${encodeURIComponent(subName)}`}
                                    className="p-3 rounded-2xl bg-slate-50 dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800/90 hover:border-emerald-700/50 hover:bg-emerald-700/10 dark:hover:bg-emerald-700/15 hover:shadow-md transition-all flex items-center justify-between group"
                                  >
                                    <div className="flex items-center gap-2.5">
                                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-700 dark:bg-emerald-500 group-hover:scale-125 transition-transform shrink-0" />
                                      <span className="font-extrabold text-xs sm:text-sm text-slate-800 dark:text-zinc-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                                        {subName}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <span className="text-[10px] font-extrabold text-slate-400 dark:text-zinc-500 group-hover:text-emerald-600 transition-colors">
                                        اصلی شرکتی
                                      </span>
                                      <ChevronLeft className="w-3.5 h-3.5 text-slate-400 opacity-0 group-hover:opacity-100 group-hover:text-emerald-600 -translate-x-1 group-hover:translate-x-0 transition-all" />
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>

                          {/* Footer Guarantee Bar */}
                          <div className="pt-2 border-t border-slate-100 dark:border-zinc-800/80 flex items-center justify-between text-[10px] text-slate-500 dark:text-zinc-400">
                            <span className="flex items-center gap-1">
                              <ShieldCheck className="w-3 h-3 text-emerald-500" />
                              ضمانت اصالت و تعویض قطعه
                            </span>
                            <span className="text-emerald-700 dark:text-emerald-400 font-extrabold">
                              پشتیبانی: ۰۲۱-۱۲۳۴۵۶۷۸
                            </span>
                          </div>

                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              <li>
                <Link href="/products" className="px-3 py-2 rounded-xl hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-white dark:hover:bg-zinc-900 transition-all flex items-center gap-1.5 font-extrabold group">
                  <span className="inline-flex text-red-500 dark:text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.7)] group-hover:scale-110 transition-transform">
                    <Flame className="w-4 h-4 fill-red-500" />
                  </span>
                  <span className="text-slate-900 dark:text-zinc-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400">محصولات پرفروش</span>
                </Link>
              </li>
              <li>
                <Link href="/discounts" className="px-3 py-2 rounded-xl hover:bg-white dark:hover:bg-zinc-900 transition-all flex items-center gap-1.5 font-black group">
                  <span className="inline-flex text-red-600 dark:text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)] group-hover:scale-110 transition-transform">
                    <BadgePercent className="w-4 h-4 fill-red-500/20 text-red-600 dark:text-red-500" />
                  </span>
                  <span className="text-red-600 dark:text-red-400 group-hover:text-red-700 dark:group-hover:text-red-300">تخفیف ویژه</span>
                </Link>
              </li>
              <li>
                <Link href="/faq" className="px-3 py-2 rounded-xl hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-white dark:hover:bg-zinc-900 transition-all flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-slate-400 dark:text-zinc-500" />
                  <span>سوالات متداول</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="px-3 py-2 rounded-xl hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-white dark:hover:bg-zinc-900 transition-all flex items-center gap-1.5">
                  <PhoneCall className="w-4 h-4 text-slate-400 dark:text-zinc-500" />
                  <span>تماس با ما</span>
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </header>

      {/* Mobile Smart Menu Modal */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -8 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="relative w-full max-w-md bg-white dark:bg-[#121216] max-h-[85vh] rounded-3xl shadow-2xl p-6 flex flex-col z-10 overflow-y-auto border border-slate-200/80 dark:border-zinc-800/80"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-700/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                    <Menu className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                  </div>
                  <span className="font-black text-slate-800 dark:text-white text-base">منوی هوشمند یدکی چین</span>
                </div>
                <button 
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <motion.div 
                variants={menuContainerVariants}
                initial="hidden"
                animate="show"
                className="py-4 space-y-2 flex-1"
              >
                <motion.div variants={menuItemVariants}>
                  <Link 
                    href="/categories" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-200 font-bold text-xs transition-all active:scale-98"
                  >
                    <Layers className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                    <span>مجموعه‌ دسته‌بندی‌ها</span>
                  </Link>
                </motion.div>

                <motion.div variants={menuItemVariants}>
                  <Link 
                    href="/products" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-200 font-bold text-xs transition-all active:scale-98 group"
                  >
                    <motion.span
                      animate={{ scale: [1, 1.25, 1], rotate: [0, -10, 10, 0] }}
                      transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                      className="inline-flex text-red-500 dark:text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.7)]"
                    >
                      <Flame className="w-5 h-5 fill-red-500" />
                    </motion.span>
                    <span>محصولات پرفروش</span>
                  </Link>
                </motion.div>

                <motion.div variants={menuItemVariants}>
                  <Link 
                    href="/discounts" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-red-500/10 text-red-600 dark:text-red-400 font-black text-xs hover:bg-red-500/20 transition-all active:scale-98 group"
                  >
                    <motion.span
                      animate={{ scale: [1, 1.22, 1] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                      className="inline-flex text-red-600 dark:text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]"
                    >
                      <BadgePercent className="w-5 h-5 fill-red-500/20 text-red-500" />
                    </motion.span>
                    <span>تخفیف ویژه</span>
                  </Link>
                </motion.div>

                <motion.div variants={menuItemVariants}>
                  <Link 
                    href="/faq" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-200 font-bold text-xs transition-all active:scale-98"
                  >
                    <HelpCircle className="w-5 h-5 text-slate-400" />
                    <span>سوالات متداول</span>
                  </Link>
                </motion.div>

                <motion.div variants={menuItemVariants}>
                  <Link 
                    href="/contact" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-200 font-bold text-xs transition-all active:scale-98"
                  >
                    <PhoneCall className="w-5 h-5 text-slate-400" />
                    <span>تماس با ما</span>
                  </Link>
                </motion.div>
                
                <motion.div variants={menuItemVariants} className="pt-4 pb-1">
                  <span className="text-[11px] font-bold text-slate-400 dark:text-zinc-500 px-2 block">دسته‌بندی اصلی قطعات</span>
                </motion.div>

                {categories.map((cat) => (
                  <motion.div key={cat.id} variants={menuItemVariants}>
                    <Link 
                      href={`/categories/${cat.id}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-200 font-bold text-xs transition-all active:scale-98 group"
                    >
                      <div className="w-7 h-7 rounded-xl bg-slate-100 dark:bg-zinc-800 flex items-center justify-center text-slate-500 dark:text-zinc-400 group-hover:bg-emerald-700/10 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                        <MiniCategoryIcon name={cat.icon} className="w-4 h-4" />
                      </div>
                      <span>{cat.name}</span>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}




