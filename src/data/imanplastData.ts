export const IMAGES = {
  heroWide: '/src/assets/images/hero_wide_3d_1798291298098.jpg',
  moldMacroDark: '/src/assets/images/mold_macro_dark_1798291343314.jpg',
  spiceFlipTop: '/src/assets/images/spice_fliptop_cap_1798291298241.jpg',
  pharmaTamper: '/src/assets/images/pharma_tamper_cap_1798291297713.jpg',
  petPreforms: '/src/assets/images/pet_preforms_cap_1798291298160.jpg',
  cadWireframe: '/src/assets/images/cad_wireframe_cap_1798291299318.jpg',
};

export interface ProductLineItem {
  id: string;
  index: string;
  title: string;
  description: string;
  neckTag: string;
  materialTag: string;
  image: string;
  imageAlt: string;
  unitsPerCarton: number;
  specs: { label: string; value: string }[];
  applications: string;
}

export const PRODUCT_LINES: ProductLineItem[] = [
  {
    id: 'spice-food',
    index: '01',
    title: 'درب ادویه و غذایی',
    description:
      'مدل‌های فلیپ‌تاپ، نمکپاش، سه‌زمانه و پروانه‌ای با آب‌بندی کامل برای حفظ عطر و طعم ادویه.',
    neckTag: 'Ø 38-63mm',
    materialTag: 'PP',
    image: IMAGES.spiceFlipTop,
    imageAlt: 'درب‌های پلاستیکی فلیپ‌تاپ ادویه در رنگ‌های سفید، مشکی و نارنجی صنعتی',
    unitsPerCarton: 1000,
    applications: 'ظروف ادویه، چاشنی، نمک و فلفل، گیاهان خشک و پودرهای خوراکی',
    specs: [
      { label: 'قطر دهانه', value: '38mm تا 63mm (استاندارد جار و بطری ادویه)' },
      { label: 'جنس پلیمر', value: 'پلی‌پروپیلن (PP) گرید غذایی Food-Grade' },
      { label: 'تلرانس رزوه', value: '±0.05 میلی‌متر' },
      { label: 'تعداد در کارتن', value: '۱,۰۰۰ عدد' },
      { label: 'انواع مدل', value: 'فلیپ‌تاپ، سه‌زمانه چرخشی، پروانه‌ای و پیچی' },
    ],
  },
  {
    id: 'pharma-hygiene',
    index: '02',
    title: 'درب دارویی و بهداشتی',
    description:
      'درب‌های پلمپ‌دار (Tamper-Evident) و ایمنی کودک (CRC) منطبق با استاندارد داروسازی.',
    neckTag: 'Ø 28mm',
    materialTag: 'HDPE',
    image: IMAGES.pharmaTamper,
    imageAlt: 'درب‌های پلمپ‌دار و ایمنی کودک دارویی HDPE در رنگ‌های سفید، طوسی و مشکی',
    unitsPerCarton: 1200,
    applications: 'بطری‌های دارو، مکمل غذایی، ویتامین، شربت و محلول‌های بهداشتی',
    specs: [
      { label: 'قطر دهانه', value: '28mm استاندارد دارویی (DIN / PCO)' },
      { label: 'جنس پلیمر', value: 'پلی‌اتیلن سنگین (HDPE) بهداشتی و نو' },
      { label: 'امنیت بازشدن', value: 'حلقه پلمپ شکننده + گزینه ایمنی کودک CRC' },
      { label: 'تعداد در کارتن', value: '۱,۲۰۰ عدد' },
      { label: 'مجوزها', value: 'تأییدیه وزارت بهداشت و کنترل کیفیت بچ‌به‌بچ' },
    ],
  },
  {
    id: 'pet-preforms',
    index: '03',
    title: 'پریفرم شفاف PET',
    description:
      'تولید در گرماژهای متنوع برای بطری‌های نوشیدنی، شوینده، روغن و محصولات آرایشی.',
    neckTag: '18g - 45g',
    materialTag: 'PET',
    image: IMAGES.petPreforms,
    imageAlt: 'پریفرم‌های شفاف پلاستیکی PET در وزن‌های ۱۸ تا ۴۵ گرم با رزوه دقیق دهانه',
    unitsPerCarton: 400,
    applications: 'بطری آب آشامیدنی، شربت، روغن خوراکی، ظروف ادویه شفاف و شوینده',
    specs: [
      { label: 'محدوده وزن', value: '18 گرم تا 45 گرم (دهانه 28mm / 38mm)' },
      { label: 'جنس پلیمر', value: 'PET کریستالی نو با شفافیت نوری بالا' },
      { label: 'میزان استالدهید', value: 'کنترل‌شده در حد استاندارد آب آشامیدنی' },
      { label: 'تعداد در کارتن', value: '۴۰۰ عدد (بسته به گرماژ)' },
      { label: 'سازگاری باد', value: 'مناسب دستگاه‌های بادکن تمام‌اتوماتیک و نیمه‌اتوماتیک' },
    ],
  },
];

export interface AccordionEntry {
  id: string;
  question: string;
  answer: string;
}

export const ADVANTAGE_ITEMS: AccordionEntry[] = [
  {
    id: 'adv-1',
    question: 'تضمین آب‌بندی و عدم نشتی در خطوط پرکن سریع',
    answer:
      'تمامی درب‌ها قبل از تحویل با تست فشار و وکیوم بررسی می‌شوند تا در خطوط پرکن اتوماتیک با سرعت بالا بدون گیرکردن یا نشتی عمل کنند.',
  },
  {
    id: 'adv-2',
    question: 'طراحی و ساخت قالب اختصاصی برای برند شما',
    answer:
      'اگر محصول خاصی دارید، تیم مهندسی ما از مرحله مدل‌سازی سه‌بعدی تا ساخت قالب فولادی و تولید انبوه همراه شماست.',
  },
  {
    id: 'adv-3',
    question: 'رنگ‌بندی سفارشی منطبق با هویت بصری برند',
    answer:
      'امکان تولید درب در هر کد رنگ پنتون (Pantone) با استفاده از مستربچ‌های بهداشتی و مقاوم در برابر تغییر رنگ.',
  },
  {
    id: 'adv-4',
    question: 'تعهد به زمان تحویل در تیراژهای بالا',
    answer:
      'انبارش دپوی مطمئن برای مشتریان قراردادی جهت جلوگیری از توقف خطوط تولید مواد غذایی و دارویی.',
  },
];

export interface ProcessStep {
  step: string;
  enLabel: string;
  title: string;
  summary: string;
  tolerance: string;
  duration: string;
  standard: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    enLabel: 'CAD & REVERSE ENG.',
    title: 'طراحی سه‌بعدی و مهندسی معکوس',
    summary:
      'بررسی دقیق نمونه یا بطری مشتری، طراحی پروفیل رزوه و لبه آب‌بندی با نرم‌افزارهای مهندسی پیش از ورود به مرحله ماشین‌کاری.',
    tolerance: '±0.02 mm طراحی',
    duration: '۳ تا ۵ روز کاری',
    standard: 'استاندارد دهانه PCO / DIN',
    deliverable: 'فایل سه‌بعدی تاییدشده و نقشه انفجاری',
  },
  {
    step: '02',
    enLabel: 'CNC MOLD TOOLING',
    title: 'ساخت قالب فولادی چندحفره‌ای',
    summary:
      'تراشکاری دقیق حفره‌های قالب از فولاد سخت‌کاری‌شده ضدسایش با سیستم هات‌رانر متوازن برای توزیع یکنواخت مذاب.',
    tolerance: '±0.05 mm ماشین‌کاری',
    duration: 'بسته به تعداد کویتی',
    standard: 'فولاد استاندارد ابزارسازی',
    deliverable: 'تست اولیه (T0) و نمونه فیزیکی تایید رنگ',
  },
  {
    step: '03',
    enLabel: 'INJECTION MOLDING',
    title: 'تزریق تمام‌اتوماتیک در محیط بهداشتی',
    summary:
      'تولید پیوسته با دستگاه‌های تزریق دقیق، مواد اولیه نو Food-Grade و کنترل دمای لحظه‌ای برای یکدستی وزن و رنگ.',
    tolerance: 'پایداری وزن ±0.1g',
    duration: 'ظرفیت ۸۵ تن در روز',
    standard: 'ISO 9001 / HACCP',
    deliverable: 'بچ تولید یکنواخت آماده مونتاژ یا بسته‌بندی',
  },
  {
    step: '04',
    enLabel: 'QC & DISPATCH',
    title: 'تست نشتی، وکیوم و ارسال کارتن‌ای',
    summary:
      'نمونه‌برداری آماری از هر بچ تولیدی برای تست گشتاور باز و بسته شدن، وکیوم و لولا پیش از بسته‌بندی در کارتن‌های مقاوم.',
    tolerance: '99.9% قبولی کنترل کیفیت',
    duration: 'ارسال نمونه در ۲۴ ساعت',
    standard: 'ثبت شماره سری ساخت',
    deliverable: 'ارسال با باربری به سراسر کشور از مشهد',
  },
];

export interface IndustryItem {
  id: string;
  index: string;
  name: string;
  enName: string;
  description: string;
  neckRange: string;
  resin: string;
  suggestedProductId: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'ind-spice',
    index: '01',
    name: 'صنایع ادویه و چاشنی',
    enName: 'SPICE & CONDIMENTS',
    description:
      'درب‌های فلیپ‌تاپ، سه‌زمانه و پروانه‌ای با قابلیت قفل کامل برای حفظ عطر زعفران، فلفل، زردچوبه و سبزیجات خشک.',
    neckRange: 'Ø 38-63mm',
    resin: 'PP',
    suggestedProductId: 'spice-food',
  },
  {
    id: 'ind-pharma',
    index: '02',
    name: 'داروسازی و مکمل‌ها',
    enName: 'PHARMA & SUPPLEMENTS',
    description:
      'درپوش‌های پلمپ‌دار، ضدکودک (CRC) و ظروف مات مقاوم در برابر نور برای قرص، کپسول، پودر پروتئین و شربت.',
    neckRange: 'Ø 28mm',
    resin: 'HDPE',
    suggestedProductId: 'pharma-hygiene',
  },
  {
    id: 'ind-beverage',
    index: '03',
    name: 'نوشیدنی و آشامیدنی',
    enName: 'BEVERAGES & LIQUIDS',
    description:
      'پریفرم‌های کریستالی PET در گرماژهای استاندارد به همراه درب‌های پیچی آب‌بند برای خطوط پرکن سریع نوشیدنی.',
    neckRange: '18g-45g',
    resin: 'PET',
    suggestedProductId: 'pet-preforms',
  },
  {
    id: 'ind-cosmetic',
    index: '04',
    name: 'شوینده و آرایشی‌بهداشتی',
    enName: 'HOME & PERSONAL CARE',
    description:
      'درب‌های فلیپ‌تاپ و دهانه‌های مقاوم شیمیایی با امکان رنگ‌بندی دقیق منطبق با هویت بصری برند شما.',
    neckRange: 'Ø 28-43mm',
    resin: 'PP / HDPE',
    suggestedProductId: 'spice-food',
  },
];

export interface ColorSwatchOption {
  id: string;
  name: string;
  code: string;
  hex: string;
  isLight?: boolean;
}

export const COLOR_SWATCHES: ColorSwatchOption[] = [
  { id: 'white', name: 'سفید شیری', code: 'RAL 9003', hex: '#F3F4F6', isLight: true },
  { id: 'black', name: 'مشکی مات', code: 'RAL 9005', hex: '#18181B' },
  { id: 'orange', name: 'نارنجی صنعتی', code: 'PMS 1665 C', hex: '#E84E0F' },
  { id: 'cobalt', name: 'آبی کاربنی', code: 'PMS 2945 C', hex: '#0B4F8A' },
  { id: 'red', name: 'قرمز غذایی', code: 'PMS 186 C', hex: '#B91C1C' },
  { id: 'green', name: 'سبز بهداشتی', code: 'PMS 356 C', hex: '#15803D' },
  { id: 'clear', name: 'شفاف / نچرال', code: 'NATURAL', hex: '#DCE3EA', isLight: true },
];

export const FAQ_ITEMS: AccordionEntry[] = [
  {
    id: 'faq-1',
    question: 'حداقل تیراژ سفارش عمده برای درب و پریفرم چقدر است؟',
    answer:
      'برای مدل‌های تولید مداوم و رنگ‌های استاندارد (سفید، مشکی، شفاف و آبی)، حداقل سفارش از ۱ کارتن شروع می‌شود. برای تولید در رنگ اختصاصی برند (مستربچ سفارشی)، حداقل تیراژ بسته به مدل توسط واحد فروش اعلام خواهد شد.',
  },
  {
    id: 'faq-2',
    question: 'آیا قبل از ثبت سفارش عمده، امکان دریافت نمونه فیزیکی وجود دارد؟',
    answer:
      'بله؛ برای کارخانه‌ها و تولیدکنندگان، نمونه فیزیکی درب یا پریفرم جهت تست روی خط پرکن و بطری اختصاصی ظرف ۲۴ ساعت کاری آماده و ارسال می‌شود.',
  },
  {
    id: 'faq-3',
    question: 'زمان تحویل سفارش‌ها و نحوه ارسال به شهرهای دیگر چگونه است؟',
    answer:
      'موجودی‌های آماده از انبار شهرک صنعتی کلات مشهد بلافاصله از طریق باربری‌های معتبر به سراسر کشور ارسال می‌شوند. سفارش‌های تیراژ بالا و قراردادی طبق زمان‌بندی تولید و دپوی انبار تحویل داده می‌شوند.',
  },
  {
    id: 'faq-4',
    question: 'آیا محصولات دارای مجوز بهداشتی برای تماس مستقیم با مواد غذایی و دارویی هستند؟',
    answer:
      'تمامی خطوط تولید ایمان پلاست از سال ۱۳۷۸ دارای مجوزهای رسمی وزارت صمت و وزارت بهداشت هستند و صرفاً از گرانول نو (Food-Grade / Pharma-Grade) بدون مواد بازیافتی استفاده می‌شود.',
  },
  {
    id: 'faq-5',
    question: 'آیا امکان ساخت قالب اختصاصی با لوگوی برند روی درب وجود دارد؟',
    answer:
      'بله؛ واحد ساخت و قالب‌سازی مجموعه آماده طراحی سه‌بعدی، حکاکی لوگو و ساخت قالب فولادی اختصاصی برای محصولات جدید برندها است. برای مشاوره مستقیم می‌توانید با واحد ساخت (۰۹۱۵۹۲۲۲۳۴۶) تماس بگیرید.',
  },
];

export const REAL_CONTACTS = {
  salesPrimary: '09215118590',
  salesSecondary: '09009208590',
  production: '09153018590',
  moldMaking: '09159222346',
  email: 'sales@imanplast.com',
  address: 'خراسان رضوی، مشهد، شهرک صنعتی کلات — ارسال به سراسر کشور',
};

export interface RfqSubmission {
  id: string;
  createdAt: string;
  productTitle: string;
  neckTag: string;
  colorName: string;
  colorCode: string;
  cartons: number;
  totalUnits: number;
  companyName: string;
  contactName: string;
  phone: string;
  note?: string;
}

export function formatPersianDigits(value: string | number): string {
  const digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(value).replace(/\d/g, (d) => digits[Number(d)]);
}

export function formatNumber(amount: number): string {
  return formatPersianDigits(new Intl.NumberFormat('en-US').format(Math.round(amount)));
}
