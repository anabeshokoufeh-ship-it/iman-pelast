import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ProductLineItem } from '../data/imanplastData';
import { SafeImage } from './SafeImage';

interface ProductSpecModalProps {
  product: ProductLineItem | null;
  onClose: () => void;
  onRequestQuote: (productId: string) => void;
}

export function ProductSpecModal({
  product,
  onClose,
  onRequestQuote,
}: ProductSpecModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121212]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F2F3F5] border border-[#D4D6DA] grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 left-4 z-10 inline-flex items-center justify-center w-10 h-10 bg-white border border-[#D4D6DA] text-[#121212] hover:border-[#121212] transition-colors cursor-pointer"
          aria-label="بستن مشخصات فنی"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="md:col-span-5 bg-[#E8EAEE] border-b md:border-b-0 md:border-l border-[#D4D6DA]">
          <SafeImage
            src={product.image}
            alt={product.imageAlt}
            fallbackTitle={product.title}
            className="w-full h-72 md:h-full object-cover"
          />
        </div>

        <div className="md:col-span-7 p-6 sm:p-10 flex flex-col">
          <div className="flex items-center gap-3 text-xs font-en tracking-widest text-[#6E7278] mb-3">
            <span className="text-[#E84E0F] font-bold">/ {product.index}</span>
            <span>{product.neckTag}</span>
            <span>·</span>
            <span>{product.materialTag}</span>
          </div>

          <h2 id="spec-modal-title" className="text-2xl sm:text-3xl font-extrabold text-[#121212]">
            {product.title}
          </h2>

          <p className="mt-3 text-sm text-[#6E7278] leading-relaxed">{product.description}</p>

          <dl className="mt-6 border-y border-[#D4D6DA] divide-y divide-[#D4D6DA] text-xs">
            {product.specs.map((spec) => (
              <div key={spec.label} className="py-3 flex items-start justify-between gap-4">
                <dt className="text-[#6E7278] shrink-0">{spec.label}</dt>
                <dd className="text-[#121212] font-semibold text-left tabular-nums">{spec.value}</dd>
              </div>
            ))}
            <div className="py-3 flex items-start justify-between gap-4">
              <dt className="text-[#6E7278] shrink-0">کاربردها</dt>
              <dd className="text-[#121212] font-medium text-left">{product.applications}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                onRequestQuote(product.id);
                onClose();
              }}
              className="flex-1 sm:flex-none bg-[#121212] hover:bg-[#E84E0F] text-white px-7 py-3.5 text-sm font-medium transition-colors inline-flex items-center justify-center gap-3 cursor-pointer"
            >
              <span>ارسال درخواست استعلام</span>
              <span className="font-en">←</span>
            </button>

            <span className="text-xs text-[#6E7278] tabular-nums">
              {product.neckTag} · {product.materialTag}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
