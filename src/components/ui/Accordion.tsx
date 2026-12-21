import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface AccordionItemData {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItemData[];
  defaultOpenId?: string;
}

export function Accordion({ items, defaultOpenId }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#E3EBEF] border-t border-b border-[#E3EBEF]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="bg-transparent">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-4 text-left text-[16px] font-medium text-[#053C60] hover:text-[#039AA2] transition-colors cursor-pointer"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-[#647582] transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#039AA2]' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-8 text-[15px] leading-relaxed text-[#647582]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
