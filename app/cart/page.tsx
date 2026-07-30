'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/data';
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  ChevronLeft, 
  MapPin, 
  Truck, 
  CreditCard, 
  FileText, 
  CheckCircle2, 
  ShieldCheck, 
  AlertCircle, 
  ArrowRight, 
  Phone, 
  User, 
  Building, 
  Mail, 
  Clock, 
  Printer, 
  Sparkles, 
  Lock, 
  BadgePercent,
  Check,
  Car,
  PackageCheck,
  Copy,
  Tag,
  Shield,
  Zap
} from 'lucide-react';

export default function CartPage() {
  const { 
    items, 
    updateQuantity, 
    removeFromCart, 
    clearCart, 
    subtotal, 
    totalDiscount, 
    finalTotal, 
    address, 
    setAddress, 
    shippingMethod, 
    setShippingMethod, 
    paymentMethod, 
    setPaymentMethod 
  } = useCart();

  // Active Checkout Step: 1 = Cart & Address, 2 = Shipping & Payment, 3 = Pro-Forma Invoice
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);

  // Address edit state
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [addressFormData, setAddressFormData] = useState(address);

  // Discount code state
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; percent: number; amount: number } | null>(null);
  const [discountError, setDiscountError] = useState('');
  const [isApplyingDiscount, setIsApplyingDiscount] = useState(false);

  // Payment processing & completion state
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentStepText, setPaymentStepText] = useState('در حال اتصال به درگاه امن شتاب...');
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [trackingCode, setTrackingCode] = useState('');
  const [copiedTracking, setCopiedTracking] = useState(false);

  const handleAddressSave = (e: React.FormEvent) => {
    e.preventDefault();
    setAddress(addressFormData);
    setIsEditingAddress(false);
  };

  const handleApplyDiscount = (e: React.FormEvent) => {
    e.preventDefault();
    setDiscountError('');
    setIsApplyingDiscount(true);

    setTimeout(() => {
      setIsApplyingDiscount(false);
      const cleanCode = discountCode.trim().toUpperCase();
      if (cleanCode === 'YADAKI10' || cleanCode === 'OFF10' || cleanCode === 'CHINA10') {
        const extraAmount = Math.round(subtotal * 0.1);
        setAppliedDiscount({
          code: cleanCode,
          percent: 10,
          amount: extraAmount
        });
      } else if (cleanCode === 'SPECIAL15' || cleanCode === 'YADAKI15') {
        const extraAmount = Math.round(subtotal * 0.15);
        setAppliedDiscount({
          code: cleanCode,
          percent: 15,
          amount: extraAmount
        });
      } else {
        setDiscountError('کد تخفیف وارد شده معتبر نیست (کد تست: YADAKI10)');
      }
    }, 600);
  };

  // Final calculated total considering optional extra applied discount code
  const extraDiscountAmount = appliedDiscount ? appliedDiscount.amount : 0;
  const calculatedGrandTotal = Math.max(0, finalTotal - extraDiscountAmount);

  const handleProceedToPayment = () => {
    setIsProcessingPayment(true);
    setPaymentStepText('در حال ایجاد شناسه پرداخت امن (SSL)...');

    setTimeout(() => {
      setPaymentStepText(`انتقال به درگاه ${paymentMethod === 'bank-melli' ? 'سداد بانک ملی' : 'زرین‌پال'}...`);
    }, 1200);

    setTimeout(() => {
      setPaymentStepText('در حال تایید نهایی تراکنش...');
    }, 2200);

    setTimeout(() => {
      setIsProcessingPayment(false);
      setOrderCompleted(true);
      setTrackingCode(`YAK-${Math.floor(100000 + Math.random() * 900000)}`);
      clearCart();
    }, 3200);
  };

  const handleCopyTracking = () => {
    if (trackingCode) {
      navigator.clipboard.writeText(trackingCode);
      setCopiedTracking(true);
      setTimeout(() => setCopiedTracking(false), 2000);
    }
  };

  const todayDateStr = new Date().toLocaleDateString('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0c] text-slate-900 dark:text-zinc-100 flex flex-col font-sans dir-rtl transition-colors duration-500">
      <Header />

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:py-10 flex-1 w-full space-y-8">
        
        {/* Page Title & Breadcrumb */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-zinc-800/80 pb-6"
        >
          <div>
            <nav className="flex items-center gap-2 text-xs text-slate-400 dark:text-zinc-500 mb-2 font-medium">
              <Link href="/" className="hover:text-orange-500 transition-colors">خانه</Link>
              <ChevronLeft className="w-3.5 h-3.5" />
              <span className="text-orange-500 font-bold">سبد خرید و ثبت سفارش</span>
            </nav>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
              <div className="p-2 bg-orange-500/10 rounded-2xl text-orange-500 border border-orange-500/20">
                <ShoppingCart className="w-5 h-5" />
              </div>
              <span>مراحل تکمیل خرید آنلاین</span>
            </h1>
          </div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-zinc-300 bg-white dark:bg-zinc-900/90 px-4 py-2.5 rounded-2xl border border-slate-200/80 dark:border-zinc-800 shadow-sm"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-500 animate-pulse" />
            <span>پرداخت امن و تحویل با ضمانت ۱۰۰٪ اصالت قطعه</span>
          </motion.div>
        </motion.div>

        {/* ========================================================= */}
        {/* STEP PROGRESS BAR (نوار پیشرفت مراحل ۳ گانه) */}
        {/* ========================================================= */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white dark:bg-[#111116] rounded-3xl p-5 sm:p-7 border border-slate-200/80 dark:border-zinc-800 shadow-sm relative overflow-hidden"
        >
          <div className="relative flex items-center justify-between max-w-3xl mx-auto">
            {/* Background connecting bar */}
            <div className="absolute top-5 left-8 right-8 h-1.5 bg-slate-100 dark:bg-zinc-800/80 -z-0 rounded-full" />
            
            {/* Animated active bar */}
            <motion.div 
              className="absolute top-5 right-8 h-1.5 bg-gradient-to-l from-orange-500 via-amber-500 to-emerald-500 rounded-full -z-0 shadow-sm shadow-orange-500/30"
              initial={false}
              animate={{
                width: currentStep === 1 ? '0%' : currentStep === 2 ? '50%' : '100%'
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            />

            {/* Step 1 Circle */}
            <button 
              onClick={() => currentStep > 1 && !orderCompleted && setCurrentStep(1)}
              disabled={orderCompleted}
              className={`relative z-10 flex flex-col items-center gap-2 group transition-all ${currentStep > 1 ? 'cursor-pointer' : ''}`}
            >
              <motion.div 
                whileHover={{ scale: currentStep > 1 ? 1.1 : 1 }}
                whileTap={{ scale: 0.95 }}
                className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black text-sm transition-all shadow-md relative ${
                  currentStep === 1
                    ? 'bg-gradient-to-tr from-orange-600 to-amber-600 text-white shadow-orange-600/30 ring-4 ring-orange-500/20'
                    : currentStep > 1
                    ? 'bg-emerald-600 text-white shadow-emerald-600/20'
                    : 'bg-slate-100 dark:bg-zinc-800 text-slate-400'
                }`}
              >
                {currentStep > 1 ? (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    <Check className="w-5 h-5 stroke-[3]" />
                  </motion.div>
                ) : (
                  '۱'
                )}
                {currentStep === 1 && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full animate-ping" />
                )}
              </motion.div>
              <span className={`text-xs font-black transition-colors ${
                currentStep === 1 ? 'text-orange-600 dark:text-orange-400' : 'text-slate-700 dark:text-zinc-300'
              }`}>
                سبد خرید و آدرس
              </span>
              <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium hidden sm:block">
                مشاهده قطعات و نشانی
              </span>
            </button>

            {/* Step 2 Circle */}
            <button 
              onClick={() => currentStep > 2 && !orderCompleted && setCurrentStep(2)}
              disabled={currentStep < 2 || orderCompleted}
              className={`relative z-10 flex flex-col items-center gap-2 group transition-all ${currentStep > 2 ? 'cursor-pointer' : ''}`}
            >
              <motion.div 
                whileHover={{ scale: currentStep > 2 ? 1.1 : 1 }}
                whileTap={{ scale: 0.95 }}
                className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black text-sm transition-all shadow-md relative ${
                  currentStep === 2
                    ? 'bg-gradient-to-tr from-orange-600 to-amber-600 text-white shadow-orange-600/30 ring-4 ring-orange-500/20'
                    : currentStep > 2
                    ? 'bg-emerald-600 text-white shadow-emerald-600/20'
                    : 'bg-slate-100 dark:bg-zinc-800 text-slate-400 dark:text-zinc-600'
                }`}
              >
                {currentStep > 2 ? (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    <Check className="w-5 h-5 stroke-[3]" />
                  </motion.div>
                ) : (
                  '۲'
                )}
                {currentStep === 2 && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full animate-ping" />
                )}
              </motion.div>
              <span className={`text-xs font-black transition-colors ${
                currentStep === 2 ? 'text-orange-600 dark:text-orange-400' : 'text-slate-700 dark:text-zinc-300'
              }`}>
                ارسال و پرداخت
              </span>
              <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium hidden sm:block">
                شیوه پست و درگاه
              </span>
            </button>

            {/* Step 3 Circle */}
            <div className="relative z-10 flex flex-col items-center gap-2">
              <motion.div 
                className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black text-sm transition-all shadow-md relative ${
                  currentStep === 3
                    ? 'bg-gradient-to-tr from-orange-600 to-amber-600 text-white shadow-orange-600/30 ring-4 ring-orange-500/20'
                    : orderCompleted
                    ? 'bg-emerald-600 text-white shadow-emerald-600/20'
                    : 'bg-slate-100 dark:bg-zinc-800 text-slate-400 dark:text-zinc-600'
                }`}
              >
                {orderCompleted ? (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    <Check className="w-5 h-5 stroke-[3]" />
                  </motion.div>
                ) : (
                  '۳'
                )}
                {currentStep === 3 && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full animate-ping" />
                )}
              </motion.div>
              <span className={`text-xs font-black transition-colors ${
                currentStep === 3 ? 'text-orange-600 dark:text-orange-400' : 'text-slate-700 dark:text-zinc-300'
              }`}>
                پیش‌فاکتور و تایید
              </span>
              <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium hidden sm:block">
                صدور و پرداخت نهایی
              </span>
            </div>

          </div>
        </motion.div>

        {/* ORDER SUCCESS RECEIPT VIEW */}
        {orderCompleted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="bg-white dark:bg-[#111116] rounded-3xl p-6 sm:p-10 border border-emerald-500/30 shadow-2xl max-w-3xl mx-auto text-center space-y-6 relative overflow-hidden"
          >
            {/* Background glowing aura */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/10 blur-3xl pointer-events-none rounded-full" />

            <motion.div 
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
              className="w-20 h-20 bg-emerald-500/10 border-2 border-emerald-500/30 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20"
            >
              <PackageCheck className="w-10 h-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-black px-4 py-1.5 rounded-full border border-emerald-500/20 inline-flex items-center gap-1.5 mb-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                پرداخت آنلاین با موفقیت ثبت شد
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-2">
                سفارش شما با موفقیت ثبت گردید!
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 font-medium max-w-md mx-auto leading-relaxed">
                پیش‌فاکتور رسمی خرید صادر شد. قطعات سفارشی شما پس از بررسی اصالت فنی، به شرکت پست انتخابی تحویل داده خواهد شد.
              </p>
            </motion.div>

            {/* Tracking detail box */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-slate-50 dark:bg-zinc-900/80 p-5 sm:p-6 rounded-2xl border border-slate-200/80 dark:border-zinc-800 text-right space-y-3.5 relative"
            >
              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-zinc-800 pb-3">
                <span className="text-xs font-bold text-slate-500 dark:text-zinc-400">کد پیگیری تراکنش شتاب:</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-black text-sm sm:text-base text-orange-500 bg-orange-500/10 px-3 py-1 rounded-xl border border-orange-500/20">
                    {trackingCode}
                  </span>
                  <button
                    onClick={handleCopyTracking}
                    className="p-1.5 bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 rounded-lg hover:bg-orange-500 hover:text-white transition-colors"
                    title="کپی کد پیگیری"
                  >
                    {copiedTracking ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-zinc-800 pb-3">
                <span className="text-xs font-bold text-slate-500 dark:text-zinc-400">تاریخ ثبت فاکتور:</span>
                <span className="text-xs font-bold text-slate-800 dark:text-zinc-200">{todayDateStr}</span>
              </div>

              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-zinc-800 pb-3">
                <span className="text-xs font-bold text-slate-500 dark:text-zinc-400">روش ارسال انتخابی:</span>
                <span className="text-xs font-bold text-slate-800 dark:text-zinc-200 flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-orange-500" />
                  {shippingMethod === 'tipax' ? 'تیپاکس (پس‌کرایه اکسپرس)' : 'چاپار (پس‌کرایه اختصاصی)'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 dark:text-zinc-400">آدرس تحویل‌گیرنده:</span>
                <span className="text-xs font-bold text-slate-800 dark:text-zinc-200 text-left max-w-xs truncate">
                  {address.city}، {address.addressDetail}
                </span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2"
            >
              <button
                onClick={() => window.print()}
                className="w-full sm:w-auto px-6 py-3 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 font-extrabold text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>چاپ پیش‌فاکتور</span>
              </button>
              <Link
                href="/products"
                className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-orange-600/25 hover:from-orange-500 hover:to-amber-500 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Car className="w-4 h-4" />
                <span>خرید قطعات بیشتر</span>
              </Link>
            </motion.div>
          </motion.div>
        ) : (
          /* REGULAR 3-STEP CHECKOUT FLOW */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* MAIN CONTENT AREA (Left 8 Columns) */}
            <div className="lg:col-span-8 space-y-6">
              
              <AnimatePresence mode="wait">
                {/* ========================================================= */}
                {/* STEP 1: CART ITEMS & ADDRESS CONFIRMATION */}
                {/* ========================================================= */}
                {currentStep === 1 && (
                  <motion.div 
                    key="step1"
                    initial={{ opacity: 0, x: -15 }} 
                    animate={{ opacity: 1, x: 0 }} 
                    exit={{ opacity: 0, x: 15 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    
                    {/* Cart Items Card */}
                    <div className="bg-white dark:bg-[#111116] rounded-3xl p-5 sm:p-6 border border-slate-200/80 dark:border-zinc-800 shadow-sm space-y-5">
                      <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800/80 pb-4">
                        <div className="flex items-center gap-2.5">
                          <div className="p-2 bg-orange-500/10 text-orange-500 rounded-xl">
                            <ShoppingCart className="w-5 h-5" />
                          </div>
                          <div>
                            <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
                              اقلام انتخاب‌شده در سبد خرید
                            </h2>
                            <p className="text-[11px] text-slate-400">تعداد کل: {items.reduce((acc, i) => acc + i.quantity, 0)} قطعه</p>
                          </div>
                        </div>

                        {items.length > 0 && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={clearCart}
                            className="text-xs font-bold text-rose-500 hover:text-rose-600 dark:hover:text-rose-400 flex items-center gap-1.5 px-3 py-1.5 bg-rose-500/10 rounded-xl border border-rose-500/20 transition-all cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>خالی کردن سبد</span>
                          </motion.button>
                        )}
                      </div>

                      {items.length > 0 ? (
                        <div className="divide-y divide-slate-100 dark:divide-zinc-800/80">
                          <AnimatePresence>
                            {items.map((item) => (
                              <motion.div 
                                key={item.id} 
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: 30, height: 0 }}
                                transition={{ duration: 0.25 }}
                                className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 first:pt-0 last:pb-0"
                              >
                                
                                {/* Product Info */}
                                <div className="flex items-center gap-3">
                                  <div className="w-20 h-20 bg-slate-100 dark:bg-zinc-900 rounded-2xl overflow-hidden border border-slate-200/60 dark:border-zinc-800 shrink-0 relative group">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                                    <div className="absolute top-1 right-1 bg-black/60 text-white text-[9px] font-bold px-1.5 py-0.5 rounded backdrop-blur-sm">
                                      اصلی
                                    </div>
                                  </div>
                                  <div>
                                    <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-zinc-500 bg-slate-100 dark:bg-zinc-900 px-2 py-0.5 rounded">
                                      {item.product.partNumber}
                                    </span>
                                    <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white mt-1 leading-snug">
                                      {item.product.name}
                                    </h3>
                                    <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-zinc-400 mt-1">
                                      <span>قیمت واحد: {formatPrice(item.product.price)}</span>
                                      <span className="text-emerald-500 font-bold flex items-center gap-1">
                                        <Zap className="w-3 h-3" /> موجود در انبار
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                {/* Controls & Price */}
                                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-0 border-slate-100 dark:border-zinc-800/80 pt-3 sm:pt-0">
                                  {/* Quantity Picker */}
                                  <div className="flex items-center gap-2 bg-slate-100 dark:bg-zinc-900 p-1.5 rounded-xl border border-slate-200/80 dark:border-zinc-800">
                                    <motion.button
                                      whileHover={{ scale: 1.1 }}
                                      whileTap={{ scale: 0.85 }}
                                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                      className="w-7 h-7 rounded-lg bg-white dark:bg-zinc-800 text-slate-800 dark:text-zinc-200 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors cursor-pointer shadow-sm"
                                    >
                                      <Plus className="w-3.5 h-3.5" />
                                    </motion.button>
                                    <span className="font-extrabold text-xs px-2 min-w-[20px] text-center text-slate-900 dark:text-white">
                                      {item.quantity}
                                    </span>
                                    <motion.button
                                      whileHover={{ scale: 1.1 }}
                                      whileTap={{ scale: 0.85 }}
                                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                      className="w-7 h-7 rounded-lg bg-white dark:bg-zinc-800 text-slate-800 dark:text-zinc-200 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-colors cursor-pointer shadow-sm"
                                    >
                                      {item.quantity === 1 ? <Trash2 className="w-3.5 h-3.5 text-rose-500" /> : <Minus className="w-3.5 h-3.5" />}
                                    </motion.button>
                                  </div>

                                  {/* Total line price */}
                                  <div className="text-left">
                                    <div className="text-[10px] text-slate-400 dark:text-zinc-500">جمع قیمت</div>
                                    <div className="text-sm font-black text-slate-900 dark:text-white">
                                      {formatPrice(item.product.price * item.quantity)}
                                    </div>
                                  </div>
                                </div>

                              </motion.div>
                            ))}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <div className="text-center py-12 space-y-4">
                          <div className="w-16 h-16 bg-slate-100 dark:bg-zinc-900 rounded-2xl flex items-center justify-center text-slate-400 mx-auto">
                            <ShoppingCart className="w-8 h-8" />
                          </div>
                          <h3 className="font-extrabold text-sm text-slate-700 dark:text-zinc-300">سبد خرید شما خالی است</h3>
                          <p className="text-xs text-slate-400 max-w-sm mx-auto">می‌توانید با ورود به لیست قطعات، لوازم مورد نظر خود را انتخاب کرده و به سبد خرید بیفزایید.</p>
                          <Link
                            href="/products"
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-600 text-white font-extrabold text-xs rounded-xl shadow-md hover:bg-orange-500 transition-all"
                          >
                            <Car className="w-4 h-4" />
                            <span>مشاهده همه قطعات</span>
                          </Link>
                        </div>
                      )}
                    </div>

                    {/* Discount Code Box */}
                    <div className="bg-white dark:bg-[#111116] rounded-3xl p-5 sm:p-6 border border-slate-200/80 dark:border-zinc-800 shadow-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                          <Tag className="w-4 h-4 text-orange-500" />
                          <span>کد تخفیف دارید؟</span>
                        </label>
                        <span className="text-[10px] font-bold text-slate-400">کد تست: YADAKI10</span>
                      </div>

                      <form onSubmit={handleApplyDiscount} className="flex gap-2">
                        <input
                          type="text"
                          placeholder="مثلاً YADAKI10"
                          value={discountCode}
                          onChange={(e) => setDiscountCode(e.target.value)}
                          className="flex-1 bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 dark:text-white uppercase placeholder:lowercase focus:outline-none focus:border-orange-500 transition-colors"
                        />
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          disabled={isApplyingDiscount || !discountCode.trim()}
                          className="px-5 py-2.5 bg-slate-900 dark:bg-zinc-800 hover:bg-orange-600 text-white font-extrabold text-xs rounded-xl transition-all disabled:opacity-50 cursor-pointer flex items-center gap-1.5"
                        >
                          {isApplyingDiscount ? (
                            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                          )}
                          <span>اعمال کد</span>
                        </motion.button>
                      </form>

                      {discountError && (
                        <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {discountError}
                        </p>
                      )}

                      {appliedDiscount && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex items-center justify-between bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl text-xs text-emerald-600 dark:text-emerald-400 font-bold"
                        >
                          <span className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            کد تخفیف {appliedDiscount.code} ({appliedDiscount.percent}٪) اعمال گردید!
                          </span>
                          <span>- {formatPrice(appliedDiscount.amount)}</span>
                        </motion.div>
                      )}
                    </div>

                    {/* Address Confirmation Box */}
                    <div className="bg-white dark:bg-[#111116] rounded-3xl p-5 sm:p-6 border border-slate-200/80 dark:border-zinc-800 shadow-sm space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800/80 pb-4">
                        <div className="flex items-center gap-2">
                          <div className="p-2 bg-orange-500/10 text-orange-500 rounded-xl">
                            <MapPin className="w-5 h-5" />
                          </div>
                          <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
                            تایید آدرس و اطلاعات تحویل‌گیرنده
                          </h2>
                        </div>
                        <button
                          onClick={() => setIsEditingAddress(!isEditingAddress)}
                          className="text-xs font-bold text-orange-600 dark:text-orange-400 hover:underline cursor-pointer"
                        >
                          {isEditingAddress ? 'انصراف' : 'ویرایش آدرس'}
                        </button>
                      </div>

                      <AnimatePresence mode="wait">
                        {!isEditingAddress ? (
                          <motion.div 
                            key="view-address"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="bg-slate-50 dark:bg-zinc-900/80 p-4 rounded-2xl border border-slate-200/60 dark:border-zinc-800/80 space-y-3"
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                              <div className="flex items-center gap-2">
                                <User className="w-4 h-4 text-slate-400" />
                                <span className="text-slate-500">تحویل‌گیرنده:</span>
                                <span className="font-bold text-slate-800 dark:text-zinc-200">{address.fullName}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4 text-slate-400" />
                                <span className="text-slate-500">شماره تماس:</span>
                                <span className="font-bold text-slate-800 dark:text-zinc-200 font-mono">{address.phone}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Building className="w-4 h-4 text-slate-400" />
                                <span className="text-slate-500">استان و شهر:</span>
                                <span className="font-bold text-slate-800 dark:text-zinc-200">{address.province} - {address.city}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-slate-400" />
                                <span className="text-slate-500">کد پستی:</span>
                                <span className="font-bold text-slate-800 dark:text-zinc-200 font-mono">{address.postalCode}</span>
                              </div>
                            </div>

                            <div className="pt-2 border-t border-slate-200/80 dark:border-zinc-800 text-xs">
                              <span className="text-slate-500">آدرس دقیق پستی: </span>
                              <span className="font-bold text-slate-800 dark:text-zinc-200 leading-relaxed">{address.addressDetail}</span>
                            </div>

                            {address.notes && (
                              <div className="text-[11px] text-amber-600 dark:text-amber-400 bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20">
                                <strong>توضیحات سفارش: </strong> {address.notes}
                              </div>
                            )}
                          </motion.div>
                        ) : (
                          /* Address Form */
                          <motion.form 
                            key="edit-address"
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            onSubmit={handleAddressSave} 
                            className="space-y-4 pt-2"
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-1">نام و نام خانوادگی</label>
                                <input 
                                  type="text" 
                                  required
                                  value={addressFormData.fullName} 
                                  onChange={(e) => setAddressFormData({...addressFormData, fullName: e.target.value})}
                                  className="w-full bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-white"
                                />
                              </div>
                              <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-1">شماره همراه تحویل‌گیرنده</label>
                                <input 
                                  type="text" 
                                  required
                                  value={addressFormData.phone} 
                                  onChange={(e) => setAddressFormData({...addressFormData, phone: e.target.value})}
                                  className="w-full bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-white font-mono"
                                />
                              </div>
                              <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-1">استان</label>
                                <input 
                                  type="text" 
                                  required
                                  value={addressFormData.province} 
                                  onChange={(e) => setAddressFormData({...addressFormData, province: e.target.value})}
                                  className="w-full bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-white"
                                />
                              </div>
                              <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-1">شهر</label>
                                <input 
                                  type="text" 
                                  required
                                  value={addressFormData.city} 
                                  onChange={(e) => setAddressFormData({...addressFormData, city: e.target.value})}
                                  className="w-full bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-white"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-1">کد پستی ۱۰ رقمی</label>
                              <input 
                                type="text" 
                                required
                                value={addressFormData.postalCode} 
                                onChange={(e) => setAddressFormData({...addressFormData, postalCode: e.target.value})}
                                className="w-full bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-white font-mono"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-1">آدرس کامل پستی (خیابان، کوچه، پلاک، واحد)</label>
                              <textarea 
                                rows={2}
                                required
                                value={addressFormData.addressDetail} 
                                onChange={(e) => setAddressFormData({...addressFormData, addressDetail: e.target.value})}
                                className="w-full bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-white leading-relaxed"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-1">توضیحات و یادداشت پستی (اختیاری)</label>
                              <input 
                                type="text" 
                                value={addressFormData.notes || ''} 
                                onChange={(e) => setAddressFormData({...addressFormData, notes: e.target.value})}
                                className="w-full bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-white"
                              />
                            </div>

                            <div className="flex justify-end gap-2 pt-2">
                              <button
                                type="button"
                                onClick={() => setIsEditingAddress(false)}
                                className="px-4 py-2 bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 font-bold text-xs rounded-xl cursor-pointer"
                              >
                                انصراف
                              </button>
                              <button
                                type="submit"
                                className="px-5 py-2 bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer"
                              >
                                ذخیره آدرس جدید
                              </button>
                            </div>
                          </motion.form>
                        )}
                      </AnimatePresence>
                    </div>

                  </motion.div>
                )}

                {/* ========================================================= */}
                {/* STEP 2: SHIPPING METHOD & PAYMENT SELECTION */}
                {/* ========================================================= */}
                {currentStep === 2 && (
                  <motion.div 
                    key="step2"
                    initial={{ opacity: 0, x: -15 }} 
                    animate={{ opacity: 1, x: 0 }} 
                    exit={{ opacity: 0, x: 15 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    
                    {/* Shipping Method Grid */}
                    <div className="bg-white dark:bg-[#111116] rounded-3xl p-5 sm:p-6 border border-slate-200/80 dark:border-zinc-800 shadow-sm space-y-4">
                      <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-zinc-800/80 pb-4">
                        <div className="p-2 bg-orange-500/10 text-orange-500 rounded-xl">
                          <Truck className="w-5 h-5" />
                        </div>
                        <div>
                          <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
                            انتخاب روش ارسال (پس‌کرایه)
                          </h2>
                          <p className="text-xs text-slate-400">هزینه ارسال به صورت پس‌کرایه در محل تحویل دریافت می‌گردد.</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        {/* Tipax Option */}
                        <motion.label 
                          whileHover={{ scale: 1.015, y: -2 }}
                          whileTap={{ scale: 0.985 }}
                          onClick={() => setShippingMethod('tipax')}
                          className={`p-5 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between space-y-3 ${
                            shippingMethod === 'tipax'
                              ? 'border-orange-500 bg-orange-500/5 dark:bg-orange-500/10 shadow-lg shadow-orange-500/10 ring-2 ring-orange-500/30'
                              : 'border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 bg-slate-50/50 dark:bg-zinc-900/50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-9 h-9 rounded-xl bg-red-500/10 text-red-600 font-black text-xs flex items-center justify-center border border-red-500/20">
                                T
                              </div>
                              <div>
                                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">ارسال با تیپاکس</h3>
                                <span className="text-[10px] font-bold text-red-500 bg-red-500/10 px-2 py-0.5 rounded-full">پس‌کرایه اکسپرس</span>
                              </div>
                            </div>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              shippingMethod === 'tipax' ? 'border-orange-500 bg-orange-500 text-white' : 'border-slate-300 dark:border-zinc-700'
                            }`}>
                              {shippingMethod === 'tipax' && <Check className="w-3.5 h-3.5" />}
                            </div>
                          </div>

                          <p className="text-xs text-slate-600 dark:text-zinc-400 font-medium leading-relaxed">
                            ارسال سریع هوایی/زمینی. هزینه ارسال هنگام تحویل مرسوله توسط مامور تیپاکس دریافت می‌گردد.
                          </p>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-zinc-800 text-[11px] font-bold text-slate-500 dark:text-zinc-400">
                            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-orange-500" /> ۲۴ الی ۴۸ ساعت کاری</span>
                            <span className="text-orange-600 dark:text-orange-400">پرداخت در محل</span>
                          </div>
                        </motion.label>

                        {/* Chapar Option */}
                        <motion.label 
                          whileHover={{ scale: 1.015, y: -2 }}
                          whileTap={{ scale: 0.985 }}
                          onClick={() => setShippingMethod('chapar')}
                          className={`p-5 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between space-y-3 ${
                            shippingMethod === 'chapar'
                              ? 'border-orange-500 bg-orange-500/5 dark:bg-orange-500/10 shadow-lg shadow-orange-500/10 ring-2 ring-orange-500/30'
                              : 'border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 bg-slate-50/50 dark:bg-zinc-900/50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 font-black text-xs flex items-center justify-center border border-blue-500/20">
                                Ch
                              </div>
                              <div>
                                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">ارسال با چاپار</h3>
                                <span className="text-[10px] font-bold text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded-full">پس‌کرایه اختصاصی</span>
                              </div>
                            </div>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              shippingMethod === 'chapar' ? 'border-orange-500 bg-orange-500 text-white' : 'border-slate-300 dark:border-zinc-700'
                            }`}>
                              {shippingMethod === 'chapar' && <Check className="w-3.5 h-3.5" />}
                            </div>
                          </div>

                          <p className="text-xs text-slate-600 dark:text-zinc-400 font-medium leading-relaxed">
                            سرویس پست اختصاصی چاپار. هزینه حمل بر اساس وزن و مسافت درب منزل محاسبه و دریافت می‌گردد.
                          </p>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-zinc-800 text-[11px] font-bold text-slate-500 dark:text-zinc-400">
                            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-blue-500" /> ۴۸ الی ۷۲ ساعت کاری</span>
                            <span className="text-blue-600 dark:text-blue-400">پرداخت در محل</span>
                          </div>
                        </motion.label>
                      </div>
                    </div>

                    {/* Payment Gateway Grid */}
                    <div className="bg-white dark:bg-[#111116] rounded-3xl p-5 sm:p-6 border border-slate-200/80 dark:border-zinc-800 shadow-sm space-y-4">
                      <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-zinc-800/80 pb-4">
                        <div className="p-2 bg-orange-500/10 text-orange-500 rounded-xl">
                          <CreditCard className="w-5 h-5" />
                        </div>
                        <div>
                          <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
                            انتخاب درگاه پرداخت آنلاین
                          </h2>
                          <p className="text-xs text-slate-400">پرداخت امن با کلیه کارت‌های عضو شبکه شتاب.</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        {/* Bank Melli Gateway */}
                        <motion.label 
                          whileHover={{ scale: 1.015, y: -2 }}
                          whileTap={{ scale: 0.985 }}
                          onClick={() => setPaymentMethod('bank-melli')}
                          className={`p-5 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between space-y-3 ${
                            paymentMethod === 'bank-melli'
                              ? 'border-orange-500 bg-orange-500/5 dark:bg-orange-500/10 shadow-lg shadow-orange-500/10 ring-2 ring-orange-500/30'
                              : 'border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 bg-slate-50/50 dark:bg-zinc-900/50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 font-black text-xs flex items-center justify-center">
                                ملی
                              </div>
                              <div>
                                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">درگاه بانک ملی (سداد)</h3>
                                <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400">پرداخت مستقیم شتابی</span>
                              </div>
                            </div>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              paymentMethod === 'bank-melli' ? 'border-orange-500 bg-orange-500 text-white' : 'border-slate-300 dark:border-zinc-700'
                            }`}>
                              {paymentMethod === 'bank-melli' && <Check className="w-3.5 h-3.5" />}
                            </div>
                          </div>

                          <p className="text-xs text-slate-600 dark:text-zinc-400 font-medium leading-relaxed">
                            اتصال مستقیم به درگاه پرداخت شبکه الکترونیکی سداد بانک ملی ایران.
                          </p>

                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 pt-2 border-t border-slate-200/60 dark:border-zinc-800">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>تضمین امنیت شاپرک بانک مرکزی</span>
                          </div>
                        </motion.label>

                        {/* ZarinPal Gateway */}
                        <motion.label 
                          whileHover={{ scale: 1.015, y: -2 }}
                          whileTap={{ scale: 0.985 }}
                          onClick={() => setPaymentMethod('zarinpal')}
                          className={`p-5 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between space-y-3 ${
                            paymentMethod === 'zarinpal'
                              ? 'border-orange-500 bg-orange-500/5 dark:bg-orange-500/10 shadow-lg shadow-orange-500/10 ring-2 ring-orange-500/30'
                              : 'border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 bg-slate-50/50 dark:bg-zinc-900/50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 dark:text-yellow-400 font-black text-xs flex items-center justify-center">
                                ZP
                              </div>
                              <div>
                                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">درگاه زرین‌پال</h3>
                                <span className="text-[10px] font-bold text-yellow-600 dark:text-yellow-400">پرداخت هوشمند زرین‌کارت</span>
                              </div>
                            </div>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              paymentMethod === 'zarinpal' ? 'border-orange-500 bg-orange-500 text-white' : 'border-slate-300 dark:border-zinc-700'
                            }`}>
                              {paymentMethod === 'zarinpal' && <Check className="w-3.5 h-3.5" />}
                            </div>
                          </div>

                          <p className="text-xs text-slate-600 dark:text-zinc-400 font-medium leading-relaxed">
                            درگاه آنلاین زرین‌پال با قابلیت پیگیری هوشمند و پشتیبانی ۲۴ ساعته.
                          </p>

                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 pt-2 border-t border-slate-200/60 dark:border-zinc-800">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>ضمانت بازگشت وجه آنلاین</span>
                          </div>
                        </motion.label>
                      </div>
                    </div>

                    {/* Step 2 Buttons */}
                    <div className="flex items-center justify-between pt-2">
                      <motion.button
                        whileHover={{ x: 3 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setCurrentStep(1)}
                        className="px-5 py-2.5 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 font-extrabold text-xs rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" />
                        <span>بازگشت به مرحله سبد خرید</span>
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setCurrentStep(3)}
                        className="px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-orange-600/25 hover:from-orange-500 hover:to-amber-500 transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <span>ادامه و صدور پیش‌فاکتور</span>
                        <ChevronLeft className="w-4 h-4" />
                      </motion.button>
                    </div>

                  </motion.div>
                )}

                {/* ========================================================= */}
                {/* STEP 3: PRO-FORMA INVOICE & FINAL CONFIRMATION */}
                {/* ========================================================= */}
                {currentStep === 3 && (
                  <motion.div 
                    key="step3"
                    initial={{ opacity: 0, x: -15 }} 
                    animate={{ opacity: 1, x: 0 }} 
                    exit={{ opacity: 0, x: 15 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    
                    {/* Official Digital Pro-Forma Invoice */}
                    <div className="bg-white dark:bg-[#111116] rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-zinc-800 shadow-xl space-y-6 relative overflow-hidden">
                      
                      {/* Invoice Top Watermark Badge */}
                      <div className="flex items-center justify-between border-b-2 border-slate-100 dark:border-zinc-800 pb-6">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gradient-to-tr from-orange-600 via-amber-600 to-red-600 rounded-2xl flex items-center justify-center text-white shadow-md">
                            <Car className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h2 className="font-black text-xl text-slate-900 dark:text-white">پیش‌فاکتور رسمی یدکی چین</h2>
                            <p className="text-xs text-slate-400">مرجع تخصصی قطعات خودروهای چینی</p>
                          </div>
                        </div>

                        <div className="text-left space-y-1">
                          <span className="bg-orange-500/10 text-orange-600 dark:text-orange-400 text-xs font-mono font-black px-3 py-1 rounded-full border border-orange-500/20 block">
                            شماره فاکتور: YAK-14030528
                          </span>
                          <div className="text-[11px] font-bold text-slate-400">تاریخ صدور: {todayDateStr}</div>
                        </div>
                      </div>

                      {/* Customer & Shipping Summary Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs bg-slate-50 dark:bg-zinc-900/80 p-4 rounded-2xl border border-slate-200/60 dark:border-zinc-800">
                        <div className="space-y-1.5">
                          <h3 className="font-extrabold text-slate-900 dark:text-white text-xs border-b border-slate-200 dark:border-zinc-800 pb-1">مشخصات خریدار</h3>
                          <div className="text-slate-600 dark:text-zinc-300">
                            <strong className="text-slate-900 dark:text-white">گیرنده:</strong> {address.fullName}
                          </div>
                          <div className="text-slate-600 dark:text-zinc-300">
                            <strong className="text-slate-900 dark:text-white">شماره تماس:</strong> {address.phone}
                          </div>
                          <div className="text-slate-600 dark:text-zinc-300">
                            <strong className="text-slate-900 dark:text-white">کد پستی:</strong> {address.postalCode}
                          </div>
                          <div className="text-slate-600 dark:text-zinc-300">
                            <strong className="text-slate-900 dark:text-white">آدرس:</strong> {address.province}، {address.city}، {address.addressDetail}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <h3 className="font-extrabold text-slate-900 dark:text-white text-xs border-b border-slate-200 dark:border-zinc-800 pb-1">روش‌های انتخابی</h3>
                          <div className="text-slate-600 dark:text-zinc-300">
                            <strong className="text-slate-900 dark:text-white">شیوه ارسال:</strong> {shippingMethod === 'tipax' ? 'تیپاکس (پس‌کرایه اکسپرس)' : 'چاپار (پس‌کرایه اختصاصی)'}
                          </div>
                          <div className="text-slate-600 dark:text-zinc-300">
                            <strong className="text-slate-900 dark:text-white">درگاه پرداخت:</strong> {paymentMethod === 'bank-melli' ? 'درگاه بانک ملی (سداد)' : 'درگاه زرین‌پال'}
                          </div>
                          <div className="text-slate-600 dark:text-zinc-300">
                            <strong className="text-slate-900 dark:text-white">وضعیت پرداخت:</strong> در انتظار تایید آنلاین
                          </div>
                        </div>
                      </div>

                      {/* Items Table */}
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs text-right border-collapse">
                          <thead>
                            <tr className="bg-slate-100 dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 font-extrabold border-b border-slate-200 dark:border-zinc-800">
                              <th className="py-3 px-3">#</th>
                              <th className="py-3 px-3">نام قطعه</th>
                              <th className="py-3 px-3">کد فنی</th>
                              <th className="py-3 px-3 text-center">تعداد</th>
                              <th className="py-3 px-3">قیمت واحد</th>
                              <th className="py-3 px-3">قیمت کل</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/80 font-medium">
                            {items.map((item, idx) => (
                              <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-zinc-900/50">
                                <td className="py-3 px-3 text-slate-400">{idx + 1}</td>
                                <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">{item.product.name}</td>
                                <td className="py-3 px-3 font-mono text-slate-500">{item.product.partNumber}</td>
                                <td className="py-3 px-3 text-center font-bold">{item.quantity}</td>
                                <td className="py-3 px-3">{formatPrice(item.product.price)}</td>
                                <td className="py-3 px-3 font-extrabold text-slate-900 dark:text-white">{formatPrice(item.product.price * item.quantity)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Financial Summary */}
                      <div className="bg-slate-50 dark:bg-zinc-900 p-4 rounded-2xl border border-slate-200/60 dark:border-zinc-800 space-y-2 text-xs">
                        <div className="flex justify-between text-slate-600 dark:text-zinc-400">
                          <span>جمع کل قطعات:</span>
                          <span className="font-bold">{formatPrice(subtotal)}</span>
                        </div>
                        {totalDiscount > 0 && (
                          <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                            <span>میزان تخفیف سیستم:</span>
                            <span>- {formatPrice(totalDiscount)}</span>
                          </div>
                        )}
                        {appliedDiscount && (
                          <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                            <span>کد تخفیف ({appliedDiscount.code}):</span>
                            <span>- {formatPrice(appliedDiscount.amount)}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-slate-600 dark:text-zinc-400">
                          <span>هزینه ارسال:</span>
                          <span className="font-bold text-orange-500">پس‌کرایه (پرداخت در محل)</span>
                        </div>
                        <div className="flex justify-between pt-2 border-t border-slate-200 dark:border-zinc-800 font-black text-sm text-slate-900 dark:text-white">
                          <span>مبلغ نهایی قابل پرداخت:</span>
                          <span className="text-orange-600 dark:text-orange-400 text-base">{formatPrice(calculatedGrandTotal)}</span>
                        </div>
                      </div>

                    </div>

                    {/* Final Actions */}
                    <div className="flex items-center justify-between pt-2">
                      <motion.button
                        whileHover={{ x: 3 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setCurrentStep(2)}
                        className="px-5 py-2.5 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 font-extrabold text-xs rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" />
                        <span>تغییر روش ارسال یا درگاه</span>
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleProceedToPayment}
                        disabled={isProcessingPayment || items.length === 0}
                        className="px-8 py-3.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-sm rounded-2xl shadow-xl shadow-emerald-600/30 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        {isProcessingPayment ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>{paymentStepText}</span>
                          </>
                        ) : (
                          <>
                            <Lock className="w-4 h-4" />
                            <span>تایید نهایی و انتقال به درگاه {paymentMethod === 'bank-melli' ? 'بانک ملی' : 'زرین‌پال'}</span>
                          </>
                        )}
                      </motion.button>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            {/* RIGHT SIDEBAR (Order Summary Sticky Box - 4 Columns) */}
            <div className="lg:col-span-4">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="bg-white dark:bg-[#111116] rounded-3xl p-6 border border-slate-200/80 dark:border-zinc-800 shadow-lg sticky top-24 space-y-5"
              >
                
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white border-b border-slate-100 dark:border-zinc-800/80 pb-3 flex items-center gap-2">
                  <div className="p-1.5 bg-orange-500/10 text-orange-500 rounded-lg">
                    <FileText className="w-4 h-4" />
                  </div>
                  <span>خلاصه فاکتور خرید</span>
                </h3>

                <div className="space-y-3 text-xs">
                  <div className="flex justify-between text-slate-600 dark:text-zinc-400">
                    <span>تعداد کل قطعات:</span>
                    <span className="font-extrabold text-slate-800 dark:text-zinc-200">{items.reduce((a, b) => a + b.quantity, 0)} عدد</span>
                  </div>

                  <div className="flex justify-between text-slate-600 dark:text-zinc-400">
                    <span>جمع قیمت قطعات:</span>
                    <span className="font-bold text-slate-800 dark:text-zinc-200">{formatPrice(subtotal)}</span>
                  </div>

                  {totalDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                      <span className="flex items-center gap-1">
                        <BadgePercent className="w-3.5 h-3.5" />
                        سود شما از تخفیف:
                      </span>
                      <span>- {formatPrice(totalDiscount)}</span>
                    </div>
                  )}

                  {appliedDiscount && (
                    <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                      <span className="flex items-center gap-1">
                        <Tag className="w-3.5 h-3.5" />
                        کد تخفیف ({appliedDiscount.code}):
                      </span>
                      <span>- {formatPrice(appliedDiscount.amount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-slate-600 dark:text-zinc-400">
                    <span>هزینه ارسال:</span>
                    <span className="font-bold text-orange-500">پس‌کرایه (پرداخت در محل)</span>
                  </div>

                  <div className="flex justify-between text-slate-600 dark:text-zinc-400">
                    <span>مالیات و خدمات:</span>
                    <span className="font-bold text-emerald-500">رایگان (مهمان یدکی چین)</span>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-zinc-800 flex justify-between items-end">
                    <div>
                      <span className="text-xs text-slate-400 block font-bold">مبلغ قابل پرداخت:</span>
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">با احتساب تخفیف</span>
                    </div>
                    <span className="text-lg font-black text-orange-600 dark:text-orange-400">
                      {formatPrice(calculatedGrandTotal)}
                    </span>
                  </div>
                </div>

                {/* Primary Action Button according to current step */}
                {currentStep === 1 && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setCurrentStep(2)}
                    disabled={items.length === 0}
                    className="w-full py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-extrabold text-xs rounded-2xl shadow-lg shadow-orange-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>ادامه و انتخاب روش ارسال</span>
                    <ChevronLeft className="w-4 h-4" />
                  </motion.button>
                )}

                {currentStep === 2 && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setCurrentStep(3)}
                    disabled={items.length === 0}
                    className="w-full py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-extrabold text-xs rounded-2xl shadow-lg shadow-orange-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>ادامه و صدور پیش‌فاکتور</span>
                    <ChevronLeft className="w-4 h-4" />
                  </motion.button>
                )}

                {currentStep === 3 && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleProceedToPayment}
                    disabled={isProcessingPayment || items.length === 0}
                    className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs rounded-2xl shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isProcessingPayment ? (
                      <span className="flex items-center gap-1.5">
                        <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>در حال پرداخت...</span>
                      </span>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" />
                        <span>پرداخت آنلاین و ثبت نهایی</span>
                      </>
                    )}
                  </motion.button>
                )}

                {/* Trust badges */}
                <div className="pt-2 border-t border-slate-100 dark:border-zinc-800 space-y-2 text-[11px] text-slate-500 dark:text-zinc-400 font-bold">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>ضمانت ۷ روز بازگشت و سلامت فیزیکی</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-orange-500 shrink-0" />
                    <span>تحویل فوری به پست پس‌کرایه</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>قطعات ۱۰۰٪ اصلی شرکتی با فاکتور معتبر</span>
                  </div>
                </div>

              </motion.div>
            </div>

          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
