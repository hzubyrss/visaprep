"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface HomeFaqItem {
  q: string;
  a: string;
}

export function HomeFaqAccordion({ items }: { items: HomeFaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Split into two independent vertical stacks on md+ so expanding one card
  // never stretches adjacent cards into creating empty row gaps.
  const leftColumn = items
    .map((item, idx) => ({ item, idx }))
    .filter(({ idx }) => idx % 2 === 0);
  const rightColumn = items
    .map((item, idx) => ({ item, idx }))
    .filter(({ idx }) => idx % 2 === 1);

  const renderCard = (item: HomeFaqItem, idx: number) => {
    const isOpen = openIndex === idx;
    return (
      <div
        key={item.q}
        className={`rounded-2xl border transition-all duration-200 ${
          isOpen
            ? "border-[#2563EB]/60 bg-white shadow-[0_12px_28px_-12px_rgba(37,99,235,0.22)] ring-1 ring-[#BFDBFE]"
            : "border-[#DBEAFE] bg-[#F8FAFF] hover:border-[#93C5FD] hover:bg-white"
        }`}
      >
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setOpenIndex(isOpen ? null : idx)}
          className="flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-3 px-4.5 py-3.5 text-left sm:px-5"
        >
          <span className="text-[13.5px] font-bold leading-snug text-[#0F172A] sm:text-sm">
            {item.q}
          </span>
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition ${
              isOpen ? "bg-[#2563EB] text-white" : "bg-[#EFF6FF] text-[#2563EB]"
            }`}
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </span>
        </button>

        {isOpen && (
          <div className="border-t border-[#EFF6FF] px-4.5 pt-2.5 pb-4 text-xs leading-6 text-[#475569] sm:px-5 sm:text-[13.5px]">
            {item.a}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="grid items-start gap-3.5 md:grid-cols-2 md:gap-4">
      <div className="flex flex-col gap-3.5">
        {leftColumn.map(({ item, idx }) => renderCard(item, idx))}
      </div>
      <div className="flex flex-col gap-3.5">
        {rightColumn.map(({ item, idx }) => renderCard(item, idx))}
      </div>
    </div>
  );
}
