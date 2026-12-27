import { useState } from 'react';
import { AccordionEntry } from '../data/imanplastData';

interface AccordionListProps {
  items: AccordionEntry[];
  defaultOpenId?: string;
}

export function AccordionList({ items, defaultOpenId }: AccordionListProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#D4D6DA] border-y border-[#D4D6DA]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="acc-item" data-open={isOpen ? 'true' : 'false'}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-4 text-right font-bold text-base text-[#121212] hover:text-[#E84E0F] transition-colors cursor-pointer"
            >
              <span>{item.question}</span>
              <span
                className="acc-icon text-[#E84E0F] font-en text-2xl font-light leading-none shrink-0"
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <div className="acc-content">
              <div className="acc-inner">
                <p className="pb-5 text-sm text-[#6E7278] leading-relaxed">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
