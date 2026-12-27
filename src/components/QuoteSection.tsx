import { FormEvent, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { PRODUCT_LINES, REAL_CONTACTS } from '../data/imanplastData';

interface InquiryRecord {
  id: string;
  createdAt: string;
  topic: string;
  productTitle: string;
  companyName: string;
  contactName: string;
  phone: string;
  message?: string;
}

const TOPICS = [
  'درخواست نمونه فیزیکی',
  'استعلام تأمین عمده',
  'طراحی قالب اختصاصی',
];

const STORAGE_KEY = 'imanplast_inquiry_clean_v1';

function readInquiries(): InquiryRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as InquiryRecord[]) : [];
  } catch {
    return [];
  }
}

interface QuoteSectionProps {
  preselectedProductId: string;
  selectionSignal: number;
}

export function QuoteSection({ preselectedProductId, selectionSignal }: QuoteSectionProps) {
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [productId, setProductId] = useState<string>(preselectedProductId);
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<InquiryRecord | null>(null);
  const [history, setHistory] = useState<InquiryRecord[]>(readInquiries);

  useEffect(() => {
    if (!selectionSignal) return;
    setProductId(preselectedProductId);
    setSubmitted(null);
  }, [preselectedProductId, selectionSignal]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota issues
    }
  }, [history]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError('');

    const cleanName = contactName.trim();
    const cleanPhone = phone
      .trim()
      .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));

    if (cleanName.length < 2) {
      setError('لطفاً نام و نام خانوادگی خود را وارد کنید.');
      return;
    }
    if (!/^09\d{9}$/.test(cleanPhone) && !/^0\d{7,10}$/.test(cleanPhone)) {
      setError('لطفاً شماره تماس معتبر وارد کنید (مثلاً 09151234567).');
      return;
    }

    const selectedProduct =
      PRODUCT_LINES.find((item) => item.id === productId) ?? PRODUCT_LINES[0];

    const record: InquiryRecord = {
      id: `IP-${1050 + history.length}`,
      createdAt: new Intl.DateTimeFormat('fa-IR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(new Date()),
      topic,
      productTitle: selectedProduct.title,
      companyName: companyName.trim() || 'مجموعه صنعتی',
      contactName: cleanName,
      phone: cleanPhone,
      message: message.trim() || undefined,
    };

    setHistory((prev) => [record, ...prev.slice(0, 4)]);
    setSubmitted(record);
    setCompanyName('');
    setContactName('');
    setPhone('');
    setMessage('');
  };

  return (
    <section id="quote" className="w-full bg-[#F2F3F5] border-b border-[#D4D6DA] scroll-mt-20">
      <div className="px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Right Column: Clean B2B Consultation Overview */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <div className="flex items-center gap-4 text-xs font-en tracking-widest mb-5">
                <span className="text-[#E84E0F] font-bold">/ 07</span>
                <span className="text-[#6E7278]">TECHNICAL INQUIRY</span>
              </div>

              <h2 className="text-3xl lg:text-4xl font-extrabold text-[#121212] leading-[1.3] mb-5">
                درخواست نمونه فیزیکی و مشاوره فنی
              </h2>

              <p className="text-sm text-[#6E7278] leading-relaxed max-w-md">
                برای تست دقیق درب روی بطری یا خط پرکن کارخانه، دریافت مشخصات تکمیلی یا شروع
                پروژه قالب‌سازی اختصاصی، اطلاعات خود را ثبت کنید تا تیم مهندسی و فروش با شما
                تماس بگیرد.
              </p>
            </div>

            {/* Direct Department Contact Lines */}
            <dl className="divide-y divide-[#D4D6DA] border-y border-[#D4D6DA] text-xs">
              <div className="py-4 flex items-center justify-between gap-4">
                <dt className="text-[#6E7278]">واحد فروش</dt>
                <dd className="font-en font-semibold text-[#121212] tabular-nums" dir="ltr">
                  <a href={`tel:${REAL_CONTACTS.salesPrimary}`} className="hover:text-[#E84E0F]">
                    {REAL_CONTACTS.salesPrimary}
                  </a>
                  {' · '}
                  <a href={`tel:${REAL_CONTACTS.salesSecondary}`} className="hover:text-[#E84E0F]">
                    {REAL_CONTACTS.salesSecondary}
                  </a>
                </dd>
              </div>
              <div className="py-4 flex items-center justify-between gap-4">
                <dt className="text-[#6E7278]">واحد تولید (آقای دواچی)</dt>
                <dd className="font-en font-semibold text-[#121212] tabular-nums" dir="ltr">
                  <a href={`tel:${REAL_CONTACTS.production}`} className="hover:text-[#E84E0F]">
                    {REAL_CONTACTS.production}
                  </a>
                </dd>
              </div>
              <div className="py-4 flex items-center justify-between gap-4">
                <dt className="text-[#6E7278]">واحد ساخت و قالب (آقای برازنده)</dt>
                <dd className="font-en font-semibold text-[#121212] tabular-nums" dir="ltr">
                  <a href={`tel:${REAL_CONTACTS.moldMaking}`} className="hover:text-[#E84E0F]">
                    {REAL_CONTACTS.moldMaking}
                  </a>
                </dd>
              </div>
              <div className="py-4 flex items-center justify-between gap-4">
                <dt className="text-[#6E7278]">زمان ارسال نمونه</dt>
                <dd className="font-semibold text-[#121212]">۲۴ ساعت کاری از مشهد</dd>
              </div>
            </dl>
          </div>

          {/* Left Column: Minimal B2B Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#D4D6DA] p-6 sm:p-10">
            {submitted ? (
              <div className="py-10 space-y-5">
                <div className="w-10 h-10 bg-[#E84E0F] text-white flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-[#121212] mb-2">
                    درخواست شما ثبت شد
                  </h3>
                  <p className="text-sm text-[#6E7278] leading-relaxed">
                    درخواست <strong className="text-[#121212]">{submitted.topic}</strong> برای{' '}
                    {submitted.productTitle} با کد پیگیری{' '}
                    <strong className="font-en text-[#121212]" dir="ltr">
                      {submitted.id}
                    </strong>{' '}
                    ثبت گردید. کارشناسان ما در کوتاه‌ترین زمان با شما تماس می‌گیرند.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="bg-[#121212] hover:bg-[#E84E0F] text-white px-7 py-3 text-sm font-medium transition-colors cursor-pointer"
                >
                  ارسال درخواست جدید
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div
                    role="alert"
                    className="p-3 text-xs text-[#912018] bg-[#FEF3F2] border border-[#FECDCA]"
                  >
                    {error}
                  </div>
                )}

                {/* Topic Selector */}
                <div>
                  <span className="block text-xs font-bold text-[#121212] mb-2.5">
                    موضوع درخواست
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {TOPICS.map((item) => {
                      const active = topic === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          aria-pressed={active}
                          className={`py-2.5 px-3 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#121212] text-white border-[#121212]'
                              : 'bg-[#F2F3F5] text-[#4A4E54] border-[#D4D6DA] hover:border-[#121212]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inq-product"
                      className="block text-xs font-bold text-[#121212] mb-2"
                    >
                      گروه محصول مورد نظر
                    </label>
                    <select
                      id="inq-product"
                      value={productId}
                      onChange={(e) => setProductId(e.target.value)}
                      className="w-full px-3.5 py-3 text-sm bg-[#F2F3F5] border border-[#D4D6DA] focus:border-[#E84E0F] focus:outline-none cursor-pointer"
                    >
                      {PRODUCT_LINES.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title} ({p.neckTag})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-company"
                      className="block text-xs font-bold text-[#121212] mb-2"
                    >
                      نام شرکت یا کارخانه
                    </label>
                    <input
                      id="inq-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="نام مجموعه یا برند"
                      className="w-full px-3.5 py-3 text-sm bg-[#F2F3F5] border border-[#D4D6DA] focus:border-[#E84E0F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-bold text-[#121212] mb-2"
                    >
                      نام و نام خانوادگی
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="مسئول خرید یا مدیر فنی"
                      className="w-full px-3.5 py-3 text-sm bg-[#F2F3F5] border border-[#D4D6DA] focus:border-[#E84E0F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-bold text-[#121212] mb-2"
                    >
                      شماره تماس
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="09151234567"
                      className="w-full px-3.5 py-3 text-sm text-right bg-[#F2F3F5] border border-[#D4D6DA] focus:border-[#E84E0F] focus:outline-none tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-msg"
                    className="block text-xs font-bold text-[#121212] mb-2"
                  >
                    شرح نیاز فنی یا نوع بطری (اختیاری)
                  </label>
                  <textarea
                    id="inq-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="سایز دهانه، رنگ مد نظر یا توضیحات خط پرکن..."
                    className="w-full px-3.5 py-3 text-sm bg-[#F2F3F5] border border-[#D4D6DA] focus:border-[#E84E0F] focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-4 border-t border-[#D4D6DA] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#6E7278]">
                    پاسخ‌گویی در ساعات اداری توسط واحد مهندسی و فروش
                  </span>
                  <button
                    type="submit"
                    className="bg-[#121212] hover:bg-[#E84E0F] text-white px-8 py-3.5 text-sm font-medium transition-colors inline-flex items-center gap-3 cursor-pointer whitespace-nowrap"
                  >
                    <span>ارسال درخواست</span>
                    <span className="font-en" aria-hidden="true">←</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
