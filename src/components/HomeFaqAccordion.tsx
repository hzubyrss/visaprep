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
    <div className="grid items-start gap-4 md:grid-cols-2 md:gap-x-5 md:gap-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className={`rounded-xl border transition ${
              isOpen
                ? "border-[#93C5FD] bg-white shadow-2xs"
                : "border-[#DBEAFE] bg-[#F4F8FF]/90 hover:border-[#93C5FD]"
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex min-h-[56px] w-full items-center justify-between gap-3 px-5 py-3.5 text-left"
            >
              <span className="text-sm font-bold leading-5 text-[#0F172A]">{item.q}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#2563EB] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="border-t border-slate-100 px-5 pt-2.5 pb-4 text-xs leading-6 text-[#64748B] sm:text-sm">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
