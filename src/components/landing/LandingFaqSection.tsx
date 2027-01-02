"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import type { LandingFaqConfig } from "./types";

export function LandingFaqSection({ config }: { config: LandingFaqConfig }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!config.items || config.items.length === 0) return null;

  return (
    <section className="bg-white py-16 sm:py-22">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
            <HelpCircle className="h-4 w-4" />
            <span>{config.eyebrow}</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
            {config.heading}
          </h2>
          {config.subtitle && (
            <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-6 text-[#475569]">
              {config.subtitle}
            </p>
          )}
        </div>

        <div className="mt-10 divide-y divide-[#E2E8F0] overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xs">
          {config.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-[#F8FAFC]"
                >
                  <span className="text-sm font-bold text-[#0F172A] sm:text-base">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#2563EB]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-7 text-[#475569]">
                    {item.a}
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
