"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface HomeFaqItem {
  q: string;
  a: string;
}

export function HomeFaqAccordion({ items }: { items: HomeFaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-x-6 md:gap-y-5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className={`rounded-2xl border bg-white transition ${
              isOpen ? "border-[#BFDBFE] shadow-xs" : "border-[#E2E8F0]"
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
            >
              <span className="text-sm font-bold leading-6 text-[#0F172A] sm:text-base">
                {item.q}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#2563EB] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="border-t border-slate-100 px-5 pt-3 pb-5 text-sm leading-7 text-[#64748B] sm:px-6">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
