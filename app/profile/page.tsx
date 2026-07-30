'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { 
  User, 
  MapPin, 
  ShoppingBag, 
  Phone, 
  Edit3, 
  Save, 
  CheckCircle2, 
  Clock, 
  Truck, 
  Package, 
  LogOut, 
  ChevronDown, 
  ChevronUp, 
  ExternalLink, 
  Sparkles, 
  Building2, 
  Hash, 
  PlusCircle, 
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useAuth, Order } from '@/context/AuthContext';
import { formatPrice } from '@/lib/data';

export default function ProfilePage() {
  const router = useRouter();
  const { user, orders, updateProfile, logout, addOrder } = useAuth();

  const [activeTab, setActiveTab] = useState<'info' | 'orders' | null>('info');
  const [isEditing, setIsEditing] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form states for profile editing
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [province, setProvince] = useState(user?.province || 'تهران');
  const [city, setCity] = useState(user?.city || 'تهران');
  const [postalAddress, setPostalAddress] = useState(user?.postalAddress || '');
  const [postalCode, setPostalCode] = useState(user?.postalCode || '');

  const toEnglishDigits = (str: string) => {
    return str
      .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d).toString())
      .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d).toString());
  };

  // Expanded order details tracker
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      firstName,
      lastName,
      phone,
      province,
      city,
      postalAddress,
      postalCode
    });
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleCreateSampleOrder = () => {
    addOrder({
      status: 'processing',
      statusText: 'در حال ثبت در انبار مرکزی',
      totalPrice: 1950000,
      trackingCode: '۳۹۸۲۰۱۴۹۲۸۳۴',
      shippingAddress: `${province}، ${city}، ${postalAddress}`,
      items: [
        {
          id: 'sp-1',
          name: 'شمع موتور سوزنی پلاتینیوم چری آریزو ۵',
          partNumber: 'F4J16-3707010',
          price: 1950000,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=500&auto=format&fit=crop&q=80'
        }
      ]
    });
    setActiveTab('orders');
  };

  if (!user?.isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0a0a0c] text-slate-900 dark:text-zinc-100 font-sans">
        <Header />
        <main className="flex-1 flex items-center justify-center p-6 text-center">
          <div className="max-w-md w-full bg-white dark:bg-[#121218] border border-slate-200 dark:border-zinc-800 rounded-[2.5rem] p-8 shadow-xl">
            <User className="w-16 h-16 text-slate-300 dark:text-zinc-600 mx-auto mb-4" />
            <h1 className="text-xl font-bold mb-2">شما وارد حساب کاربری نشده‌اید</h1>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mb-6">
              برای مشاهده اطلاعات پروفایل و لیست سفارشات، ابتدا وارد حساب خود شوید.
            </p>
            <Link
              href="/register"
              className="inline-flex items-center justify-center w-full py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-bold text-sm rounded-2xl shadow-lg shadow-orange-600/20"
            >
              ورود یا ثبت‌نام در مستر یدکی
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0a0a0c] text-slate-900 dark:text-zinc-100 font-sans selection:bg-orange-500 selection:text-white transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:py-12">
        
        {/* Profile Header Banner */}
        <div className="bg-white/80 dark:bg-[#121218]/80 backdrop-blur-2xl border border-slate-200/80 dark:border-zinc-800/80 rounded-[2.5rem] p-6 sm:p-8 mb-8 shadow-xl shadow-slate-900/5 dark:shadow-black/50 relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-gradient-to-tr from-orange-600 to-amber-500 text-white font-black text-2xl sm:text-3xl flex items-center justify-center shadow-lg shadow-orange-600/25 shrink-0 border-2 border-white dark:border-zinc-800">
              {user.firstName ? user.firstName[0] : 'ک'}
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-zinc-100 flex items-center gap-2">
                <span>{user.firstName} {user.lastName}</span>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                  حساب احرازهویت شده
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 font-mono mt-1 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-orange-500" />
                <span>{user.phone}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto border-t sm:border-t-0 border-slate-100 dark:border-zinc-800 pt-4 sm:pt-0">
            <button
              onClick={handleCreateSampleOrder}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-orange-500/10 text-orange-600 dark:text-orange-400 hover:bg-orange-500/20 text-xs font-bold border border-orange-500/20 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>ثبت سفارش آزمایشی</span>
            </button>
            <button
              onClick={() => {
                logout();
                router.push('/register');
              }}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 text-xs font-bold border border-rose-500/20 transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">خروج از حساب</span>
            </button>
          </div>
        </div>

        {/* Saved Toast Notification */}
        <AnimatePresence>
          {saveSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2 backdrop-blur-md"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-500" />
              <span>اطلاعات پروفایل و آدرس پستی با موفقیت ذخیره شد.</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Section: Animated Accordion Boxes */}
        <div className="max-w-5xl mx-auto space-y-6">
          
          {/* ACCORDION ITEM 1: Personal Info & Editable Address */}
          <div className="bg-white/80 dark:bg-[#121218]/80 backdrop-blur-2xl border border-slate-200/80 dark:border-zinc-800/80 rounded-[2.5rem] overflow-hidden shadow-xl shadow-slate-900/5 dark:shadow-black/50 transition-all">
            <button
              type="button"
              onClick={() => setActiveTab(activeTab === 'info' ? null : 'info')}
              className="w-full p-6 sm:p-7 flex items-center justify-between text-right text-slate-800 dark:text-zinc-100 hover:bg-slate-50/80 dark:hover:bg-zinc-800/40 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                  activeTab === 'info'
                    ? 'bg-gradient-to-tr from-orange-700 to-amber-600 dark:from-orange-600 dark:to-amber-500 text-white shadow-lg shadow-orange-700/30 dark:shadow-orange-500/30 scale-105'
                    : 'bg-orange-500/10 text-orange-600 dark:text-orange-500 group-hover:scale-105'
                }`}>
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-black text-slate-800 dark:text-zinc-100">
                    اطلاعات شخصی و آدرس تحویل
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                    مشاهده و ویرایش نام، شماره همراه، آدرس پستی و کدپستی
                  </p>
                </div>
              </div>
              <div className={`p-2.5 rounded-2xl bg-slate-100 dark:bg-zinc-800/80 text-slate-600 dark:text-zinc-300 transition-all duration-300 ${
                activeTab === 'info' ? 'rotate-180 bg-orange-500/10 text-orange-500' : ''
              }`}>
                <ChevronDown className="w-5 h-5" />
              </div>
            </button>

            <AnimatePresence initial={false}>
              {activeTab === 'info' && (
                <motion.div
                  key="info-accordion"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden border-t border-slate-200/60 dark:border-zinc-800/60 bg-slate-50/50 dark:bg-zinc-900/40"
                >
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200/60 dark:border-zinc-800/60">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-bold text-slate-500 dark:text-zinc-400">
                          جهت ارسال دقیق و سریع سفارشات، اطلاعات زیر را بروز نگه دارید.
                        </span>
                      </div>

                      {!isEditing ? (
                        <button
                          type="button"
                          onClick={() => setIsEditing(true)}
                          className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 hover:bg-orange-700 hover:text-white dark:hover:bg-orange-500 text-xs font-bold transition-all shadow-sm"
                        >
                          <Edit3 className="w-4 h-4" />
                          <span>ویرایش اطلاعات</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setIsEditing(false)}
                          className="text-xs font-bold text-slate-400 hover:text-rose-500 transition-colors"
                        >
                          انصراف
                        </button>
                      )}
                    </div>

                    <form onSubmit={handleSaveProfile} className="space-y-6">
                      
                      {/* Name Fields */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-extrabold text-slate-600 dark:text-zinc-400 mb-2">
                            نام
                          </label>
                          <input
                            type="text"
                            disabled={!isEditing}
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            placeholder="نام خود را وارد کنید"
                            className="w-full bg-slate-100/70 dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800 text-slate-800 dark:text-zinc-100 font-bold text-sm py-3.5 px-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 disabled:opacity-75 disabled:cursor-not-allowed transition-all"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-extrabold text-slate-600 dark:text-zinc-400 mb-2">
                            نام خانوادگی
                          </label>
                          <input
                            type="text"
                            disabled={!isEditing}
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            placeholder="نام خانوادگی را وارد کنید"
                            className="w-full bg-slate-100/70 dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800 text-slate-800 dark:text-zinc-100 font-bold text-sm py-3.5 px-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 disabled:opacity-75 disabled:cursor-not-allowed transition-all"
                          />
                        </div>
                      </div>

                      {/* Contact Number & Province */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-extrabold text-slate-600 dark:text-zinc-400 mb-2">
                            شماره همراه
                          </label>
                          <div className="relative">
                            <input
                              type="tel"
                              disabled={!isEditing}
                              value={phone}
                              onChange={(e) => setPhone(toEnglishDigits(e.target.value).replace(/\D/g, ''))}
                              dir="ltr"
                              inputMode="numeric"
                              className="w-full bg-slate-100/70 dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800 text-slate-800 dark:text-zinc-100 font-mono font-bold text-sm py-3.5 px-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 disabled:opacity-75 disabled:cursor-not-allowed transition-all"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-extrabold text-slate-600 dark:text-zinc-400 mb-2">
                            استان
                          </label>
                          <input
                            type="text"
                            disabled={!isEditing}
                            value={province}
                            onChange={(e) => setProvince(e.target.value)}
                            placeholder="مثال: تهران"
                            className="w-full bg-slate-100/70 dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800 text-slate-800 dark:text-zinc-100 font-bold text-sm py-3.5 px-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 disabled:opacity-75 disabled:cursor-not-allowed transition-all"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-extrabold text-slate-600 dark:text-zinc-400 mb-2">
                            شهر
                          </label>
                          <input
                            type="text"
                            disabled={!isEditing}
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="مثال: تهران"
                            className="w-full bg-slate-100/70 dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800 text-slate-800 dark:text-zinc-100 font-bold text-sm py-3.5 px-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 disabled:opacity-75 disabled:cursor-not-allowed transition-all"
                          />
                        </div>
                      </div>

                      {/* Postal Address & Postal Code */}
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-extrabold text-slate-600 dark:text-zinc-400 mb-2 flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-orange-500" />
                            <span>آدرس کامل پستی (پلاک، واحد، بن‌بست)</span>
                          </label>
                          <textarea
                            rows={3}
                            disabled={!isEditing}
                            value={postalAddress}
                            onChange={(e) => setPostalAddress(e.target.value)}
                            placeholder="خیابان، کوچه، پلاک، واحد..."
                            className="w-full bg-slate-100/70 dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800 text-slate-800 dark:text-zinc-100 font-medium text-sm p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 disabled:opacity-75 disabled:cursor-not-allowed transition-all leading-relaxed"
                          />
                        </div>

                        <div className="sm:w-1/2">
                          <label className="block text-xs font-extrabold text-slate-600 dark:text-zinc-400 mb-2 flex items-center gap-1.5">
                            <Hash className="w-4 h-4 text-orange-500" />
                            <span>کد پستی ۱۰ رقمی</span>
                          </label>
                          <input
                            type="text"
                            maxLength={10}
                            disabled={!isEditing}
                            value={postalCode}
                            onChange={(e) => setPostalCode(toEnglishDigits(e.target.value).replace(/\D/g, ''))}
                            placeholder="۱۱۴۵۹۳۸۲۹۱"
                            dir="ltr"
                            inputMode="numeric"
                            className="w-full bg-slate-100/70 dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800 text-slate-800 dark:text-zinc-100 font-mono font-bold text-sm py-3.5 px-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 disabled:opacity-75 disabled:cursor-not-allowed transition-all"
                          />
                        </div>
                      </div>

                      {/* Save Button */}
                      {isEditing && (
                        <div className="pt-4 border-t border-slate-200/60 dark:border-zinc-800/60 flex justify-end">
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            className="bg-gradient-to-r from-orange-700 via-amber-700 to-orange-700 dark:from-orange-600 dark:via-amber-600 dark:to-orange-600 hover:from-orange-800 hover:to-amber-800 dark:hover:from-orange-500 dark:hover:to-amber-500 text-white font-extrabold text-sm py-3.5 px-8 rounded-2xl shadow-lg shadow-orange-700/25 dark:shadow-orange-600/25 transition-all flex items-center gap-2"
                          >
                            <Save className="w-4 h-4" />
                            <span>ذخیره تغییرات مشخصات</span>
                          </motion.button>
                        </div>
                      )}

                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ACCORDION ITEM 2: Orders List */}
          <div className="bg-white/80 dark:bg-[#121218]/80 backdrop-blur-2xl border border-slate-200/80 dark:border-zinc-800/80 rounded-[2.5rem] overflow-hidden shadow-xl shadow-slate-900/5 dark:shadow-black/50 transition-all">
            <button
              type="button"
              onClick={() => setActiveTab(activeTab === 'orders' ? null : 'orders')}
              className="w-full p-6 sm:p-7 flex items-center justify-between text-right text-slate-800 dark:text-zinc-100 hover:bg-slate-50/80 dark:hover:bg-zinc-800/40 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                  activeTab === 'orders'
                    ? 'bg-gradient-to-tr from-orange-700 to-amber-600 dark:from-orange-600 dark:to-amber-500 text-white shadow-lg shadow-orange-700/30 dark:shadow-orange-500/30 scale-105'
                    : 'bg-orange-500/10 text-orange-600 dark:text-orange-500 group-hover:scale-105'
                }`}>
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base sm:text-lg font-black text-slate-800 dark:text-zinc-100">
                      سفارشات من
                    </h2>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20">
                      {orders.length} سفارش
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                    تاریخچه خریدهای ثبت شده، وضعیت مرسوله و کد رهگیری پستی
                  </p>
                </div>
              </div>
              <div className={`p-2.5 rounded-2xl bg-slate-100 dark:bg-zinc-800/80 text-slate-600 dark:text-zinc-300 transition-all duration-300 ${
                activeTab === 'orders' ? 'rotate-180 bg-orange-500/10 text-orange-500' : ''
              }`}>
                <ChevronDown className="w-5 h-5" />
              </div>
            </button>

            <AnimatePresence initial={false}>
              {activeTab === 'orders' && (
                <motion.div
                  key="orders-accordion"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden border-t border-slate-200/60 dark:border-zinc-800/60 bg-slate-50/50 dark:bg-zinc-900/40"
                >
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200/60 dark:border-zinc-800/60">
                      <span className="text-xs font-bold text-slate-500 dark:text-zinc-400">
                        مجموع {orders.length} سفارش ثبت شده در حساب شما
                      </span>
                      <button
                        type="button"
                        onClick={handleCreateSampleOrder}
                        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 text-xs font-bold hover:bg-orange-500/20 transition-all border border-orange-500/20"
                      >
                        <PlusCircle className="w-4 h-4" />
                        <span>ثبت سفارش جدید آزمایشی</span>
                      </button>
                    </div>

                    {orders.length > 0 ? (
                      orders.map((order) => {
                        const isExpanded = expandedOrder === order.id;

                        return (
                          <div
                            key={order.id}
                            className="bg-white dark:bg-[#16161c] border border-slate-200/80 dark:border-zinc-800 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-md transition-all"
                          >
                            {/* Order Summary Row */}
                            <div
                              onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                              className="p-5 sm:p-6 cursor-pointer hover:bg-slate-50/80 dark:hover:bg-zinc-800/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                            >
                              <div className="flex items-start sm:items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-zinc-800 flex items-center justify-center text-slate-700 dark:text-zinc-300 shrink-0 border border-slate-200/60 dark:border-zinc-700/60">
                                  <Package className="w-6 h-6 text-orange-500" />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="font-mono font-black text-sm text-slate-800 dark:text-zinc-100">
                                      {order.orderNumber}
                                    </span>
                                    <span className="text-xs text-slate-400 dark:text-zinc-500">•</span>
                                    <span className="text-xs text-slate-500 dark:text-zinc-400">
                                      {order.date}
                                    </span>
                                  </div>

                                  <div className="flex items-center gap-2">
                                    {order.status === 'processing' && (
                                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                                        <Clock className="w-3.5 h-3.5 animate-pulse" />
                                        <span>{order.statusText}</span>
                                      </span>
                                    )}
                                    {order.status === 'delivered' && (
                                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                        <span>{order.statusText}</span>
                                      </span>
                                    )}
                                    {order.status === 'shipped' && (
                                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 dark:text-sky-400 bg-sky-500/10 px-2.5 py-0.5 rounded-full border border-sky-500/20">
                                        <Truck className="w-3.5 h-3.5" />
                                        <span>{order.statusText}</span>
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 border-slate-100 dark:border-zinc-800/80 pt-3 sm:pt-0">
                                <div className="text-left">
                                  <span className="text-[11px] text-slate-400 dark:text-zinc-500 block">مبلغ کل سفارش</span>
                                  <span className="font-black text-sm text-orange-600 dark:text-orange-400">
                                    {formatPrice(order.totalPrice)}
                                  </span>
                                </div>

                                <button type="button" className="p-2 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400">
                                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                </button>
                              </div>
                            </div>

                            {/* Order Details Accordion */}
                            <AnimatePresence>
                              {isExpanded && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.25 }}
                                  className="border-t border-slate-200/60 dark:border-zinc-800/60 bg-slate-50/50 dark:bg-zinc-900/50 p-5 sm:p-6 space-y-4"
                                >
                                  {/* Shipping Address & Tracking Code */}
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-white dark:bg-[#121218] p-4 rounded-2xl border border-slate-200/60 dark:border-zinc-800">
                                    <div>
                                      <span className="text-slate-400 dark:text-zinc-500 font-bold block mb-1">
                                        آدرس تحویل:
                                      </span>
                                      <p className="text-slate-700 dark:text-zinc-200 leading-relaxed font-medium">
                                        {order.shippingAddress}
                                      </p>
                                    </div>
                                    {order.trackingCode && (
                                      <div>
                                        <span className="text-slate-400 dark:text-zinc-500 font-bold block mb-1">
                                          کد رهگیری پستی:
                                        </span>
                                        <span className="font-mono font-extrabold text-slate-800 dark:text-zinc-200 bg-slate-100 dark:bg-zinc-800 px-2.5 py-1 rounded-lg">
                                          {order.trackingCode}
                                        </span>
                                      </div>
                                    )}
                                  </div>

                                  {/* Items List */}
                                  <div className="space-y-3">
                                    <span className="text-xs font-extrabold text-slate-600 dark:text-zinc-400 block">
                                      اقلام سفارش ({order.items.length}):
                                    </span>
                                    {order.items.map((item) => (
                                      <div
                                        key={item.id}
                                        className="flex items-center gap-3 bg-white dark:bg-[#121218] p-3 rounded-2xl border border-slate-200/60 dark:border-zinc-800"
                                      >
                                        <div className="w-12 h-12 relative rounded-xl overflow-hidden bg-slate-100 dark:bg-zinc-800 shrink-0 border">
                                          <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                            referrerPolicy="no-referrer"
                                          />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                          <h4 className="font-bold text-xs text-slate-800 dark:text-zinc-100 truncate">
                                            {item.name}
                                          </h4>
                                          <div className="flex items-center gap-2 text-[11px] text-slate-400 dark:text-zinc-400 mt-0.5">
                                            <span>کد قطعه: <strong className="font-mono">{item.partNumber}</strong></span>
                                            <span>•</span>
                                            <span>تعداد: {item.quantity}</span>
                                          </div>
                                        </div>
                                        <div className="font-bold text-xs text-orange-600 dark:text-orange-400">
                                          {formatPrice(item.price * item.quantity)}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })
                    ) : (
                      <div className="bg-white dark:bg-[#16161c] border border-slate-200/80 dark:border-zinc-800 rounded-[2.5rem] p-10 text-center text-slate-400 dark:text-zinc-500">
                        <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-30" />
                        <p className="text-sm font-bold">هیچ سفارشی برای شما ثبت نشده است</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Support Bar */}
          <div className="p-5 bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-orange-500/10 border border-orange-500/20 rounded-3xl text-xs text-orange-700 dark:text-orange-300 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-orange-500/20 text-orange-500 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-slate-800 dark:text-zinc-100 block text-sm">
                  پشتیبانی و پیگیری سفارشات مستر یدکی
                </span>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                  در صورت نیاز به مشاوره یا پیگیری مرسوله‌ها، کارشناسان ما پاسخگوی شما هستند.
                </p>
              </div>
            </div>
            <div className="font-mono font-black text-sm bg-white dark:bg-zinc-900 px-4 py-2 rounded-2xl border border-orange-500/30 text-orange-600 dark:text-orange-400 shadow-sm shrink-0">
              ۰۲۱-۱۲۳۴۵۶۷۸
            </div>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
