"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { CountryFlag, type SupportedFlagSlug } from "@/components/CountryFlag";
import { type SupportedCurrency, useCurrency } from "@/lib/currency-context";

export const CURRENCY_META: {
  code: SupportedCurrency;
  symbol: string;
  label: string;
  flag: SupportedFlagSlug;
}[] = [
  { code: "USD", symbol: "$", label: "USD ($)", flag: "us" },
  { code: "PKR", symbol: "₨", label: "PKR (₨ est.)", flag: "pk" },
  { code: "INR", symbol: "₹", label: "INR (₹ est.)", flag: "in" },
];

interface CurrencyDropdownProps {
  variant?: "header" | "footer";
}

export function CurrencyDropdown({ variant = "header" }: CurrencyDropdownProps) {
  const { currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const active = CURRENCY_META.find((c) => c.code === currency) ?? CURRENCY_META[0];
  const isFooter = variant === "footer";

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={isFooter ? "Footer currency selector" : "Display currency"}
        className={
          isFooter
            ? "inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
            : "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#DBEAFE] bg-white px-3.5 text-xs font-bold text-[#0F172A] shadow-2xs transition hover:border-[#93C5FD] hover:bg-[#F8FBFF]"
        }
      >
        <CountryFlag country={active.flag} circular className="h-4.5 w-4.5" />
        <span>{active.code}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          } ${isFooter ? "text-slate-300" : "text-slate-500"}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Choose display currency"
          className={`absolute right-0 z-50 w-48 rounded-2xl border border-[#DBEAFE] bg-white p-1.5 shadow-[0_18px_40px_-10px_rgba(15,23,42,0.2)] ring-1 ring-slate-900/5 ${
            isFooter ? "bottom-full mb-2" : "top-full mt-2"
          }`}
        >
          <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
            Display Currency
          </div>
          {CURRENCY_META.map((opt) => {
            const isSelected = opt.code === currency;
            return (
              <button
                key={opt.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  setCurrency(opt.code);
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition ${
                  isSelected
                    ? "bg-[#EFF6FF] font-bold text-[#1D4ED8]"
                    : "font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <CountryFlag country={opt.flag} circular className="h-5 w-5" />
                  <span>{opt.label}</span>
                </span>
                {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
