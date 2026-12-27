import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  ADVANTAGE_ITEMS,
  FAQ_ITEMS,
  IMAGES,
  INDUSTRIES,
  PROCESS_STEPS,
  PRODUCT_LINES,
  ProductLineItem,
  REAL_CONTACTS,
} from './data/imanplastData';
import { AccordionList } from './components/AccordionList';
import { ProductSpecModal } from './components/ProductSpecModal';
import { QuoteSection } from './components/QuoteSection';
import { SafeImage } from './components/SafeImage';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProductModal, setSelectedProductModal] = useState<ProductLineItem | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [quoteProductId, setQuoteProductId] = useState<string>(PRODUCT_LINES[0].id);
  const [quoteSignal, setQuoteSignal] = useState<number>(0);

  const activeStep = PROCESS_STEPS[activeStepIndex];

  const jumpToRfqWithProduct = (productId: string) => {
    setQuoteProductId(productId);
    setQuoteSignal((prev) => prev + 1);
    setMobileMenuOpen(false);
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#E2E4E8] text-[#121212]">
      <div className="max-w-[1440px] mx-auto bg-[#F2F3F5] shadow-[0_0_40px_rgba(0,0,0,0.08)]">
        {/* TOP NAVIGATION */}
        <header className="w-full border-b border-[#D4D6DA] bg-[#F2F3F5]/95 backdrop-blur-sm sticky top-0 z-40">
          <div className="px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-8">
            {/* Logo */}
            <a href="#top" className="flex items-center gap-3 shrink-0">
              <div className="w-9 h-9 bg-[#E84E0F] flex items-center justify-center text-white font-en font-extrabold text-sm tracking-tight">
                IP
              </div>
              <div className="leading-tight whitespace-nowrap">
                <span className="block text-base font-extrabold tracking-tight text-[#121212]">
                  ایمان پلاست
                </span>
              </div>
            </a>

            {/* Center Nav */}
            <nav
              aria-label="منوی اصلی"
              className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#121212]/80"
            >
              <a
                href="#products"
                className="hover:text-[#E84E0F] transition-colors whitespace-nowrap shrink-0"
              >
                محصولات
              </a>
              <a
                href="#precision"
                className="hover:text-[#E84E0F] transition-colors whitespace-nowrap shrink-0"
              >
                توانمندی فنی
              </a>
              <a
                href="#process"
                className="hover:text-[#E84E0F] transition-colors whitespace-nowrap shrink-0"
              >
                فرایند تولید
              </a>
              <a
                href="#industries"
                className="hover:text-[#E84E0F] transition-colors whitespace-nowrap shrink-0"
              >
                صنایع هدف
              </a>
              <a
                href="#faq"
                className="hover:text-[#E84E0F] transition-colors whitespace-nowrap shrink-0"
              >
                پرسش‌های متداول
              </a>
            </nav>

            {/* Primary CTA */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#quote"
                className="bg-[#121212] text-white text-xs sm:text-sm font-medium px-5 sm:px-6 py-3 hover:bg-[#E84E0F] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>استعلام و سفارش</span>
                <span className="font-en" aria-hidden="true">←</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#D4D6DA] text-[#121212] hover:bg-white cursor-pointer"
                aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav className="lg:hidden border-t border-[#D4D6DA] bg-[#F2F3F5] px-5 py-3 flex flex-col text-sm font-medium">
              {[
                ['#products', 'محصولات'],
                ['#precision', 'توانمندی فنی'],
                ['#advantages', 'مزایای مهندسی'],
                ['#process', 'فرایند تولید'],
                ['#industries', 'صنایع هدف'],
                ['#faq', 'پرسش‌های متداول'],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 border-b border-[#D4D6DA]/70 last:border-b-0 hover:text-[#E84E0F]"
                >
                  {label}
                </a>
              ))}
            </nav>
          )}
        </header>

        <main id="top">
          {/* SECTION / 01 : HERO */}
          <section className="relative w-full min-h-[640px] lg:h-[784px] bg-[#ECEEF1] border-b border-[#D4D6DA] overflow-hidden flex flex-col">
            {/* Real Hero Background Image */}
            <div className="absolute inset-0 z-0">
              <SafeImage
                src={IMAGES.heroWide}
                alt="مجموعه سه‌بعدی درب‌های پلاستیکی فلیپ‌تاپ سفید، مشکی و نارنجی صنعتی به همراه پریفرم‌های شفاف PET"
                fallbackTitle="ایمان پلاست"
                className="w-full h-full object-cover object-left lg:object-center"
              />
              {/* Soft readability scrim on narrow viewports where headline overlaps imagery */}
              <div className="absolute inset-0 bg-gradient-to-l from-[#ECEEF1]/95 via-[#ECEEF1]/75 to-transparent lg:from-[#ECEEF1]/90 lg:via-[#ECEEF1]/35 lg:to-transparent" />
            </div>

            <div className="relative z-10 w-full h-full px-5 sm:px-8 lg:px-12 pt-8 sm:pt-10 pb-12 sm:pb-14 flex flex-col justify-between flex-1">
              {/* Top Micro Bar */}
              <div className="flex items-center justify-between border-b border-[#D4D6DA]/90 pb-4 text-[11px] sm:text-xs font-en tracking-widest text-[#6E7278]">
                <div className="flex items-center gap-4 sm:gap-6">
                  <span className="text-[#121212] font-semibold">
                    PRECISION CLOSURES &amp; PREFORMS
                  </span>
                  <span className="text-[#E84E0F] font-bold">/ 01</span>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  <span>SCROLL FOR SPECS</span>
                </div>
              </div>

              {/* Main Hero Content */}
              <div className="w-full lg:w-[720px] my-10 lg:my-auto">
                <h1
                  className="text-4xl sm:text-6xl lg:text-[72px] font-extrabold leading-[1.15] tracking-tight text-[#121212] mb-6 sm:mb-8"
                  style={{ textWrap: 'balance' }}
                >
                  دقت مهندسی
                  <br />
                  در تولید انواع
                  <br />
                  <span className="text-[#6E7278]">درب پلاستیکی و پریفرم</span>
                </h1>

                <p className="text-base sm:text-lg text-[#4A4E54] max-w-xl leading-relaxed mb-8 sm:mb-10">
                  طراحی قالب و تولید انبوه درب‌های آب‌بند صنایع غذایی، ادویه، دارویی و شوینده با
                  مواد اولیه <span className="font-en font-semibold text-[#121212]">Food-Grade</span>{' '}
                  و تلرانس میکرونی از سال ۱۳۷۸ در شهرک صنعتی کلات مشهد.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#products"
                    className="bg-[#121212] text-white px-7 py-4 text-sm font-medium hover:bg-[#E84E0F] transition-colors inline-flex items-center gap-3 whitespace-nowrap"
                  >
                    <span>مشاهده کاتالوگ محصولات</span>
                    <span className="font-en" aria-hidden="true">←</span>
                  </a>
                  <a
                    href="#advantages"
                    className="border border-[#121212]/25 bg-[#F2F3F5]/80 backdrop-blur-xs text-[#121212] px-7 py-4 text-sm font-medium hover:border-[#121212] transition-colors inline-flex items-center gap-3 whitespace-nowrap"
                  >
                    <span>بررسی مشخصات فنی</span>
                  </a>
                </div>
              </div>

              {/* Trust Strip */}
              <div className="pt-6 border-t border-[#D4D6DA]/90 flex flex-wrap items-center gap-6 sm:gap-8 text-xs text-[#4A4E54] w-full lg:w-[720px]">
                <div className="flex items-center gap-3">
                  <span className="font-en font-bold text-[#121212] text-sm">
                    ISO 9001 / HACCP
                  </span>
                  <span>استاندارد تولید بهداشتی</span>
                </div>
                <span className="hidden sm:inline-block w-px h-4 bg-[#D4D6DA]" aria-hidden="true" />
                <div className="flex items-center gap-3">
                  <span className="font-en font-bold text-[#121212] text-sm tabular-nums">
                    250+
                  </span>
                  <span>کارخانه و برند همکار در کشور</span>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION / 02 : DARK INDUSTRIAL FOCUS & STATS */}
          <section id="precision" className="w-full bg-[#121212] text-white border-b border-[#2E3034]">
            <div className="px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                {/* Right Column: Headline */}
                <div className="lg:col-span-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-4 text-xs font-en tracking-widest mb-8">
                      <span className="text-[#E84E0F] font-bold">/ 02</span>
                      <span className="text-white/50">OUR FOCUS</span>
                    </div>
                    <h2 className="text-4xl lg:text-5xl font-extrabold leading-[1.2] mb-6">
                      دقت میکرونی
                      <br />
                      در تمام جزئیات
                    </h2>
                    <p className="text-base text-white/65 leading-relaxed max-w-sm">
                      از طراحی سه‌بعدی قالب در واحد مهندسی تا تزریق تمام‌اتوماتیک در محیط بهداشتی،
                      هر درب قبل از بسته‌بندی تست آب‌بندی می‌شود.
                    </p>
                  </div>
                  <div className="mt-10">
                    <a
                      href="#process"
                      className="inline-flex items-center gap-3 text-sm font-medium border-b border-white/40 pb-2 hover:border-[#E84E0F] hover:text-[#E84E0F] transition-colors"
                    >
                      <span>مشاهده فرایند تولید و کنترل کیفیت</span>
                      <span className="font-en" aria-hidden="true">←</span>
                    </a>
                  </div>
                </div>

                {/* Center Column: Real Dark Mold Macro Image */}
                <div className="lg:col-span-4 bg-[#191A1C] border border-[#2E3034] overflow-hidden min-h-[320px]">
                  <SafeImage
                    src={IMAGES.moldMacroDark}
                    alt="نمای ماکرو از قالب فولادی چندحفره‌ای تزریق پلاستیک با ماشین‌کاری دقیق CNC"
                    fallbackTitle="قالب تزریق دقیق"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Left Column: Vertical Ruled Stats */}
                <div className="lg:col-span-4 flex flex-col justify-between lg:border-r border-[#2E3034] lg:pr-10">
                  <div className="py-5 border-b border-[#2E3034] flex items-baseline justify-between">
                    <span className="font-en text-4xl font-bold tracking-tight tabular-nums">
                      250+
                    </span>
                    <span className="text-xs text-white/65">پروژه و قالب فعال</span>
                  </div>
                  <div className="py-5 border-b border-[#2E3034] flex items-baseline justify-between">
                    <span className="font-en text-4xl font-bold tracking-tight tabular-nums">
                      85t
                    </span>
                    <span className="text-xs text-white/65">ظرفیت تولید روزانه</span>
                  </div>
                  <div className="py-5 border-b border-[#2E3034] flex items-baseline justify-between">
                    <span className="font-en text-4xl font-bold tracking-tight tabular-nums">
                      99.9%
                    </span>
                    <span className="text-xs text-white/65">دقت آب‌بندی و کنترل کیفیت</span>
                  </div>
                  <div className="py-5 flex items-baseline justify-between">
                    <span className="font-en text-4xl font-bold tracking-tight text-[#E84E0F] tabular-nums">
                      24h
                    </span>
                    <span className="text-xs text-white/65">ارسال نمونه فیزیکی به کارخانه‌ها</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION / 03 : SOLUTIONS & PRODUCTS (CROSSHAIR GRID) */}
          <section id="products" className="w-full bg-[#F2F3F5] border-b border-[#D4D6DA] scroll-mt-20">
            <div className="px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Intro Column */}
                <div className="lg:col-span-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-4 text-xs font-en tracking-widest mb-6">
                      <span className="text-[#E84E0F] font-bold">/ 03</span>
                      <span className="text-[#6E7278]">PRODUCT LINES</span>
                    </div>
                    <h2 className="text-3xl lg:text-4xl font-extrabold leading-[1.25] text-[#121212] mb-5">
                      راهکارهای بسته‌بندی
                      <br />
                      برای صنایع پیشرو
                    </h2>
                    <p className="text-sm text-[#6E7278] leading-relaxed mb-8">
                      دسته‌بندی‌شده بر اساس قطر دهانه (<span className="font-en">28mm</span> تا{' '}
                      <span className="font-en">83mm</span>)، جنس پلیمر و نوع آب‌بندی. برای مشاهده
                      مشخصات فنی روی هر محصول کلیک کنید.
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => jumpToRfqWithProduct(PRODUCT_LINES[0].id)}
                      className="border border-[#121212]/30 px-6 py-3 text-xs font-medium hover:bg-[#121212] hover:text-white transition-colors inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>درخواست نمونه و مشاوره</span>
                      <span className="font-en" aria-hidden="true">↗</span>
                    </button>
                  </div>
                </div>

                {/* 3 Product Columns */}
                <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 border border-[#D4D6DA] lg:border-l-0 lg:border-y-0 lg:border-r">
                  {PRODUCT_LINES.map((product, idx) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => setSelectedProductModal(product)}
                      className={`p-7 lg:p-8 flex flex-col justify-between text-right group hover:bg-white transition-colors cursor-pointer ${
                        idx < PRODUCT_LINES.length - 1
                          ? 'border-b md:border-b-0 md:border-l border-[#D4D6DA]'
                          : ''
                      }`}
                    >
                      <div className="w-full">
                        <div className="flex items-center justify-between text-xs font-en text-[#6E7278] mb-6">
                          <span>{product.index}</span>
                          <span className="text-lg font-light text-[#121212] group-hover:text-[#E84E0F] transition-colors">
                            +
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-[#121212] mb-2 group-hover:text-[#E84E0F] transition-colors">
                          {product.title}
                        </h3>
                        <p className="text-xs text-[#6E7278] leading-relaxed mb-5">
                          {product.description}
                        </p>
                        <div className="text-[11px] font-en text-[#121212]/70 flex items-center gap-2 mb-6">
                          <span>{product.neckTag}</span>
                          <span aria-hidden="true">·</span>
                          <span>{product.materialTag}</span>
                        </div>
                      </div>
                      <div className="aspect-[3/4] w-full bg-[#E8EAEE] border border-[#D4D6DA] overflow-hidden">
                        <SafeImage
                          src={product.image}
                          alt={product.imageAlt}
                          fallbackTitle={product.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* SECTION / 04 : TECHNICAL ADVANTAGES (ACCORDION) */}
          <section id="advantages" className="w-full bg-white border-b border-[#D4D6DA] scroll-mt-20">
            <div className="px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* CAD Blueprint Image & Key Metrics */}
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-4 text-xs font-en tracking-widest mb-6">
                    <span className="text-[#E84E0F] font-bold">/ 04</span>
                    <span className="text-[#6E7278]">TECHNICAL ADVANTAGES</span>
                  </div>
                  <div className="aspect-[16/10] w-full bg-[#ECEEF1] border border-[#D4D6DA] overflow-hidden mb-6">
                    <SafeImage
                      src={IMAGES.cadWireframe}
                      alt="نقشه مهندسی CAD و مقطع فنی درب پلاستیکی و رزوه دهانه پریفرم"
                      fallbackTitle="نقشه فنی CAD"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-6 border-t border-[#D4D6DA] pt-6">
                    <div>
                      <div className="font-en text-3xl font-extrabold text-[#121212] tabular-nums">
                        ±0.05<span className="text-[#E84E0F] text-lg">mm</span>
                      </div>
                      <div className="text-xs text-[#6E7278] mt-1">تلرانس دقیق رزوه و دهانه</div>
                    </div>
                    <div>
                      <div className="font-en text-3xl font-extrabold text-[#121212] tabular-nums">
                        100<span className="text-[#E84E0F] text-lg">%</span>
                      </div>
                      <div className="text-xs text-[#6E7278] mt-1">مواد اولیه نو و غیربازیافتی</div>
                    </div>
                  </div>
                </div>

                {/* Accordion Column */}
                <div className="lg:col-span-6">
                  <div className="text-xs font-bold text-[#E84E0F] mb-3">
                    مزایای همکاری با ایمان پلاست
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-extrabold text-[#121212] mb-8">
                    چرا کارخانه‌ها به ما اعتماد می‌کنند؟
                  </h2>
                  <AccordionList items={ADVANTAGE_ITEMS} defaultOpenId="adv-1" />
                </div>
              </div>
            </div>
          </section>

          {/* SECTION / 05 (NEW #1) : INTERACTIVE PRODUCTION PROCESS */}
          <section id="process" className="w-full bg-[#F2F3F5] border-b border-[#D4D6DA] scroll-mt-20">
            <div className="px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <div className="flex items-center gap-4 text-xs font-en tracking-widest mb-4">
                    <span className="text-[#E84E0F] font-bold">/ 05</span>
                    <span className="text-[#6E7278]">ENGINEERING WORKFLOW</span>
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-extrabold text-[#121212]">
                    فرایند طراحی، قالب‌سازی و تولید
                  </h2>
                </div>
                <p className="text-sm text-[#6E7278] max-w-md leading-relaxed">
                  برای بررسی مشخصات کنترل کیفیت و زمان‌بندی هر مرحله، روی گام مورد نظر کلیک کنید.
                </p>
              </div>

              {/* 4-Step Selector Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#D4D6DA] bg-white">
                {PROCESS_STEPS.map((item, idx) => {
                  const isActive = idx === activeStepIndex;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveStepIndex(idx)}
                      aria-pressed={isActive}
                      className={`p-7 text-right transition-colors flex flex-col justify-between cursor-pointer ${
                        idx < PROCESS_STEPS.length - 1
                          ? 'border-b lg:border-b-0 lg:border-l border-[#D4D6DA]'
                          : ''
                      } ${
                        isActive
                          ? 'bg-[#121212] text-white'
                          : 'bg-white text-[#121212] hover:bg-[#F2F3F5]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs font-en mb-6">
                          <span className={isActive ? 'text-[#E84E0F] font-bold' : 'text-[#6E7278]'}>
                            {item.step}
                          </span>
                          <span
                            className={`text-[10px] tracking-widest ${
                              isActive ? 'text-white/60' : 'text-[#6E7278]'
                            }`}
                          >
                            {item.enLabel}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold mb-2.5">{item.title}</h3>
                        <p
                          className={`text-xs leading-relaxed ${
                            isActive ? 'text-white/70' : 'text-[#6E7278]'
                          }`}
                        >
                          {item.summary}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Technical Readout Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 mt-8 border-t border-[#D4D6DA]">
                <div>
                  <span className="block text-[11px] font-en tracking-widest text-[#6E7278] mb-1">
                    TOLERANCE
                  </span>
                  <span className="text-sm font-bold text-[#121212] tabular-nums">
                    {activeStep.tolerance}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-en tracking-widest text-[#6E7278] mb-1">
                    LEAD TIME / CAPACITY
                  </span>
                  <span className="text-sm font-bold text-[#121212] tabular-nums">
                    {activeStep.duration}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-en tracking-widest text-[#6E7278] mb-1">
                    STANDARD
                  </span>
                  <span className="text-sm font-bold text-[#121212]">{activeStep.standard}</span>
                </div>
                <div>
                  <span className="block text-[11px] font-en tracking-widest text-[#6E7278] mb-1">
                    OUTPUT
                  </span>
                  <span className="text-sm font-bold text-[#E84E0F]">
                    {activeStep.deliverable}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION / 06 (NEW #2) : INDUSTRIES SERVED MATRIX */}
          <section
            id="industries"
            className="w-full bg-[#121212] text-white border-b border-[#2E3034] scroll-mt-20"
          >
            <div className="px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <div className="flex items-center gap-4 text-xs font-en tracking-widest mb-4">
                    <span className="text-[#E84E0F] font-bold">/ 06</span>
                    <span className="text-white/50">INDUSTRIES SERVED</span>
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-extrabold text-white">
                    پوشش نیاز خطوط تولید در چهار صنعت اصلی
                  </h2>
                </div>
                <span className="text-xs text-white/60">
                  مشاوره تخصصی انتخاب دهانه و گرید پلیمری مناسب هر محصول
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[#2E3034]">
                {INDUSTRIES.map((industry, idx) => (
                  <div
                    key={industry.id}
                    className={`p-8 flex flex-col justify-between bg-[#121212] hover:bg-[#191A1C] transition-colors ${
                      idx < INDUSTRIES.length - 1
                        ? 'border-b lg:border-b-0 lg:border-l border-[#2E3034]'
                        : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-en text-white/50 mb-8">
                        <span className="text-[#E84E0F] font-bold">{industry.index}</span>
                        <span>{industry.enName}</span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3">{industry.name}</h3>
                      <p className="text-xs text-white/65 leading-relaxed mb-6">
                        {industry.description}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-[#2E3034] flex items-center justify-between gap-4">
                      <span className="text-[11px] font-en text-white/75 tabular-nums">
                        {industry.neckRange} · {industry.resin}
                      </span>
                      <button
                        type="button"
                        onClick={() => jumpToRfqWithProduct(industry.suggestedProductId)}
                        className="text-xs font-medium text-[#E84E0F] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                      >
                        استعلام ←
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION / 07 : REDESIGNED ORDER SHEET & HTML EXPORT */}
          <QuoteSection
            preselectedProductId={quoteProductId}
            selectionSignal={quoteSignal}
          />

          {/* SECTION / 08 (NEW #4) : TECHNICAL FAQ */}
          <section id="faq" className="w-full bg-white border-b border-[#D4D6DA] scroll-mt-20">
            <div className="px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-4 text-xs font-en tracking-widest mb-4">
                    <span className="text-[#E84E0F] font-bold">/ 08</span>
                    <span className="text-[#6E7278]">TECHNICAL FAQ</span>
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-extrabold text-[#121212] leading-snug mb-4">
                    پرسش‌های متداول فنی و سفارش عمده
                  </h2>
                  <p className="text-sm text-[#6E7278] leading-relaxed">
                    پاسخ سوالات رایج مدیران خرید و تولید درباره تیراژ، ارسال نمونه، مجوزهای بهداشتی
                    و ساخت قالب اختصاصی.
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <AccordionList items={FAQ_ITEMS} defaultOpenId="faq-1" />
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER (ASYMMETRIC WITH ORANGE SLANT BLOCK) */}
        <footer id="footer" className="w-full bg-[#F2F3F5]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Right Block: Dark Architectural Block */}
            <div className="lg:col-span-4 bg-[#121212] text-white p-10 lg:p-14 flex flex-col justify-between min-h-[300px]">
              <div className="text-xs font-en tracking-widest text-white/50">BUILT FOR SCALE</div>
              <div className="mt-10">
                <h3 className="text-3xl font-extrabold leading-snug mb-4">
                  همراه مطمئن
                  <br />
                  خط تولید شما
                </h3>
                <p className="text-xs text-white/65 leading-relaxed">{REAL_CONTACTS.address}</p>
              </div>
            </div>

            {/* Center Block: Statement & Links */}
            <div className="lg:col-span-5 p-10 lg:p-14 flex flex-col justify-between lg:border-l border-[#D4D6DA]">
              <div>
                <div className="text-xs font-en tracking-widest text-[#E84E0F] font-bold mb-6">
                  / CONTACT &amp; LINKS
                </div>
                <div className="text-4xl font-extrabold leading-tight text-[#121212] mb-6">
                  کیفیت.
                  <br />
                  دقت.
                  <br />
                  <span className="text-[#8B8F96]">پایداری.</span>
                </div>
                <p className="text-sm text-[#6E7278] leading-relaxed max-w-sm">
                  برای دریافت نمونه فیزیکی، مشاوره قالب‌سازی اختصاصی و هماهنگی تأمین عمده با واحد
                  فروش صنعتی در ارتباط باشید.
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-[#D4D6DA] grid grid-cols-2 gap-6 text-xs">
                <div className="space-y-2">
                  <div className="font-bold text-[#121212] mb-2">دسترسی سریع</div>
                  <a href="#products" className="block text-[#6E7278] hover:text-[#E84E0F]">
                    محصولات
                  </a>
                  <a href="#process" className="block text-[#6E7278] hover:text-[#E84E0F]">
                    فرایند تولید
                  </a>
                  <a href="#industries" className="block text-[#6E7278] hover:text-[#E84E0F]">
                    صنایع هدف
                  </a>
                  <a href="#quote" className="block text-[#6E7278] hover:text-[#E84E0F]">
                    استعلام و نمونه
                  </a>
                </div>
                <div className="space-y-2">
                  <div className="font-bold text-[#121212] mb-2">تماس مستقیم</div>
                  <a
                    href={`tel:${REAL_CONTACTS.salesPrimary}`}
                    dir="ltr"
                    className="block text-right font-en text-[#6E7278] hover:text-[#E84E0F] tabular-nums"
                  >
                    {REAL_CONTACTS.salesPrimary}
                  </a>
                  <a
                    href={`tel:${REAL_CONTACTS.production}`}
                    dir="ltr"
                    className="block text-right font-en text-[#6E7278] hover:text-[#E84E0F] tabular-nums"
                  >
                    {REAL_CONTACTS.production} (تولید)
                  </a>
                  <a
                    href={`tel:${REAL_CONTACTS.moldMaking}`}
                    dir="ltr"
                    className="block text-right font-en text-[#6E7278] hover:text-[#E84E0F] tabular-nums"
                  >
                    {REAL_CONTACTS.moldMaking} (قالب)
                  </a>
                  <div dir="ltr" className="text-right font-en text-[#6E7278]">
                    {REAL_CONTACTS.email}
                  </div>
                </div>
              </div>
            </div>

            {/* Left Block: Orange CTA Slant */}
            <div className="lg:col-span-3 bg-[#E84E0F] text-white p-10 lg:p-12 flex flex-col justify-between orange-slant min-h-[260px]">
              <div className="flex justify-end">
                <span className="font-en text-2xl font-light" aria-hidden="true">+</span>
              </div>
              <div className="mt-8">
                <h4 className="text-3xl font-extrabold leading-snug mb-6">
                  پروژه بعدی را
                  <br />
                  با هم بسازیم
                </h4>
                <a
                  href={`tel:${REAL_CONTACTS.salesPrimary}`}
                  className="inline-flex items-center gap-3 border border-white/60 px-5 py-3 text-xs font-bold hover:bg-white hover:text-[#E84E0F] transition-colors whitespace-nowrap"
                >
                  <span>درخواست مشاوره و نمونه</span>
                  <span className="font-en" aria-hidden="true">←</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="border-t border-[#D4D6DA] bg-[#F2F3F5]">
            <div className="px-5 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#6E7278]">
              <div className="flex items-center gap-3">
                <span className="font-bold text-[#121212]">صنایع تولیدی ایمان پلاست مشهد</span>
                <span>— تمامی حقوق محفوظ است © ۱۴۰۵</span>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href="/imanplast-figma.html"
                  download="imanplast-figma.html"
                  className="hover:text-[#E84E0F] underline underline-offset-4 transition-colors"
                >
                  دانلود فایل HTML (فیگما)
                </a>
                <span className="font-en tracking-widest uppercase">
                  PRECISION POLYMER PACKAGING
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <ProductSpecModal
        product={selectedProductModal}
        onClose={() => setSelectedProductModal(null)}
        onRequestQuote={jumpToRfqWithProduct}
      />
    </div>
  );
}
