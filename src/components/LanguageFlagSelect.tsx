"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { getFlagIsoForLanguage, IsoCountryFlag } from "@/components/CountryFlag";

export interface LanguageFlagOption {
  code: string;
  label: string;
  nativeLabel?: string;
}

interface LanguageFlagSelectProps {
  value: string;
  options: LanguageFlagOption[];
  onChange: (code: string) => void;
  compact?: boolean;
  ariaLabel?: string;
}

export function LanguageFlagSelect({
  value,
  options,
  onChange,
  compact = false,
  ariaLabel = "Select interview language",
}: LanguageFlagSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const selected =
    options.find((o) => o.code === value) ||
    options[0] || { code: value || "en", label: "English" };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={
          compact
            ? "inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF]/80 px-2.5 py-1 text-xs font-bold text-[#1D4ED8] transition hover:border-[#2563EB] hover:bg-[#EFF6FF]"
            : "mt-1.5 flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-left text-sm font-semibold text-[#0F172A] transition hover:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
        }
      >
        <span className="flex min-w-0 items-center gap-2">
          <IsoCountryFlag
            code={getFlagIsoForLanguage(selected.code)}
            circular
            className={compact ? "h-4 w-4" : "h-5 w-5"}
          />
          <span className="truncate">
            {selected.label}
            {!compact && selected.nativeLabel && selected.nativeLabel !== selected.label
              ? ` (${selected.nativeLabel})`
              : ""}
          </span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform ${
            compact ? "text-[#2563EB]" : "text-slate-400"
          } ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute z-40 mt-1.5 max-h-68 overflow-y-auto rounded-2xl border border-[#DCE8F8] bg-white p-1.5 shadow-xl ${
            compact ? "right-0 w-52 sm:left-0 sm:right-auto" : "left-0 right-0 w-full min-w-[210px]"
          }`}
        >
          {options.map((opt) => {
            const active = opt.code === selected.code;
            return (
              <li key={opt.code} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.code);
                    setOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition ${
                    active
                      ? "bg-[#EFF6FF] font-bold text-[#1D4ED8]"
                      : "text-[#0F172A] hover:bg-slate-50"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <IsoCountryFlag
                      code={getFlagIsoForLanguage(opt.code)}
                      circular
                      className="h-4.5 w-4.5"
                    />
                    <span className="truncate">
                      {opt.label}
                      {opt.nativeLabel && opt.nativeLabel !== opt.label
                        ? ` (${opt.nativeLabel})`
                        : ""}
                    </span>
                  </span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
