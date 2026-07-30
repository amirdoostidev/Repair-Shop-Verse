import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { HelpCircle, ChevronLeft, PhoneCall, ShieldCheck, Truck, CreditCard, RotateCcw } from 'lucide-react';

export const metadata = {
  title: 'سوالات متداول | مستر یدکی',
  description: 'پاسخ به سوالات متداول درباره خرید لوازم یدکی خودروهای چینی، نحوه ارسال، اصالت قطعات و ضمانت مرجوعی.',
};

const faqs = [
  {
    category: 'نحوه ثبت سفارش و پرداخت',
    icon: CreditCard,
    items: [
      {
        q: 'چگونه قطعه مورد نظر برای خودروی خود را پیدا کنم؟',
        a: 'می‌توانید از نوار جستجوی هوشمند در بالای سایت استفاده کرده و نام قطعه یا کد فنی (Part Number) را وارد کنید. همچنین از منوی انتخاب خودرو، برند و مدل ماشین خود (مانند تیگو ۵، جک S5، هایما S7 و...) را مشخص کنید تا فقط قطعات سازگار نمایش داده شوند.'
      },
      {
        q: 'آیا برای خرید نیاز به ثبت‌نام در سایت است؟',
        a: 'بله، ثبت‌نام اولیه با شماره تلفن همراه بسیار سریع بوده و برای پیگیری وضعیت ارسال مرسوله و ثبت فاکتور رسمی ضروری است.'
      },
      {
        q: 'روش‌های پرداخت به چه صورت است؟',
        a: 'پرداخت از طریق تمامی کارت‌های شتابی به صورت آنلاین و امن امکان‌پذیر است.'
      }
    ]
  },
  {
    category: 'اصالت کالا و ضمانت',
    icon: ShieldCheck,
    items: [
      {
        q: 'آیا قطعات موجود در مستر یدکی اورجینال و فابریک شرکتی هستند؟',
        a: 'بله، تمامی لوازم یدکی ارائه شده در مستر یدکی دارای نشان اصالت کالا و گارانتی تطبیق فنی با خودروی شما می‌باشند.'
      },
      {
        q: 'شرایط ۷ روز مهلت بازگشت کالا چیست؟',
        a: 'در صورت عدم استفاده از قطعه و آسیب ندیدن پلمب شرکتی و بسته‌بندی، تا ۷ روز پس از تحویل می‌توانید کالا را تعویض یا مرجوع کنید.'
      }
    ]
  },
  {
    category: 'ارسال و تحویل سفارش',
    icon: Truck,
    items: [
      {
        q: 'زمان ارسال سفارشات چقدر است؟',
        a: 'برای سفارشات شهر تهران ارسال از طریق پیک اکسپرس کمتر از ۳ ساعت انجام می‌شود. برای سایر استان‌ها از طریق پست پیشتاز یا تیپاکس ظرف ۲۴ الی ۴۸ کاری ارسال می‌گردد.'
      },
      {
        q: 'چگونه کد رهگیری پستی خود را دریافت کنم؟',
        a: 'پس از تحویل مرسوله به اداره پست یا تیپاکس، کد رهگیری از طریق پیامک ارسال شده و در بخش پیگیری سفارش در حساب کاربری شما قابل مشاهده خواهد بود.'
      }
    ]
  }
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0d] text-slate-900 dark:text-zinc-100 flex flex-col font-sans">
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-10 flex-1 w-full">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-zinc-400 mb-8 font-medium">
          <Link href="/" className="hover:text-orange-500 transition-colors">خانه</Link>
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="text-orange-600 dark:text-orange-400 font-bold">سوالات متداول</span>
        </nav>

        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-[2.5rem] p-8 sm:p-12 text-white mb-10 shadow-lg shadow-orange-600/10 relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-extrabold mb-4 backdrop-blur-sm">
              <HelpCircle className="w-4 h-4" />
              راهنمای مشتریان
            </span>
            <h1 className="text-2xl sm:text-4xl font-black mb-3 leading-tight">
              سوالات متداول خریداران
            </h1>
            <p className="text-xs sm:text-sm text-orange-100 font-medium leading-relaxed">
              پاسخ جامع به متداول‌ترین پرسش‌ها درباره استعلام قطعات، نحوه ثبت سفارش، ضمانت اصالت و نحوه ارسال لوازم یدکی خودروهای چینی.
            </p>
          </div>
        </div>

        {/* FAQ Groups */}
        <div className="space-y-8 mb-12">
          {faqs.map((group, idx) => {
            const Icon = group.icon;
            return (
              <div key={idx} className="bg-white dark:bg-[#121216] rounded-3xl border border-slate-200/80 dark:border-zinc-800/80 p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-zinc-800">
                  <div className="w-10 h-10 rounded-2xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">
                    {group.category}
                  </h2>
                </div>

                <div className="space-y-6">
                  {group.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="bg-slate-50 dark:bg-zinc-900/50 p-5 rounded-2xl border border-slate-100 dark:border-zinc-800/60">
                      <h3 className="text-sm font-extrabold text-slate-800 dark:text-zinc-100 mb-2 flex items-start gap-2">
                        <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0 mt-2"></span>
                        <span>{item.q}</span>
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed font-medium pr-4">
                        {item.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Support CTA */}
        <div className="bg-slate-900 text-white p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 border border-slate-800">
          <div>
            <h3 className="text-lg font-black mb-1">پاسخ سوال خود را پیدا نکردید؟</h3>
            <p className="text-xs text-slate-400 font-medium">کارشناسان فنی مستر یدکی در تمامی روزهای کاری آماده پاسخگویی به شما هستند.</p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-extrabold text-xs rounded-2xl shadow-lg transition-all flex items-center gap-2 shrink-0"
          >
            <PhoneCall className="w-4 h-4" />
            <span>ارتباط با پشتیبانی</span>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
