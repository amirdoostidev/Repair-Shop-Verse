import type {Metadata} from 'next';
import { Alexandria } from 'next/font/google';
import './globals.css'; // Global styles
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';

const alexandria = Alexandria({ subsets: ['arabic', 'latin'], variable: '--font-alexandria' });

export const metadata: Metadata = {
  title: {
    default: 'یدکی چین | تخصصی‌ترین فروشگاه آنلاین لوازم یدکی خودروهای چینی',
    template: '%s | یدکی چین',
  },
  description: 'فروشگاه تخصصی و مرجع تامین قطعات و لوازم یدکی فابریک خودروهای چری، ام‌وی‌ام، جک، فونیکس، هایما و برلیانس با استعلام قیمت آنی و ارسال سریع.',
  keywords: [
    'لوازم یدکی خودرو چینی',
    'یدکی چین',
    'قطعات چری',
    'قطعات فونیکس',
    'قطعات ام وی ام',
    'قطعات جک',
    'قطعات هایما',
    'استعلام قیمت لوازم یدکی',
    'لنت ترمز تیگو ۵',
  ],
  authors: [{ name: 'یدکی چین' }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    url: 'https://yadakichin.com',
    title: 'یدکی چین | تخصصی‌ترین مرکز تامین لوازم یدکی خودروهای چینی',
    description: 'خرید اینترنتی و استعلام فوری قیمت انواع قطعات موتوری، تعلیق، بدنه و برقی خودروهای چینی با ضمانت اصالت کالا',
    siteName: 'یدکی چین',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'یدکی چین | لوازم یدکی خودروهای چینی',
    description: 'فروشگاه تخصصی لوازم یدکی و قطعات فابریک خودروهای چینی',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fa" dir="rtl" className="dark" suppressHydrationWarning>
      <body className={`${alexandria.variable} font-sans font-medium bg-slate-50 text-slate-950 dark:bg-[#0a0a0c] dark:text-white antialiased`} suppressHydrationWarning>
        <ThemeProvider>
          <AuthProvider>
            <CartProvider>
              {children}
            </CartProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

