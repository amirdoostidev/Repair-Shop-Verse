'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  FileText, 
  Package, 
  Search, 
  Plus, 
  Edit3, 
  Trash2, 
  Eye, 
  CheckCircle2, 
  Clock, 
  Truck, 
  XCircle, 
  TrendingUp, 
  DollarSign, 
  UserCheck, 
  Filter, 
  Save, 
  X, 
  ArrowUpRight, 
  ShieldCheck, 
  AlertTriangle,
  RefreshCw,
  ExternalLink,
  ChevronLeft,
  Lock,
  Key,
  LogOut,
  KeyRound,
  ShieldAlert,
  Info,
  Check,
  Flame,
  Sparkles,
  Tag,
  Percent,
  Image as ImageIcon,
  Star,
  SlidersHorizontal
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { products as initialProducts, formatPrice, carBrands, carModels, categories } from '@/lib/data';

// Mock Initial Orders Data
const initialOrders = [
  {
    id: 'ORD-9842',
    customerName: 'رضا علوی',
    phone: '09123456789',
    city: 'تهران',
    date: '۱۴۰۴/۱۲/۰۵ - ۱۴:۳۰',
    itemsCount: 3,
    totalAmount: 18500000,
    status: 'processing', // processing, shipped, delivered, cancelled
    paymentMethod: 'پرداخت آنلاین (درگاه)',
    trackingCode: 'TRK-88124901',
    address: 'تهران، خیابان ولیعصر، نرسیده به میدان ونک، پلاک ۱۲۴، واحد ۴',
    items: [
      { name: 'تسمه تایم اصلی ام‌وی‌ام X22', code: 'MVM-22-TB', count: 1, price: 4200000 },
      { name: 'فیلتر روغن چری تیگو 5', code: 'CHERY-T5-OF', count: 2, price: 950000 },
      { name: 'لنت ترمز جلو جک S5', code: 'JAC-S5-BP', count: 1, price: 12400000 },
    ]
  },
  {
    id: 'ORD-9841',
    customerName: 'سارا حسینی',
    phone: '09351112233',
    city: 'اصفهان',
    date: '۱۴۰۴/۱۲/۰۵ - ۱۲:۱۵',
    itemsCount: 1,
    totalAmount: 34500000,
    status: 'shipped',
    paymentMethod: 'کارت به کارت',
    trackingCode: 'PST-99014522',
    address: 'اصفهان، خیابان چهارباغ عباسی، مجتمع تجاری کوثر، طبقه ۲',
    items: [
      { name: 'چراغ جلو کریستالی سمت راست فونیکس FX', code: 'FX-HL-R', count: 1, price: 34500000 },
    ]
  },
  {
    id: 'ORD-9840',
    customerName: 'محمد مهدی‌پور',
    phone: '09139876543',
    city: 'مشهد',
    date: '۱۴۰۴/۱۲/۰۴ - ۱۸:۴۵',
    itemsCount: 2,
    totalAmount: 15200000,
    status: 'delivered',
    paymentMethod: 'پرداخت آنلاین (درگاه)',
    trackingCode: 'TRK-5541092',
    address: 'مشهد، بلوار سجاد، خیابان بهار، پلاک ۴۵',
    items: [
      { name: 'کمک فنر جلو راست لیفان X60', code: 'LIFAN-X60-SA', count: 2, price: 7600000 },
    ]
  },
  {
    id: 'ORD-9839',
    customerName: 'کامران رحیمی',
    phone: '09187654321',
    city: 'تبریز',
    date: '۱۴۰۴/۱۲/۰۴ - ۱۰:۱۰',
    itemsCount: 1,
    totalAmount: 8900000,
    status: 'cancelled',
    paymentMethod: 'پرداخت در محل',
    trackingCode: '-',
    address: 'تبریز، خیابان امام خمینی، جنب پاساژ نسیم',
    items: [
      { name: 'دیسک و صفحه کلچ جیلی امگرند 7', code: 'GEELY-E7-CL', count: 1, price: 8900000 },
    ]
  },
];

// Mock Initial Customers Data
const initialCustomers = [
  {
    id: 'CUST-101',
    name: 'رضا علوی',
    phone: '09123456789',
    email: 'reza.alavi@example.com',
    city: 'تهران',
    carModel: 'ام‌وی‌ام X22 اسپرت',
    registeredDate: '۱۴۰۳/۰۵/۱۲',
    ordersCount: 8,
    totalSpent: 64200000,
    status: 'active', // active, VIP, blocked
  },
  {
    id: 'CUST-102',
    name: 'سارا حسینی',
    phone: '09351112233',
    email: 'sara.hoseini@example.com',
    city: 'اصفهان',
    carModel: 'فونیکس FX اکسلنت',
    registeredDate: '۱۴۰۳/۰۸/۱۹',
    ordersCount: 4,
    totalSpent: 98500000,
    status: 'VIP',
  },
  {
    id: 'CUST-103',
    name: 'محمد مهدی‌پور',
    phone: '09139876543',
    email: 'm.mehdipour@example.com',
    city: 'مشهد',
    carModel: 'لیفان X60 دنده‌ای',
    registeredDate: '۱۴۰۲/۱۱/۰۴',
    ordersCount: 12,
    totalSpent: 112000000,
    status: 'VIP',
  },
  {
    id: 'CUST-104',
    name: 'کامران رحیمی',
    phone: '09187654321',
    email: 'k.rahimi@gmail.com',
    city: 'تبریز',
    carModel: 'جیلی امگرند 7',
    registeredDate: '۱۴۰۴/۰۱/۱۵',
    ordersCount: 1,
    totalSpent: 8900000,
    status: 'active',
  },
  {
    id: 'CUST-105',
    name: 'علی احمدی',
    phone: '09120001122',
    email: 'a.ahmadi@yahoo.com',
    city: 'کرج',
    carModel: 'چری تیگو 7 برو',
    registeredDate: '۱۴۰۴/۰۲/۰۱',
    ordersCount: 0,
    totalSpent: 0,
    status: 'active',
  },
];

// Mock Initial Site Pages Data
const initialPages = [
  {
    id: 'page-home',
    title: 'صفحه اصلی فروشگاه',
    slug: '/',
    views: '124,500',
    lastModified: '۱۴۰۴/۱۲/۰۵',
    status: 'published', // published, draft
    description: 'بنر اصلی، پیشنهادهای شگفت‌انگیز و قطعات پرفروش خودروهای چینی',
  },
  {
    id: 'page-discounts',
    title: 'جشنواره تخفیف‌های ویژه',
    slug: '/discounts',
    views: '45,200',
    lastModified: '۱۴۰۴/۱۲/۰۴',
    status: 'published',
    description: 'فهرست تمامی محصولات دارای تخفیف‌های دوره ای تا ۳۰٪',
  },
  {
    id: 'page-about',
    title: 'درباره ما و مجوزها',
    slug: '/about',
    views: '12,800',
    lastModified: '۱۴۰۴/۱۱/۲۰',
    status: 'published',
    description: 'تاریخچه فعالیت یدکی چین، گواهینامه‌های اصالت کالا و تیم پشتیبانی',
  },
  {
    id: 'page-faq',
    title: 'سوالات متداول',
    slug: '/faq',
    views: '28,900',
    lastModified: '۱۴۰۴/۱۲/۰۱',
    status: 'published',
    description: 'راهنمای ثبت سفارش، نحوه ارسال، ضمانت اصالت و بازگشت کالا',
  },
  {
    id: 'page-contact',
    title: 'تماس با ما و شعب',
    slug: '/contact',
    views: '18,400',
    lastModified: '۱۴۰۴/۱۱/۱۵',
    status: 'published',
    description: 'شماره تلفن‌ها، آدرس دفتر مرکزی، فرم ارسال پیام و نقشه گوگل',
  },
  {
    id: 'page-terms',
    title: 'قوانین و مقررات خرید',
    slug: '/terms',
    views: '8,100',
    lastModified: '۱۴۰۳/۱۰/۱۰',
    status: 'draft',
    description: 'شرایط گارانتی قطعات، نحوه استرداد وجه و تعهدات فروشنده',
  },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'customers' | 'pages' | 'products'>('overview');
  
  // Authentication State with HttpOnly Cookies (XSS Protected Backend Sessions)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isCheckingSession, setIsCheckingSession] = useState<boolean>(true);

  const [adminUsername, setAdminUsername] = useState<string>('admin');
  const [adminPassword, setAdminPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);
  const [isRefreshingToken, setIsRefreshingToken] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [tokenRefreshSuccessMsg, setTokenRefreshSuccessMsg] = useState<string>('');

  // Check HttpOnly Session on Mount via Server API
  useEffect(() => {
    async function checkHttpOnlySession() {
      try {
        const res = await fetch('/api/admin/me', { credentials: 'include' });
        const data = await res.json();
        if (data.authenticated) {
          setIsAuthenticated(true);
        }
      } catch {
        // Fallback
      } finally {
        setIsCheckingSession(false);
      }
    }
    checkHttpOnlySession();
  }, []);

  // Secure HttpOnly Login Handler
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setIsAuthenticating(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: adminUsername,
          password: adminPassword,
        }),
        credentials: 'include',
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsAuthenticated(true);
      } else {
        setAuthError(data.error || 'نام کاربری یا رمز عبور اشتباه است.');
      }
    } catch {
      setAuthError('خطا در ارتباط با سرور یا تنظیم کوکی‌های امن.');
    } finally {
      setIsAuthenticating(false);
    }
  };

  // Perform Automatic Token Refresh via HttpOnly Cookie on Server
  const handleRefreshTokenNow = async () => {
    setIsRefreshingToken(true);
    setTokenRefreshSuccessMsg('');

    try {
      const res = await fetch('/api/admin/refresh', {
        method: 'POST',
        credentials: 'include',
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setTokenRefreshSuccessMsg('توکن دسترسی (Access Token) در لایه سرور از طریق HttpOnly Cookie با موفقیت تمدید شد (اعتبار ۳۰ روز دیگر)');
        setTimeout(() => setTokenRefreshSuccessMsg(''), 5000);
      } else {
        setAuthError(data.error || 'خطا در تمدید توکن');
      }
    } catch {
      setAuthError('خطای شبکه هنگام تمدید توکن');
    } finally {
      setIsRefreshingToken(false);
    }
  };

  // Secure HttpOnly Logout
  const handleAdminLogout = async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch {
      // Fallback
    }
    setIsAuthenticated(false);
    setAdminPassword('');
  };

  // State for Manage Orders
  const [orders, setOrders] = useState(initialOrders);
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<typeof initialOrders[0] | null>(null);

  // State for Manage Customers
  const [customers, setCustomers] = useState(initialCustomers);
  const [customerSearch, setCustomerSearch] = useState('');

  // State for Manage Pages
  const [pages, setPages] = useState(initialPages);
  const [editingPage, setEditingPage] = useState<typeof initialPages[0] | null>(null);
  const [showAddPageModal, setShowAddPageModal] = useState(false);
  const [newPageTitle, setNewPageTitle] = useState('');
  const [newPageSlug, setNewPageSlug] = useState('');
  const [newPageDesc, setNewPageDesc] = useState('');

  // State for Manage Products
  const [productList, setProductList] = useState<typeof initialProducts>(() => {
    if (typeof window === 'undefined') return initialProducts;
    try {
      const saved = localStorage.getItem('yadaki_admin_products');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback
    }
    return initialProducts;
  });

  const [productSearch, setProductSearch] = useState('');
  const [productFilterSpecial, setProductFilterSpecial] = useState<'all' | 'special' | 'inStock' | 'outOfStock'>('all');

  // Modals state for products
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<typeof initialProducts[0] | null>(null);

  // Form State for Products (Add / Edit)
  const [prodName, setProdName] = useState('');
  const [prodPartNumber, setProdPartNumber] = useState('');
  const [prodPrice, setProdPrice] = useState<number>(1500000);
  const [prodOriginalPrice, setProdOriginalPrice] = useState<number>(0);
  const [prodDiscountPercent, setProdDiscountPercent] = useState<number>(0);
  const [prodIsSpecialOffer, setProdIsSpecialOffer] = useState<boolean>(false);
  const [prodBrandId, setProdBrandId] = useState<string>('chery');
  const [prodModelId, setProdModelId] = useState<string>('tiggo7');
  const [prodCategoryId, setProdCategoryId] = useState<string>('engine');
  const [prodImage, setProdImage] = useState<string>('https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=600&auto=format&fit=crop');
  const [prodStock, setProdStock] = useState<number>(15);
  const [prodDescription, setProdDescription] = useState<string>('');

  // Persist product list helper
  const updateProductList = (newList: typeof initialProducts) => {
    setProductList(newList);
    try {
      localStorage.setItem('yadaki_admin_products', JSON.stringify(newList));
    } catch {
      // Storage fallback
    }
  };

  // Reset product form
  const resetProductForm = () => {
    setProdName('');
    setProdPartNumber('');
    setProdPrice(1500000);
    setProdOriginalPrice(0);
    setProdDiscountPercent(0);
    setProdIsSpecialOffer(false);
    setProdBrandId('chery');
    setProdModelId('tiggo7');
    setProdCategoryId('engine');
    setProdImage('https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=600&auto=format&fit=crop');
    setProdStock(15);
    setProdDescription('');
  };

  // Create Product Handler
  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName || !prodPartNumber) return;

    const calculatedPrice = Number(prodPrice);
    let origPrice = prodOriginalPrice ? Number(prodOriginalPrice) : undefined;
    let discPercent = prodDiscountPercent ? Number(prodDiscountPercent) : undefined;

    // Auto calculate if discount percent entered
    if (discPercent && discPercent > 0 && !origPrice) {
      origPrice = Math.round(calculatedPrice / (1 - discPercent / 100));
    }

    const newProd = {
      id: `p-${Date.now()}`,
      name: prodName,
      partNumber: prodPartNumber,
      price: calculatedPrice,
      originalPrice: origPrice,
      discountPercent: discPercent,
      isSpecialOffer: prodIsSpecialOffer,
      brandId: prodBrandId,
      modelId: prodModelId,
      categoryId: prodCategoryId,
      image: prodImage || 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=600&auto=format&fit=crop',
      stock: Number(prodStock),
      description: prodDescription || 'قطعه اصلی شرکتی با ضمانت اصالت و سلامت فیزیکی',
    };

    const updated = [newProd, ...productList];
    updateProductList(updated);
    resetProductForm();
    setShowAddProductModal(false);
  };

  // Open Edit Product Modal
  const handleStartEditProduct = (prod: typeof initialProducts[0]) => {
    setEditingProduct(prod);
    setProdName(prod.name);
    setProdPartNumber(prod.partNumber);
    setProdPrice(prod.price);
    setProdOriginalPrice((prod as any).originalPrice || 0);
    setProdDiscountPercent((prod as any).discountPercent || 0);
    setProdIsSpecialOffer((prod as any).isSpecialOffer || false);
    setProdBrandId(prod.brandId);
    setProdModelId(prod.modelId);
    setProdCategoryId(prod.categoryId);
    setProdImage(prod.image);
    setProdStock(prod.stock);
    setProdDescription(prod.description || '');
  };

  // Save Edited Product Handler
  const handleSaveEditedProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const calculatedPrice = Number(prodPrice);
    let origPrice = prodOriginalPrice ? Number(prodOriginalPrice) : undefined;
    let discPercent = prodDiscountPercent ? Number(prodDiscountPercent) : undefined;

    if (discPercent && discPercent > 0 && !origPrice) {
      origPrice = Math.round(calculatedPrice / (1 - discPercent / 100));
    }

    const updated = productList.map((p) => {
      if (p.id === editingProduct.id) {
        return {
          ...p,
          name: prodName,
          partNumber: prodPartNumber,
          price: calculatedPrice,
          originalPrice: origPrice,
          discountPercent: discPercent,
          isSpecialOffer: prodIsSpecialOffer,
          brandId: prodBrandId,
          modelId: prodModelId,
          categoryId: prodCategoryId,
          image: prodImage,
          stock: Number(prodStock),
          description: prodDescription,
        };
      }
      return p;
    });

    updateProductList(updated);
    setEditingProduct(null);
    resetProductForm();
  };

  // Toggle Special Offer Directly
  const handleToggleSpecialOffer = (prodId: string) => {
    const updated = productList.map((p) => {
      if (p.id === prodId) {
        return { ...p, isSpecialOffer: !(p as any).isSpecialOffer };
      }
      return p;
    });
    updateProductList(updated);
  };

  // Delete Product Handler
  const handleDeleteProduct = (prodId: string) => {
    if (confirm('آیا از حذف این قطعه از فهرست محصولات ادمین مطمئن هستید؟')) {
      const updated = productList.filter((p) => p.id !== prodId);
      updateProductList(updated);
    }
  };

  // Filtered Products List
  const filteredProducts = productList.filter((p) => {
    const matchesSearch =
      p.name.includes(productSearch) ||
      p.partNumber.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.brandId.includes(productSearch) ||
      p.modelId.includes(productSearch);

    if (!matchesSearch) return false;

    if (productFilterSpecial === 'special') return (p as any).isSpecialOffer;
    if (productFilterSpecial === 'inStock') return p.stock > 0;
    if (productFilterSpecial === 'outOfStock') return p.stock <= 0;

    return true;
  });

  // Order Status Change Handler
  const handleUpdateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    if (selectedOrderDetails && selectedOrderDetails.id === orderId) {
      setSelectedOrderDetails((prev) => prev ? { ...prev, status: newStatus } : null);
    }
  };

  // Toggle Page Status
  const handleTogglePageStatus = (pageId: string) => {
    setPages((prev) =>
      prev.map((p) =>
        p.id === pageId
          ? { ...p, status: p.status === 'published' ? 'draft' : 'published' }
          : p
      )
    );
  };

  // Save Edited Page
  const handleSavePage = () => {
    if (!editingPage) return;
    setPages((prev) =>
      prev.map((p) => (p.id === editingPage.id ? editingPage : p))
    );
    setEditingPage(null);
  };

  // Add New Page
  const handleCreatePage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPageTitle || !newPageSlug) return;
    const newP = {
      id: `page-${Date.now()}`,
      title: newPageTitle,
      slug: newPageSlug.startsWith('/') ? newPageSlug : `/${newPageSlug}`,
      views: '0',
      lastModified: 'امروز',
      status: 'published',
      description: newPageDesc || 'صفحه جدید ایجاد شده در پنل ادمین',
    };
    setPages([newP, ...pages]);
    setNewPageTitle('');
    setNewPageSlug('');
    setNewPageDesc('');
    setShowAddPageModal(false);
  };

  // Filtered Orders
  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customerName.includes(orderSearch) ||
      o.phone.includes(orderSearch);
    const matchesStatus =
      orderStatusFilter === 'all' || o.status === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });

  // Filtered Customers
  const filteredCustomers = customers.filter(
    (c) =>
      c.name.includes(customerSearch) ||
      c.phone.includes(customerSearch) ||
      c.city.includes(customerSearch) ||
      c.carModel.includes(customerSearch)
  );

  // IF CHECKING SESSION
  if (isCheckingSession) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#0c0c10] text-slate-800 dark:text-zinc-100 flex flex-col font-sans transition-colors duration-300">
        <Header />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="flex flex-col items-center gap-3">
            <RefreshCw className="w-8 h-8 text-emerald-700 dark:text-emerald-400 animate-spin" />
            <p className="text-xs font-bold text-slate-500 dark:text-zinc-400">در حال بررسی نشست مدیریت...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // IF NOT AUTHENTICATED: SHOW SECURE ADMIN GATEWAY LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#0c0c10] text-slate-800 dark:text-zinc-100 flex flex-col font-sans transition-colors duration-300">
        <Header />

        <main className="flex-1 max-w-lg w-full mx-auto px-4 py-12 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="w-full bg-white dark:bg-[#13131a] border border-slate-200/90 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
          >
            {/* Top Security Line Accent */}
            <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-r from-emerald-800 via-emerald-600 to-green-700" />

            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-3xl bg-emerald-700/10 dark:bg-emerald-700/20 text-emerald-700 dark:text-emerald-400 border border-emerald-700/20 flex items-center justify-center mx-auto mb-4 shadow-inner">
                <Lock className="w-8 h-8 text-emerald-700 dark:text-emerald-400" />
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
                ورود به پنل مدیریت یدکی چین
              </h1>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-2 font-semibold">
                لطفاً اطلاعات حساب مدیریت را وارد کنید
              </p>
            </div>

            {authError && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 p-3.5 bg-red-500/10 border border-red-500/30 rounded-2xl flex items-center gap-2.5 text-red-600 dark:text-red-400 text-xs font-bold"
              >
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </motion.div>
            )}

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 dark:text-zinc-300 mb-1.5">
                  نام کاربری مدیر
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={adminUsername}
                    onChange={(e) => setAdminUsername(e.target.value)}
                    required
                    placeholder="مثال: admin"
                    className="w-full bg-slate-50 dark:bg-zinc-900/90 text-slate-900 dark:text-zinc-100 border border-slate-200 dark:border-zinc-800 rounded-2xl py-3 pr-10 pl-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-700 transition-all"
                  />
                  <Users className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 dark:text-zinc-300 mb-1.5">
                  رمز عبور مدیریت
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    required
                    placeholder="رمز عبور مدیریت..."
                    className="w-full bg-slate-50 dark:bg-zinc-900/90 text-slate-900 dark:text-zinc-100 border border-slate-200 dark:border-zinc-800 rounded-2xl py-3 pr-10 pl-10 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-700 transition-all"
                  />
                  <KeyRound className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200"
                  >
                    {showPassword ? 'مخفی' : 'نمایش'}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isAuthenticating}
                className="w-full py-3.5 px-4 bg-gradient-to-r from-emerald-800 via-emerald-700 to-green-800 hover:from-emerald-900 hover:to-green-900 text-white font-black rounded-2xl shadow-lg shadow-emerald-800/25 active:scale-98 transition-all flex items-center justify-center gap-2 text-xs disabled:opacity-60"
              >
                {isAuthenticating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    <span>در حال بررسی اطلاعات...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-white" />
                    <span>ورود به حساب مدیریت</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0d0d11] text-slate-800 dark:text-zinc-100 flex flex-col font-sans transition-colors duration-300">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:py-8">
        
        {/* Token Active Security Banner */}
        <div className="mb-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-3 sm:p-3.5 space-y-2 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 overflow-hidden">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span className="font-black">نشست مدیریت فعال</span>
              <span className="bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 px-2.5 py-0.5 rounded-lg text-[10px] font-extrabold border border-emerald-500/30">
                حساب ایمن ادمین
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0 w-full lg:w-auto justify-end">
              {/* Refresh Token Button */}
              <button
                onClick={handleRefreshTokenNow}
                disabled={isRefreshingToken}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-emerald-800 to-green-800 hover:from-emerald-700 hover:to-green-700 text-white rounded-xl text-[11px] font-black shadow-sm active:scale-95 transition-all disabled:opacity-60"
                title="تمدید خودکار توکن در سرور از طریق HttpOnly Cookie"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingToken ? 'animate-spin' : ''}`} />
                <span>تمدید خودکار توکن</span>
              </button>

              <button
                onClick={handleAdminLogout}
                className="flex items-center gap-1 px-3 py-1.5 bg-red-600/10 hover:bg-red-600/20 text-red-600 dark:text-red-400 border border-red-500/30 rounded-xl text-[11px] font-extrabold transition-all"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>خروج امن</span>
              </button>
            </div>
          </div>

          {tokenRefreshSuccessMsg && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-emerald-600 text-white p-2 rounded-xl text-[11px] font-extrabold flex items-center justify-between px-3"
            >
              <span>{tokenRefreshSuccessMsg}</span>
              <Check className="w-4 h-4 text-emerald-200" />
            </motion.div>
          )}
        </div>

        {/* Admin Header Title Bar */}
        <div className="bg-white dark:bg-[#121218] border border-slate-200 dark:border-zinc-800 rounded-3xl p-5 sm:p-6 mb-6 shadow-xl relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-emerald-800 to-green-700" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-700/10 dark:bg-emerald-700/20 text-emerald-700 dark:text-emerald-400 border border-emerald-700/20 flex items-center justify-center font-black">
                <LayoutDashboard className="w-6 h-6 text-emerald-700 dark:text-emerald-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    پنل مدیریت فروشگاه یدکی چین
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                    آنلاین • نسخه ۴.۲
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 font-semibold">
                  مدیریت هوشمند سفارشات، مشتریان، صفحه‌ها و موجودی قطعات خودروهای چینی
                </p>
              </div>
            </div>

            {/* Admin Stats Quick Badges */}
            <div className="flex items-center gap-2 flex-wrap text-xs">
              <div className="bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 px-3.5 py-2 rounded-2xl flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-500" />
                <div>
                  <span className="text-[10px] text-slate-400 dark:text-zinc-500 block">فروش کل این ماه</span>
                  <span className="font-extrabold text-slate-800 dark:text-zinc-100">{formatPrice(128400000)}</span>
                </div>
              </div>

              <div className="bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 px-3.5 py-2 rounded-2xl flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <div>
                  <span className="text-[10px] text-slate-400 dark:text-zinc-500 block">سفارشات جدید</span>
                  <span className="font-extrabold text-emerald-700 dark:text-emerald-400">۱۲ سفارش</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none border-b border-slate-200/80 dark:border-zinc-800">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black shrink-0 transition-all ${
              activeTab === 'overview'
                ? 'bg-gradient-to-r from-emerald-800 via-emerald-700 to-green-800 text-white shadow-md shadow-emerald-800/20'
                : 'bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800 hover:border-emerald-700/50'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>داشبورد آمار و گزارشات</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black shrink-0 transition-all ${
              activeTab === 'orders'
                ? 'bg-gradient-to-r from-emerald-800 via-emerald-700 to-green-800 text-white shadow-md shadow-emerald-800/20'
                : 'bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800 hover:border-emerald-700/50'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>مدیریت سفارشات ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('customers')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black shrink-0 transition-all ${
              activeTab === 'customers'
                ? 'bg-gradient-to-r from-emerald-800 via-emerald-700 to-green-800 text-white shadow-md shadow-emerald-800/20'
                : 'bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800 hover:border-emerald-700/50'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>لیست مشتریان ({customers.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('pages')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black shrink-0 transition-all ${
              activeTab === 'pages'
                ? 'bg-gradient-to-r from-emerald-800 via-emerald-700 to-green-800 text-white shadow-md shadow-emerald-800/20'
                : 'bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800 hover:border-emerald-700/50'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>مدیریت صفحه‌های سایت ({pages.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black shrink-0 transition-all ${
              activeTab === 'products'
                ? 'bg-gradient-to-r from-emerald-800 via-emerald-700 to-green-800 text-white shadow-md shadow-emerald-800/20'
                : 'bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800 hover:border-emerald-700/50'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>انبار قطعات ({productList.length})</span>
          </button>
        </div>

        {/* TAB 1: DASHBOARD OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Top Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-[#121218] border border-slate-200 dark:border-zinc-800 p-5 rounded-3xl shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold text-slate-500 dark:text-zinc-400">فروش کل امروز</span>
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
                    <DollarSign className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-xl font-black text-slate-900 dark:text-white">
                  {formatPrice(76800000)}
                </div>
                <div className="mt-2 flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  <span>۱۸٪ افزایش نسبت به روز گذشته</span>
                </div>
              </div>

              <div className="bg-white dark:bg-[#121218] border border-slate-200 dark:border-zinc-800 p-5 rounded-3xl shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold text-slate-500 dark:text-zinc-400">سفارشات نیازمند پردازش</span>
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
                    <Clock className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-xl font-black text-slate-900 dark:text-white">
                  {orders.filter((o) => o.status === 'processing').length} سفارش
                </div>
                <div className="mt-2 text-[11px] font-bold text-amber-600 dark:text-amber-400">
                  آماده بسته‌بندی و تحویل به پست
                </div>
              </div>

              <div className="bg-white dark:bg-[#121218] border border-slate-200 dark:border-zinc-800 p-5 rounded-3xl shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold text-slate-500 dark:text-zinc-400">کل مشتریان ثبت‌شده</span>
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold">
                    <UserCheck className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-xl font-black text-slate-900 dark:text-white">
                  ۱,۴۲۰ کاربر
                </div>
                <div className="mt-2 text-[11px] font-bold text-blue-600 dark:text-blue-400">
                  +۲۴ کاربر جدید در ۲۴ ساعت گذشته
                </div>
              </div>

              <div className="bg-white dark:bg-[#121218] border border-slate-200 dark:border-zinc-800 p-5 rounded-3xl shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold text-slate-500 dark:text-zinc-400">هشدار موجودی انبار</span>
                  <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center font-bold">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-xl font-black text-slate-900 dark:text-white">
                  ۳ قطعه کم‌موجود
                </div>
                <div className="mt-2 text-[11px] font-bold text-rose-500">
                  نیاز به شارژ مجدد از تامین‌کننده
                </div>
              </div>
            </div>

            {/* Recent Orders Overview */}
            <div className="bg-white dark:bg-[#121218] border border-slate-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-orange-500" />
                  <h2 className="text-sm font-black text-slate-900 dark:text-white">آخرین سفارشات دریافتی</h2>
                </div>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="text-xs font-bold text-orange-600 dark:text-orange-400 hover:underline flex items-center gap-1"
                >
                  <span>مشاهده همه سفارشات</span>
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-zinc-800">
                {orders.slice(0, 3).map((order) => (
                  <div key={order.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-zinc-800 font-mono font-bold flex items-center justify-center text-slate-700 dark:text-zinc-300 text-[11px]">
                        {order.id.replace('ORD-', '#')}
                      </div>
                      <div>
                        <div className="font-extrabold text-slate-800 dark:text-zinc-100 flex items-center gap-2">
                          <span>{order.customerName}</span>
                          <span className="text-[10px] text-slate-400">({order.city})</span>
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{order.date} • {order.itemsCount} آیتم</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="font-extrabold text-orange-600 dark:text-orange-400">{formatPrice(order.totalAmount)}</div>
                        <div className="text-[10px] text-slate-400">{order.paymentMethod}</div>
                      </div>

                      <button
                        onClick={() => {
                          setSelectedOrderDetails(order);
                          setActiveTab('orders');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-zinc-800 hover:bg-orange-500/10 hover:text-orange-600 font-bold text-[11px] transition-colors"
                      >
                        جزئیات
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MANAGE ORDERS */}
        {activeTab === 'orders' && (
          <div className="bg-white dark:bg-[#121218] border border-slate-200 dark:border-zinc-800 rounded-3xl p-5 sm:p-6 shadow-sm space-y-5">
            
            {/* Filters Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-zinc-800">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="جستجو کد سفارش، نام مشتری یا تلفن..."
                  className="w-full pr-9 pl-4 py-2 rounded-2xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
                <Filter className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="text-xs font-bold text-slate-500 shrink-0">وضعیت:</span>
                
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs font-bold py-2 px-3 rounded-2xl focus:outline-none cursor-pointer"
                >
                  <option value="all">همه وضعیت‌ها</option>
                  <option value="processing">در حال پردازش</option>
                  <option value="shipped">ارسال شده (کد رهگیری)</option>
                  <option value="delivered">تحویل داده شده</option>
                  <option value="cancelled">لغو شده</option>
                </select>
              </div>
            </div>

            {/* Orders Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-zinc-800 text-slate-400 dark:text-zinc-500 font-black">
                    <th className="py-3 px-3">کد سفارش</th>
                    <th className="py-3 px-3">مشتری</th>
                    <th className="py-3 px-3">شهر / آدرس</th>
                    <th className="py-3 px-3">تاریخ ثبت</th>
                    <th className="py-3 px-3">مبلغ کل</th>
                    <th className="py-3 px-3">وضعیت</th>
                    <th className="py-3 px-3 text-center">عملیات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/80 font-bold">
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50/80 dark:hover:bg-zinc-900/50 transition-colors">
                      <td className="py-3.5 px-3 font-mono text-orange-600 dark:text-orange-400 font-extrabold">
                        {order.id}
                      </td>
                      <td className="py-3.5 px-3">
                        <div className="text-slate-800 dark:text-zinc-100">{order.customerName}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{order.phone}</div>
                      </td>
                      <td className="py-3.5 px-3 max-w-[180px] truncate text-slate-600 dark:text-zinc-400">
                        {order.city} - {order.address}
                      </td>
                      <td className="py-3.5 px-3 text-slate-500 text-[11px]">{order.date}</td>
                      <td className="py-3.5 px-3 text-slate-900 dark:text-white font-black">{formatPrice(order.totalAmount)}</td>
                      <td className="py-3.5 px-3">
                        {order.status === 'processing' && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-amber-500/10 text-amber-600 border border-amber-500/20 inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            در حال پردازش
                          </span>
                        )}
                        {order.status === 'shipped' && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-blue-500/10 text-blue-600 border border-blue-500/20 inline-flex items-center gap-1">
                            <Truck className="w-3 h-3" />
                            ارسال شده
                          </span>
                        )}
                        {order.status === 'delivered' && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            تحویل گردید
                          </span>
                        )}
                        {order.status === 'cancelled' && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-rose-500/10 text-rose-500 border border-rose-500/20 inline-flex items-center gap-1">
                            <XCircle className="w-3 h-3" />
                            لغو شده
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-3 text-center">
                        <button
                          onClick={() => setSelectedOrderDetails(order)}
                          className="px-3 py-1.5 rounded-xl bg-orange-500/10 text-orange-600 hover:bg-orange-600 hover:text-white transition-all font-bold text-[11px]"
                        >
                          مشاهده و مدیریت
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Order Details Modal */}
            <AnimatePresence>
              {selectedOrderDetails && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white dark:bg-[#14141a] border border-slate-200 dark:border-zinc-800 rounded-3xl shadow-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto relative"
                  >
                    <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-zinc-800">
                      <div className="flex items-center gap-2">
                        <ShoppingBag className="w-5 h-5 text-orange-500" />
                        <h3 className="font-black text-sm text-slate-800 dark:text-zinc-100">
                          جزئیات سفارش {selectedOrderDetails.id}
                        </h3>
                      </div>
                      <button
                        onClick={() => setSelectedOrderDetails(null)}
                        className="p-1.5 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-400 hover:text-rose-500"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="py-4 space-y-4 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 dark:bg-zinc-900/60 p-4 rounded-2xl border border-slate-100 dark:border-zinc-800">
                        <div>
                          <span className="text-slate-400 block mb-1">نام تحویل‌گیرنده:</span>
                          <span className="font-extrabold text-slate-800 dark:text-zinc-100">{selectedOrderDetails.customerName}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block mb-1">شماره تماس:</span>
                          <span className="font-extrabold text-slate-800 dark:text-zinc-100 font-mono">{selectedOrderDetails.phone}</span>
                        </div>
                        <div className="sm:col-span-2">
                          <span className="text-slate-400 block mb-1">آدرس دقیق تحویل:</span>
                          <span className="font-bold text-slate-700 dark:text-zinc-300">{selectedOrderDetails.address}</span>
                        </div>
                      </div>

                      {/* Purchased Items List */}
                      <div>
                        <h4 className="font-extrabold text-slate-800 dark:text-zinc-200 mb-2">قطعات سفارش داده شده:</h4>
                        <div className="divide-y divide-slate-100 dark:divide-zinc-800 border border-slate-100 dark:border-zinc-800 rounded-2xl p-3">
                          {selectedOrderDetails.items.map((item, i) => (
                            <div key={i} className="py-2 flex items-center justify-between">
                              <div>
                                <div className="font-bold text-slate-800 dark:text-zinc-200">{item.name}</div>
                                <div className="text-[10px] text-slate-400 font-mono">کد: {item.code} • تعداد: {item.count} عدد</div>
                              </div>
                              <div className="font-black text-orange-600 dark:text-orange-400">
                                {formatPrice(item.price * item.count)}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Status Change Buttons */}
                      <div className="pt-3 border-t border-slate-100 dark:border-zinc-800">
                        <span className="text-slate-400 font-bold block mb-2">تغییر وضعیت سفارش:</span>
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => handleUpdateOrderStatus(selectedOrderDetails.id, 'processing')}
                            className="px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-600 hover:bg-amber-500 hover:text-white font-bold transition-all text-xs"
                          >
                            در حال پردازش
                          </button>
                          <button
                            onClick={() => handleUpdateOrderStatus(selectedOrderDetails.id, 'shipped')}
                            className="px-3 py-1.5 rounded-xl bg-blue-500/10 text-blue-600 hover:bg-blue-500 hover:text-white font-bold transition-all text-xs"
                          >
                            ارسال شده
                          </button>
                          <button
                            onClick={() => handleUpdateOrderStatus(selectedOrderDetails.id, 'delivered')}
                            className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500 hover:text-white font-bold transition-all text-xs"
                          >
                            تحویل گردید
                          </button>
                          <button
                            onClick={() => handleUpdateOrderStatus(selectedOrderDetails.id, 'cancelled')}
                            className="px-3 py-1.5 rounded-xl bg-rose-500/10 text-rose-600 hover:bg-rose-500 hover:text-white font-bold transition-all text-xs"
                          >
                            لغو سفارش
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

          </div>
        )}

        {/* TAB 3: MANAGE CUSTOMERS */}
        {activeTab === 'customers' && (
          <div className="bg-white dark:bg-[#121218] border border-slate-200 dark:border-zinc-800 rounded-3xl p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-zinc-800">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                  placeholder="جستجو نام مشتری، تلفن، شهر یا خودرو..."
                  className="w-full pr-9 pl-4 py-2 rounded-2xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="text-xs font-bold text-slate-500">
                تعداد مشتریان یافت‌شده: <span className="text-orange-600 dark:text-orange-400 font-extrabold">{filteredCustomers.length} نفر</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-zinc-800 text-slate-400 dark:text-zinc-500 font-black">
                    <th className="py-3 px-3">نام مشتری</th>
                    <th className="py-3 px-3">شماره تماس / ایمیل</th>
                    <th className="py-3 px-3">شهر & خودرو</th>
                    <th className="py-3 px-3">تاریخ عضویت</th>
                    <th className="py-3 px-3">تعداد خرید</th>
                    <th className="py-3 px-3">مجموع خریدهای گذشته</th>
                    <th className="py-3 px-3">سطح کاربری</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/80 font-bold">
                  {filteredCustomers.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50/80 dark:hover:bg-zinc-900/50 transition-colors">
                      <td className="py-3.5 px-3">
                        <div className="text-slate-800 dark:text-zinc-100 font-black">{c.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{c.id}</div>
                      </td>
                      <td className="py-3.5 px-3">
                        <div className="font-mono text-slate-700 dark:text-zinc-300">{c.phone}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{c.email}</div>
                      </td>
                      <td className="py-3.5 px-3 text-slate-700 dark:text-zinc-300">
                        <div>{c.city}</div>
                        <div className="text-[10px] text-orange-600 dark:text-orange-400">{c.carModel}</div>
                      </td>
                      <td className="py-3.5 px-3 text-slate-500 text-[11px]">{c.registeredDate}</td>
                      <td className="py-3.5 px-3 text-slate-800 dark:text-zinc-200">{c.ordersCount} سفارش</td>
                      <td className="py-3.5 px-3 text-emerald-600 dark:text-emerald-400 font-black">{formatPrice(c.totalSpent)}</td>
                      <td className="py-3.5 px-3">
                        {c.status === 'VIP' && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-500/10 text-amber-600 border border-amber-500/20">
                            مشتری VIP
                          </span>
                        )}
                        {c.status === 'active' && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                            فعال
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: MANAGE SITE PAGES */}
        {activeTab === 'pages' && (
          <div className="bg-white dark:bg-[#121218] border border-slate-200 dark:border-zinc-800 rounded-3xl p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-zinc-800">
              <div>
                <h2 className="text-sm font-black text-slate-900 dark:text-white">مدیریت صفحه‌ها و محتوای سایت</h2>
                <p className="text-[11px] text-slate-400 mt-0.5">افزودن، ویرایش و وضعیت انتشار صفحات مختلف فروشگاه یدکی چین</p>
              </div>

              <button
                onClick={() => setShowAddPageModal(true)}
                className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-black px-4 py-2 rounded-2xl text-xs flex items-center gap-1.5 shadow-md shadow-orange-600/20"
              >
                <Plus className="w-4 h-4" />
                <span>افزودن صفحه جدید</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pages.map((p) => (
                <div key={p.id} className="bg-slate-50 dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800/80 rounded-2xl p-4 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-black text-xs text-slate-800 dark:text-zinc-100">{p.title}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        p.status === 'published' ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20' : 'bg-slate-200 dark:bg-zinc-800 text-slate-500'
                      }`}>
                        {p.status === 'published' ? 'منتشر شده' : 'پیش‌نویس'}
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-orange-600 dark:text-orange-400 mb-2">{p.slug}</div>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 line-clamp-2">{p.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/60 dark:border-zinc-800/80 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">بازدید: {p.views} • تغییر: {p.lastModified}</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleTogglePageStatus(p.id)}
                        className="p-1.5 rounded-lg bg-slate-200 dark:bg-zinc-800 hover:bg-orange-500/10 text-slate-700 dark:text-zinc-300 text-[10px] font-bold"
                        title="تغییر وضعیت"
                      >
                        {p.status === 'published' ? 'پیش‌نویس کن' : 'انتشار بده'}
                      </button>
                      <button
                        onClick={() => setEditingPage(p)}
                        className="p-1.5 rounded-lg bg-orange-500/10 text-orange-600 hover:bg-orange-600 hover:text-white transition-colors"
                        title="ویرایش"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Add New Page Modal */}
            <AnimatePresence>
              {showAddPageModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white dark:bg-[#14141a] border border-slate-200 dark:border-zinc-800 rounded-3xl shadow-2xl p-6 w-full max-w-lg"
                  >
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-zinc-800">
                      <h3 className="font-black text-sm text-slate-800 dark:text-zinc-100">ایجاد صفحه جدید</h3>
                      <button onClick={() => setShowAddPageModal(false)} className="text-slate-400 hover:text-rose-500">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <form onSubmit={handleCreatePage} className="space-y-3 text-xs font-bold">
                      <div>
                        <label className="block text-slate-500 mb-1">عنوان صفحه:</label>
                        <input
                          type="text"
                          required
                          value={newPageTitle}
                          onChange={(e) => setNewPageTitle(e.target.value)}
                          placeholder="مثال: راهنمای خرید تسمه تایم"
                          className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-500 mb-1">آدرس اینترنتی (Slug):</label>
                        <input
                          type="text"
                          required
                          value={newPageSlug}
                          onChange={(e) => setNewPageSlug(e.target.value)}
                          placeholder="مثال: /timing-belt-guide"
                          className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 font-mono text-left"
                          dir="ltr"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-500 mb-1">توضیحات کوتاه / متاسایت:</label>
                        <textarea
                          rows={3}
                          value={newPageDesc}
                          onChange={(e) => setNewPageDesc(e.target.value)}
                          placeholder="توضیحات مختصر جهت سئو و جستجو..."
                          className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
                        />
                      </div>

                      <div className="pt-3 flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setShowAddPageModal(false)}
                          className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-500 font-bold"
                        >
                          انصراف
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-orange-600 text-white font-black"
                        >
                          ذخیره و ایجاد صفحه
                        </button>
                      </div>
                    </form>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* Edit Page Modal */}
            <AnimatePresence>
              {editingPage && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white dark:bg-[#14141a] border border-slate-200 dark:border-zinc-800 rounded-3xl shadow-2xl p-6 w-full max-w-lg"
                  >
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-zinc-800">
                      <h3 className="font-black text-sm text-slate-800 dark:text-zinc-100">ویرایش صفحه {editingPage.title}</h3>
                      <button onClick={() => setEditingPage(null)} className="text-slate-400 hover:text-rose-500">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-3 text-xs font-bold">
                      <div>
                        <label className="block text-slate-500 mb-1">عنوان صفحه:</label>
                        <input
                          type="text"
                          value={editingPage.title}
                          onChange={(e) => setEditingPage({ ...editingPage, title: e.target.value })}
                          className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-500 mb-1">توضیحات صفحه:</label>
                        <textarea
                          rows={3}
                          value={editingPage.description}
                          onChange={(e) => setEditingPage({ ...editingPage, description: e.target.value })}
                          className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
                        />
                      </div>

                      <div className="pt-3 flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingPage(null)}
                          className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-500 font-bold"
                        >
                          لغو
                        </button>
                        <button
                          type="button"
                          onClick={handleSavePage}
                          className="px-4 py-2 rounded-xl bg-orange-600 text-white font-black"
                        >
                          ذخیره تغییرات
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

          </div>
        )}

        {/* TAB 5: MANAGE PRODUCTS */}
        {activeTab === 'products' && (
          <div className="bg-white dark:bg-[#121218] border border-slate-200 dark:border-zinc-800 rounded-3xl p-5 sm:p-6 shadow-sm space-y-6">
            
            {/* Header & Main Add Button */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-5 border-b border-slate-100 dark:border-zinc-800">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-black text-slate-900 dark:text-white">مدیریت کامل و افزودن محصولات</h2>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20">
                    انبار یدکی چین
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
                  افزودن قطعات جدید، تنظیم عکس، قیمت، اعمال تخفیف و مدیریت محصولات فروش ویژه (پیشنهاد شگفت‌انگیز)
                </p>
              </div>

              <button
                onClick={() => {
                  resetProductForm();
                  setShowAddProductModal(true);
                }}
                className="bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-black px-4 py-2.5 rounded-2xl text-xs flex items-center gap-2 shadow-lg shadow-orange-600/20 active:scale-98 transition-all shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>افزودن قطعه / محصول جدید</span>
              </button>
            </div>

            {/* Quick Stats & Filter Toolbar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-3 bg-slate-50 dark:bg-zinc-900/60 p-3.5 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80">
              
              {/* Search Box */}
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="جستجو نام قطعه، کد فنی، برند یا مدل..."
                  className="w-full pr-10 pl-4 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                />
              </div>

              {/* Special Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto text-xs font-bold">
                <button
                  onClick={() => setProductFilterSpecial('all')}
                  className={`px-3 py-1.5 rounded-xl transition-all ${
                    productFilterSpecial === 'all'
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold shadow-sm'
                      : 'bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:bg-slate-200/60'
                  }`}
                >
                  همه ({productList.length})
                </button>

                <button
                  onClick={() => setProductFilterSpecial('special')}
                  className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 ${
                    productFilterSpecial === 'special'
                      ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white font-black shadow-sm'
                      : 'bg-white dark:bg-zinc-900 text-orange-600 dark:text-orange-400 hover:bg-orange-500/10'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
                  <span>فروش ویژه ({productList.filter((p: any) => p.isSpecialOffer).length})</span>
                </button>

                <button
                  onClick={() => setProductFilterSpecial('inStock')}
                  className={`px-3 py-1.5 rounded-xl transition-all ${
                    productFilterSpecial === 'inStock'
                      ? 'bg-emerald-600 text-white font-extrabold shadow-sm'
                      : 'bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:bg-emerald-500/10'
                  }`}
                >
                  موجود ({productList.filter((p) => p.stock > 0).length})
                </button>

                <button
                  onClick={() => setProductFilterSpecial('outOfStock')}
                  className={`px-3 py-1.5 rounded-xl transition-all ${
                    productFilterSpecial === 'outOfStock'
                      ? 'bg-rose-600 text-white font-extrabold shadow-sm'
                      : 'bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:bg-rose-500/10'
                  }`}
                >
                  ناموجود ({productList.filter((p) => p.stock <= 0).length})
                </button>
              </div>

            </div>

            {/* Products Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-zinc-800">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="bg-slate-100/70 dark:bg-zinc-900/80 border-b border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 font-black">
                    <th className="py-3.5 px-4">تصویر & قطعه</th>
                    <th className="py-3.5 px-3">کد فنی</th>
                    <th className="py-3.5 px-3">برند / خودرو</th>
                    <th className="py-3.5 px-3">قیمت & تخفیف</th>
                    <th className="py-3.5 px-3 text-center">فروش ویژه</th>
                    <th className="py-3.5 px-3">موجودی</th>
                    <th className="py-3.5 px-4 text-center">عملیات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/80 font-bold">
                  {filteredProducts.map((p) => {
                    const isSpecial = (p as any).isSpecialOffer;
                    const discount = (p as any).discountPercent;
                    const origPrice = (p as any).originalPrice;

                    return (
                      <tr key={p.id} className="hover:bg-slate-50/80 dark:hover:bg-zinc-900/50 transition-colors">
                        
                        {/* Image & Product Name */}
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-white shrink-0">
                              <Image
                                src={p.image}
                                alt={p.name}
                                fill
                                className="object-cover"
                                referrerPolicy="no-referrer"
                              />
                              {isSpecial && (
                                <div className="absolute top-0 right-0 bg-red-600 text-white p-0.5 rounded-bl-lg">
                                  <Flame className="w-3 h-3" />
                                </div>
                              )}
                            </div>
                            <div>
                              <div className="text-slate-900 dark:text-white font-black line-clamp-1">{p.name}</div>
                              <span className="text-[10px] text-slate-400 dark:text-zinc-500 block font-semibold mt-0.5">
                                دسته: {p.categoryId}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Part Number */}
                        <td className="py-3 px-3">
                          <span className="font-mono text-orange-600 dark:text-orange-400 bg-orange-500/10 px-2 py-1 rounded-lg text-[11px] font-bold">
                            {p.partNumber}
                          </span>
                        </td>

                        {/* Brand / Model */}
                        <td className="py-3 px-3 text-slate-700 dark:text-zinc-300">
                          <div className="uppercase font-black text-xs">{p.brandId}</div>
                          <div className="text-[10px] text-slate-400">{p.modelId}</div>
                        </td>

                        {/* Price & Discount */}
                        <td className="py-3 px-3">
                          <div className="text-slate-900 dark:text-white font-black text-xs">
                            {formatPrice(p.price)}
                          </div>
                          {origPrice && origPrice > p.price && (
                            <div className="flex items-center gap-1 mt-0.5">
                              <span className="text-[10px] text-slate-400 line-through">
                                {formatPrice(origPrice)}
                              </span>
                              {discount && (
                                <span className="text-[9px] bg-red-500/10 text-red-600 dark:text-red-400 font-extrabold px-1 rounded">
                                  %{discount} تخفیف
                                </span>
                              )}
                            </div>
                          )}
                        </td>

                        {/* Special Sale Toggle Button */}
                        <td className="py-3 px-3 text-center">
                          <button
                            onClick={() => handleToggleSpecialOffer(p.id)}
                            className={`px-2.5 py-1 rounded-xl text-[10px] font-black transition-all flex items-center gap-1 mx-auto ${
                              isSpecial
                                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-sm shadow-orange-600/30 ring-2 ring-orange-500/30'
                                : 'bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 hover:bg-orange-500/10 hover:text-orange-600'
                            }`}
                          >
                            <Flame className={`w-3 h-3 ${isSpecial ? 'text-amber-300 animate-pulse' : 'text-slate-400'}`} />
                            <span>{isSpecial ? 'فروش ویژه فعال' : 'عادی (افزودن)'}</span>
                          </button>
                        </td>

                        {/* Stock */}
                        <td className="py-3 px-3">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                              p.stock > 0
                                ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                                : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                            }`}
                          >
                            {p.stock > 0 ? `${p.stock} عدد` : 'ناموجود'}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="py-3 px-4 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              onClick={() => handleStartEditProduct(p)}
                              className="p-1.5 rounded-xl bg-orange-500/10 text-orange-600 hover:bg-orange-600 hover:text-white transition-all"
                              title="ویرایش قطعه"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-1.5 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-600 hover:text-white transition-all"
                              title="حذف قطعه"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* ADD PRODUCT MODAL */}
            <AnimatePresence>
              {showAddProductModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white dark:bg-[#14141a] border border-slate-200 dark:border-zinc-800 rounded-3xl shadow-2xl p-6 w-full max-w-2xl my-8 relative max-h-[90vh] overflow-y-auto"
                  >
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-zinc-800">
                      <div className="flex items-center gap-2">
                        <Package className="w-5 h-5 text-orange-500" />
                        <h3 className="font-black text-sm text-slate-800 dark:text-zinc-100">
                          افزودن قطعه جدید به فروشگاه و انبار
                        </h3>
                      </div>
                      <button onClick={() => setShowAddProductModal(false)} className="text-slate-400 hover:text-rose-500">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <form onSubmit={handleCreateProduct} className="space-y-4 text-xs font-bold">
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">نام دقیق قطعه / محصول:</label>
                          <input
                            type="text"
                            required
                            value={prodName}
                            onChange={(e) => setProdName(e.target.value)}
                            placeholder="مثال: تسمه تایم اصلی تیگو 7"
                            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
                          />
                        </div>

                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">کد فنی قطعه (Part Number):</label>
                          <input
                            type="text"
                            required
                            value={prodPartNumber}
                            onChange={(e) => setProdPartNumber(e.target.value)}
                            placeholder="مثال: TIGGO7-TB-88"
                            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 font-mono"
                            dir="ltr"
                          />
                        </div>
                      </div>

                      {/* Image Input with Preview */}
                      <div>
                        <label className="block text-slate-700 dark:text-zinc-300 mb-1">آدرس اینترنتی تصویر قطعه (Image URL):</label>
                        <div className="flex items-center gap-3">
                          <input
                            type="text"
                            value={prodImage}
                            onChange={(e) => setProdImage(e.target.value)}
                            placeholder="https://images.unsplash.com/..."
                            className="flex-1 p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 font-mono text-[11px]"
                            dir="ltr"
                          />
                          <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-slate-100 shrink-0">
                            {prodImage ? (
                              <Image src={prodImage} alt="پیش‌نمایش" fill className="object-cover" referrerPolicy="no-referrer" />
                            ) : (
                              <ImageIcon className="w-5 h-5 text-slate-400 absolute inset-0 m-auto" />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Brand, Model, Category */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">برند خودرو:</label>
                          <select
                            value={prodBrandId}
                            onChange={(e) => {
                              setProdBrandId(e.target.value);
                              const models = carModels[e.target.value];
                              if (models && models.length > 0) setProdModelId(models[0].id);
                            }}
                            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
                          >
                            {carBrands.map((b) => (
                              <option key={b.id} value={b.id}>{b.name}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">مدل خودرو:</label>
                          <select
                            value={prodModelId}
                            onChange={(e) => setProdModelId(e.target.value)}
                            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
                          >
                            {(carModels[prodBrandId] || []).map((m) => (
                              <option key={m.id} value={m.id}>{m.name}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">دسته‌بندی اصلی:</label>
                          <select
                            value={prodCategoryId}
                            onChange={(e) => setProdCategoryId(e.target.value)}
                            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
                          >
                            {categories.map((c) => (
                              <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Pricing, Discount, Stock */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">قیمت فروش (تومان):</label>
                          <input
                            type="number"
                            required
                            value={prodPrice}
                            onChange={(e) => setProdPrice(Number(e.target.value))}
                            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">قیمت قبل تخفیف (اختیاری):</label>
                          <input
                            type="number"
                            value={prodOriginalPrice || ''}
                            onChange={(e) => setProdOriginalPrice(Number(e.target.value))}
                            placeholder="مثال: 2000000"
                            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">درصد تخفیف (%):</label>
                          <input
                            type="number"
                            value={prodDiscountPercent || ''}
                            onChange={(e) => setProdDiscountPercent(Number(e.target.value))}
                            placeholder="مثال: 15"
                            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 font-mono"
                          />
                        </div>
                      </div>

                      {/* Special Offer Toggle & Stock */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center bg-orange-500/5 p-3 rounded-2xl border border-orange-500/20">
                        <label className="flex items-center gap-3 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={prodIsSpecialOffer}
                            onChange={(e) => setProdIsSpecialOffer(e.target.checked)}
                            className="w-5 h-5 text-orange-600 rounded focus:ring-orange-500"
                          />
                          <div className="flex items-center gap-1.5 text-xs font-black text-orange-600 dark:text-orange-400">
                            <Flame className="w-4 h-4 text-amber-500" />
                            <span>افزودن به فروش ویژه (پیشنهاد شگفت‌انگیز)</span>
                          </div>
                        </label>

                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">موجودی در انبار (عدد):</label>
                          <input
                            type="number"
                            required
                            value={prodStock}
                            onChange={(e) => setProdStock(Number(e.target.value))}
                            className="w-full p-2 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 font-mono"
                          />
                        </div>
                      </div>

                      {/* Description */}
                      <div>
                        <label className="block text-slate-700 dark:text-zinc-300 mb-1">توضیحات و مشخصات تکمیلی:</label>
                        <textarea
                          rows={3}
                          value={prodDescription}
                          onChange={(e) => setProdDescription(e.target.value)}
                          placeholder="ویژگی‌ها، ضمانت، سازگاری با مدل‌ها..."
                          className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
                        />
                      </div>

                      <div className="pt-3 flex justify-end gap-2 border-t border-slate-100 dark:border-zinc-800">
                        <button
                          type="button"
                          onClick={() => setShowAddProductModal(false)}
                          className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-600 font-bold"
                        >
                          انصراف
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 text-white font-black shadow-lg shadow-orange-600/20"
                        >
                          ذخیره و ثبت محصول
                        </button>
                      </div>

                    </form>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* EDIT PRODUCT MODAL */}
            <AnimatePresence>
              {editingProduct && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white dark:bg-[#14141a] border border-slate-200 dark:border-zinc-800 rounded-3xl shadow-2xl p-6 w-full max-w-2xl my-8 relative max-h-[90vh] overflow-y-auto"
                  >
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-zinc-800">
                      <div className="flex items-center gap-2">
                        <Edit3 className="w-5 h-5 text-orange-500" />
                        <h3 className="font-black text-sm text-slate-800 dark:text-zinc-100">
                          ویرایش محصول: {editingProduct.name}
                        </h3>
                      </div>
                      <button onClick={() => setEditingProduct(null)} className="text-slate-400 hover:text-rose-500">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <form onSubmit={handleSaveEditedProduct} className="space-y-4 text-xs font-bold">
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">نام قطعه:</label>
                          <input
                            type="text"
                            required
                            value={prodName}
                            onChange={(e) => setProdName(e.target.value)}
                            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
                          />
                        </div>

                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">کد فنی (Part Number):</label>
                          <input
                            type="text"
                            required
                            value={prodPartNumber}
                            onChange={(e) => setProdPartNumber(e.target.value)}
                            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 font-mono"
                            dir="ltr"
                          />
                        </div>
                      </div>

                      {/* Image Input */}
                      <div>
                        <label className="block text-slate-700 dark:text-zinc-300 mb-1">آدرس عکس محصول:</label>
                        <div className="flex items-center gap-3">
                          <input
                            type="text"
                            value={prodImage}
                            onChange={(e) => setProdImage(e.target.value)}
                            className="flex-1 p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 font-mono text-[11px]"
                            dir="ltr"
                          />
                          <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-slate-100 shrink-0">
                            {prodImage && (
                              <Image src={prodImage} alt="پیش‌نمایش" fill className="object-cover" referrerPolicy="no-referrer" />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Brand, Model, Category */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">برند:</label>
                          <select
                            value={prodBrandId}
                            onChange={(e) => {
                              setProdBrandId(e.target.value);
                              const models = carModels[e.target.value];
                              if (models && models.length > 0) setProdModelId(models[0].id);
                            }}
                            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
                          >
                            {carBrands.map((b) => (
                              <option key={b.id} value={b.id}>{b.name}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">مدل:</label>
                          <select
                            value={prodModelId}
                            onChange={(e) => setProdModelId(e.target.value)}
                            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
                          >
                            {(carModels[prodBrandId] || []).map((m) => (
                              <option key={m.id} value={m.id}>{m.name}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">دسته‌بندی:</label>
                          <select
                            value={prodCategoryId}
                            onChange={(e) => setProdCategoryId(e.target.value)}
                            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
                          >
                            {categories.map((c) => (
                              <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Pricing & Discount */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">قیمت فروش (تومان):</label>
                          <input
                            type="number"
                            required
                            value={prodPrice}
                            onChange={(e) => setProdPrice(Number(e.target.value))}
                            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">قیمت اصلی قبل تخفیف:</label>
                          <input
                            type="number"
                            value={prodOriginalPrice || ''}
                            onChange={(e) => setProdOriginalPrice(Number(e.target.value))}
                            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">درصد تخفیف (%):</label>
                          <input
                            type="number"
                            value={prodDiscountPercent || ''}
                            onChange={(e) => setProdDiscountPercent(Number(e.target.value))}
                            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 font-mono"
                          />
                        </div>
                      </div>

                      {/* Special Offer & Stock */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center bg-orange-500/5 p-3 rounded-2xl border border-orange-500/20">
                        <label className="flex items-center gap-3 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={prodIsSpecialOffer}
                            onChange={(e) => setProdIsSpecialOffer(e.target.checked)}
                            className="w-5 h-5 text-orange-600 rounded focus:ring-orange-500"
                          />
                          <div className="flex items-center gap-1.5 text-xs font-black text-orange-600 dark:text-orange-400">
                            <Flame className="w-4 h-4 text-amber-500" />
                            <span>افزودن به فروش ویژه (پیشنهاد شگفت‌انگیز)</span>
                          </div>
                        </label>

                        <div>
                          <label className="block text-slate-700 dark:text-zinc-300 mb-1">موجودی انبار:</label>
                          <input
                            type="number"
                            required
                            value={prodStock}
                            onChange={(e) => setProdStock(Number(e.target.value))}
                            className="w-full p-2 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 font-mono"
                          />
                        </div>
                      </div>

                      {/* Description */}
                      <div>
                        <label className="block text-slate-700 dark:text-zinc-300 mb-1">توضیحات قطعه:</label>
                        <textarea
                          rows={3}
                          value={prodDescription}
                          onChange={(e) => setProdDescription(e.target.value)}
                          className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
                        />
                      </div>

                      <div className="pt-3 flex justify-end gap-2 border-t border-slate-100 dark:border-zinc-800">
                        <button
                          type="button"
                          onClick={() => setEditingProduct(null)}
                          className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-600 font-bold"
                        >
                          انصراف
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2.5 rounded-xl bg-orange-600 text-white font-black shadow-lg shadow-orange-600/20"
                        >
                          به‌روزرسانی و ذخیره
                        </button>
                      </div>

                    </form>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
