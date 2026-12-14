import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../data/content';

interface FaqSectionProps {
  items: FaqItem[];
}

export function FaqSection({ items }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? '');

  return (
    <section id="faq" className="bg-dark-surface-container-lowest py-12 md:py-16 px-4 md:px-8">
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col gap-2 text-center items-center">
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
            Clarifications
          </span>
          <h2 className="font-display text-[28px] md:text-[42px] leading-tight font-semibold text-dark-on-surface text-balance">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-md bg-dark-surface-container border border-dark-outline-variant transition-colors duration-150"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="w-full flex items-center justify-between gap-4 p-4 md:p-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-secondary rounded-md"
                >
                  <span className="font-title text-base md:text-lg font-semibold text-dark-on-surface">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-dark-secondary shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen ? (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-4 md:px-6 pb-4 md:pb-6 pt-3 border-t border-dark-outline-variant"
                  >
                    <p className="font-body text-sm leading-relaxed text-dark-on-surface-variant">
                      {item.answer}
                    </p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
