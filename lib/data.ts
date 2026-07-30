export const carBrands = [
  { id: 'chery', name: 'چری (Chery)', logo: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=400&auto=format&fit=crop' },
  { id: 'mvm', name: 'ام وی ام (MVM)', logo: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=400&auto=format&fit=crop' },
  { id: 'jac', name: 'جک (JAC)', logo: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=400&auto=format&fit=crop' },
  { id: 'lifan', name: 'لیفان (Lifan)', logo: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=400&auto=format&fit=crop' },
  { id: 'geely', name: 'جیلی (Geely)', logo: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=400&auto=format&fit=crop' },
];

export const carModels: Record<string, {id: string, name: string}[]> = {
  chery: [
    { id: 'tiggo7', name: 'تیگو 7 (Tiggo 7)' },
    { id: 'tiggo5', name: 'تیگو 5 (Tiggo 5)' },
    { id: 'arrizo5', name: 'آریزو 5 (Arrizo 5)' },
  ],
  mvm: [
    { id: 'x33', name: 'X33' },
    { id: 'x22', name: 'X22' },
    { id: '315', name: '315' },
  ],
  jac: [
    { id: 'j5', name: 'J5' },
    { id: 's5', name: 'S5' },
    { id: 's3', name: 'S3' },
  ],
  lifan: [
    { id: '820', name: '820' },
    { id: 'x60', name: 'X60' },
  ],
  geely: [
    { id: 'emgrand7', name: 'امگرند 7 (Emgrand 7)' },
  ]
};

export interface Category {
  id: string;
  name: string;
  icon: string;
  subcategories?: { id: string; name: string }[];
}

export const categories: Category[] = [
  { 
    id: 'engine', 
    name: 'قطعات موتوری', 
    icon: 'Wrench',
    subcategories: [
      { id: 'cylinder', name: 'سیلندر و سرسیلندر' },
      { id: 'belts', name: 'تسمه و غلتک' },
      { id: 'gaskets', name: 'واشر و کاسه نمد' },
      { id: 'pistons', name: 'پیستون و رینگ' },
      { id: 'valves', name: 'سوپاپ و متعلقات' }
    ]
  },
  { 
    id: 'body', 
    name: 'قطعات بدنه', 
    icon: 'Car',
    subcategories: [
      { id: 'lights', name: 'چراغ و پروژکتور' },
      { id: 'bumpers', name: 'سپر و متعلقات' },
      { id: 'mirrors', name: 'آینه جانبی' },
      { id: 'doors', name: 'درب و کاپوت' },
      { id: 'grille', name: 'جلو پنجره' }
    ]
  },
  { 
    id: 'suspension', 
    name: 'جلوبندی و تعلیق', 
    icon: 'Settings',
    subcategories: [
      { id: 'shock-absorbers', name: 'کمک فنر' },
      { id: 'ball-joints', name: 'سیبک و بوش' },
      { id: 'steering-rack', name: 'جعبه فرمان' },
      { id: 'control-arms', name: 'طبق' },
      { id: 'wheel-bearing', name: 'بلبرینگ چرخ' }
    ]
  },
  { 
    id: 'electrical', 
    name: 'قطعات برقی', 
    icon: 'Zap',
    subcategories: [
      { id: 'sensors', name: 'سنسورها' },
      { id: 'coils', name: 'کویل و شمع' },
      { id: 'alternator', name: 'دینام و استارت' },
      { id: 'ecu', name: 'کامپیوتر و ایسیو' },
      { id: 'switches', name: 'کلید و سوئیچ' }
    ]
  },
  { 
    id: 'consumable', 
    name: 'قطعات مصرفی', 
    icon: 'Disc',
    subcategories: [
      { id: 'brake-pads', name: 'لنت ترمز' },
      { id: 'filters', name: 'فیلترها' },
      { id: 'oils', name: 'روغن و سیالات' },
      { id: 'wipers', name: 'تیغه برف پاک‌کن' },
      { id: 'spark-plugs', name: 'شمع موتور' }
    ]
  },
  {
    id: 'transmission',
    name: 'قطعات گیربکس',
    icon: 'Cog',
    subcategories: [
      { id: 'clutch', name: 'دیسک و صفحه' },
      { id: 'gearbox-parts', name: 'قطعات داخل گیربکس' },
      { id: 'gearbox-mount', name: 'دسته موتور و گیربکس' },
      { id: 'cv-joints', name: 'پلوس و سرپلوس' }
    ]
  }
];

export interface Product {
  id: string;
  name: string;
  partNumber: string;
  price: number;
  brandId: string;
  modelId: string;
  categoryId: string;
  subcategoryId?: string;
  image: string;
  stock: number;
  description?: string;
  specifications?: Record<string, string>;
}

export const products: Product[] = [
  {
    id: 'p1',
    name: 'لنت ترمز جلو ام وی ام X33',
    partNumber: 'T11-3501080',
    price: 850000,
    brandId: 'mvm',
    modelId: 'x33',
    categoryId: 'consumable',
    subcategoryId: 'brake-pads',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800&auto=format&fit=crop',
    stock: 12,
    description: 'لنت ترمز اصلی شرکتی مناسب خودرو ام وی ام X33 با گیرایی فوق‌العاده و بدون صدا، ساخت کشور چین تحت لیسانس رسمی.',
    specifications: {
      'کد فنی': 'T11-3501080',
      'برند خودرو': 'MVM (ام وی ام)',
      'مدل خودرو': 'X33',
      'موقعیت نصب': 'چرخ‌های جلو',
      'کشور سازنده': 'چین (اصلی شرکتی)',
      'گارانتی': 'اصالت و سلامت فیزیکی کالا'
    }
  },
  {
    id: 'p2',
    name: 'فیلتر روغن چری تیگو 5',
    partNumber: 'E4G18-1012010',
    price: 180000,
    brandId: 'chery',
    modelId: 'tiggo5',
    categoryId: 'consumable',
    subcategoryId: 'filters',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=800&auto=format&fit=crop',
    stock: 45,
    description: 'فیلتر روغن فابریک چری تیگو ۵ با تصفیه دقیق ذرات و افزایش طول عمر روغن و قطعات موتوری.',
    specifications: {
      'کد فنی': 'E4G18-1012010',
      'برند خودرو': 'Chery (چری)',
      'مدل خودرو': 'Tiggo 5',
      'نوع قطعه': 'فیلتر روغن',
      'گارانتی': 'اصالت و سلامت فیزیکی'
    }
  },
  {
    id: 'p3',
    name: 'چراغ جلو راست جک S5',
    partNumber: '4121100U8010',
    price: 4500000,
    brandId: 'jac',
    modelId: 's5',
    categoryId: 'body',
    subcategoryId: 'lights',
    image: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?q=80&w=800&auto=format&fit=crop',
    stock: 3,
    description: 'چراغ جلو سمت راست جک S5 موتور توربو، با لنز شفاف و ال‌ای‌دی دی‌لایت با کیفیت بالا.',
    specifications: {
      'کد فنی': '4121100U8010',
      'برند خودرو': 'JAC (جک)',
      'مدل خودرو': 'S5',
      'جهت نصب': 'سمت راست (شاگرد)',
      'نوع چراغ': 'عدسی‌دار همراه با دی‌لایت'
    }
  },
  {
    id: 'p4',
    name: 'کمک فنر جلو لیفان X60',
    partNumber: 'L2905100',
    price: 1250000,
    brandId: 'lifan',
    modelId: 'x60',
    categoryId: 'suspension',
    subcategoryId: 'shock-absorbers',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=800&auto=format&fit=crop',
    stock: 8,
    description: 'کمک فنر روغنی-گازی فابریک لیفان X60 با نرمی استاندارد و کاهش ضربات جاده.',
    specifications: {
      'کد فنی': 'L2905100',
      'برند خودرو': 'Lifan (لیفان)',
      'مدل خودرو': 'X60',
      'موقعیت': 'جلو',
      'سیستم کمک': 'روغنی گازی'
    }
  },
  {
    id: 'p5',
    name: 'تسمه تایم جیلی امگرند 7',
    partNumber: '1136000148',
    price: 650000,
    brandId: 'geely',
    modelId: 'emgrand7',
    categoryId: 'engine',
    subcategoryId: 'belts',
    image: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?q=80&w=800&auto=format&fit=crop',
    stock: 15,
    description: 'تسمه تایم مقاوم در برابر کشش و حرارت بالا مناسب جیلی امگرند ۷ اصلی.',
    specifications: {
      'کد فنی': '1136000148',
      'برند خودرو': 'Geely (جیلی)',
      'مدل خودرو': 'Emgrand 7',
      'تعداد دندانه': '114 دندانه'
    }
  },
  {
    id: 'p6',
    name: 'سپر جلو آریزو 5',
    partNumber: 'J68-2803110',
    price: 3200000,
    brandId: 'chery',
    modelId: 'arrizo5',
    categoryId: 'body',
    subcategoryId: 'bumpers',
    image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=800&auto=format&fit=crop',
    stock: 2,
    description: 'پوسته سپر جلو خام (آماده رنگ‌آمیزی) آریزو ۵ با انعطاف‌پذیری و مقاومت عالی.',
    specifications: {
      'کد فنی': 'J68-2803110',
      'برند خودرو': 'Chery (چری)',
      'مدل خودرو': 'Arrizo 5',
      'جنس': 'پلاستیک فشرده ABS'
    }
  },
  {
    id: 'p7',
    name: 'پمپ بنزین کامل چری تیگو 7',
    partNumber: 'T15-1106010',
    price: 2400000,
    brandId: 'chery',
    modelId: 'tiggo7',
    categoryId: 'engine',
    subcategoryId: 'valves',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop',
    stock: 0,
    description: 'مجموعه درجه باک و پمپ بنزین کامل شرکتی چری تیگو ۷.',
    specifications: {
      'کد فنی': 'T15-1106010',
      'برند خودرو': 'Chery (چری)',
      'مدل خودرو': 'Tiggo 7'
    }
  },
  {
    id: 'p8',
    name: 'شمع موتور ایریدیوم ام وی ام 315',
    partNumber: 'F01R00A038',
    price: 420000,
    brandId: 'mvm',
    modelId: '315',
    categoryId: 'consumable',
    subcategoryId: 'spark-plugs',
    image: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?q=80&w=800&auto=format&fit=crop',
    stock: 20,
    description: 'شمع سوزنی ایریدیوم جرقه‌زنی دقیق، کاهش مصرف سوخت و شتاب‌گیری بهتر ام وی ام ۳۱۵.',
    specifications: {
      'کد فنی': 'F01R00A038',
      'برند خودرو': 'MVM (ام وی ام)',
      'مدل خودرو': '315',
      'جنس الکترود': 'ایریدیوم'
    }
  },
  {
    id: 'p9',
    name: 'دیسک چرخ جلو جک J5',
    partNumber: '3501100U8010',
    price: 1650000,
    brandId: 'jac',
    modelId: 'j5',
    categoryId: 'suspension',
    subcategoryId: 'wheel-bearing',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800&auto=format&fit=crop',
    stock: 6,
    description: 'دیسک ترمز خنک‌شونده جلو جک J5 مقاومت بالا در برابر تاب‌دیدگی و حرارت.',
    specifications: {
      'کد فنی': '3501100U8010',
      'برند خودرو': 'JAC (جک)',
      'مدل خودرو': 'J5'
    }
  },
  {
    id: 'p10',
    name: 'آینه جانبی چپ برقی راهنمادار لیفان 620',
    partNumber: 'B8202100',
    price: 1950000,
    brandId: 'lifan',
    modelId: '620',
    categoryId: 'body',
    subcategoryId: 'mirrors',
    image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=800&auto=format&fit=crop',
    stock: 4,
    description: 'آینه جانبی سمت چپ برقی تاشو دارای راهنما LED شفاف فابریک لیفان ۶۲۰.',
    specifications: {
      'کد فنی': 'B8202100',
      'برند خودرو': 'Lifan (لیفان)',
      'مدل خودرو': '620'
    }
  },
  {
    id: 'p11',
    name: 'سرسیلندر کامل چری تیگو 5',
    partNumber: 'E4G18-1007010',
    price: 12800000,
    brandId: 'chery',
    modelId: 'tiggo5',
    categoryId: 'engine',
    subcategoryId: 'cylinder',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=800&auto=format&fit=crop',
    stock: 2,
    description: 'سرسیلندر کامل چری تیگو ۵ همراه با سوپاپ و میل سوپاپ‌ها اصلی آلومینیومی.',
    specifications: {
      'کد فنی': 'E4G18-1007010',
      'برند خودرو': 'Chery (چری)',
      'مدل خودرو': 'Tiggo 5',
      'نوع قطعه': 'سرسیلندر کامل'
    }
  },
  {
    id: 'p12',
    name: 'دیسک و صفحه کلاچ ام وی ام X22',
    partNumber: 'A13-1601020',
    price: 4900000,
    brandId: 'mvm',
    modelId: 'x22',
    categoryId: 'transmission',
    subcategoryId: 'clutch',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800&auto=format&fit=crop',
    stock: 9,
    description: 'کیت کامل کلاچ (دیسک، صفحه و بلبرینگ کلاچ) فابریک ام وی ام X22 دنده‌ای.',
    specifications: {
      'کد فنی': 'A13-1601020',
      'برند خودرو': 'MVM (ام وی ام)',
      'مدل خودرو': 'X22',
      'نوع کلاچ': 'ارگانیک اصلی'
    }
  },
  {
    id: 'p13',
    name: 'سنسور اکسیژن بالا جک S3',
    partNumber: '1026040GG010',
    price: 1350000,
    brandId: 'jac',
    modelId: 's3',
    categoryId: 'electrical',
    subcategoryId: 'sensors',
    image: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?q=80&w=800&auto=format&fit=crop',
    stock: 14,
    description: 'سنسور اکسیژن اصلی موتور جک S3 تنظیم دقیق نسبت سوخت و هوا.',
    specifications: {
      'کد فنی': '1026040GG010',
      'برند خودرو': 'JAC (جک)',
      'مدل خودرو': 'S3'
    }
  },
  {
    id: 'p14',
    name: 'پلوس کامل سمت راست ام وی ام 315',
    partNumber: 'A13-2203010',
    price: 3600000,
    brandId: 'mvm',
    modelId: '315',
    categoryId: 'transmission',
    subcategoryId: 'cv-joints',
    image: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?q=80&w=800&auto=format&fit=crop',
    stock: 5,
    description: 'مجموعه کامل پلوس و سرپلوس سمت راست ام وی ام ۳۱۵ همراه با گردگیرها.',
    specifications: {
      'کد فنی': 'A13-2203010',
      'برند خودرو': 'MVM (ام وی ام)',
      'مدل خودرو': '315'
    }
  }
];

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
};

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getSubcategoryById(categoryId: string, subcategoryId: string) {
  const cat = getCategoryById(categoryId);
  return cat?.subcategories?.find((s) => s.id === subcategoryId);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((p) => p.categoryId === categoryId);
}

export function getProductsBySubcategory(categoryId: string, subcategoryId: string): Product[] {
  return products.filter((p) => p.categoryId === categoryId && p.subcategoryId === subcategoryId);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

