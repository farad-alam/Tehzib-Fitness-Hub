"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { homeCopy, type FaqItem } from "@/data/home-copy";

interface FaqSectionProps {
  locale: Locale;
  items?: FaqItem[];
  compact?: boolean;
}

export function FaqSection({ locale, items, compact = false }: FaqSectionProps) {
  const { faq } = homeCopy[locale];
  const list = items || faq.items;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className={`mx-auto max-w-[1200px] px-5 sm:px-8 ${
        compact ? "py-12" : "py-16 md:py-20"
      }`}
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9792B]">
            {faq.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-[30px] font-bold leading-tight text-[#1F4D3A] sm:text-[36px]">
            {faq.heading}
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-[#5B625D]">
            {faq.subheading}
          </p>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {list.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-[18px] border bg-white transition-colors ${
                  isOpen ? "border-[#1F4D3A]/40 shadow-2xs" : "border-[#E4E2DA]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className="text-[17px] font-bold text-[#1B1F1C]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#1F4D3A] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#E4E2DA]/70 px-6 pb-5 pt-3.5 text-[16px] leading-[1.75] text-[#3E4541]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
