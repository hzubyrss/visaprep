"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

interface PreviewItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
}

const PREVIEW_ITEMS: PreviewItem[] = [
  {
    id: "setup",
    src: "/media/screenshots/visaprep-setup-hi.webp",
    alt: "VisaPrep guided country and visa setup wizard",
    title: "1. Guided Setup Wizard",
    caption: "Select home country, destination embassy, visa track, and language quickly.",
  },
  {
    id: "room",
    src: "/media/screenshots/visaprep-interview-room.webp",
    alt: "VisaPrep live AI voice interview room",
    title: "2. Live Voice Interview Room",
    caption: "Speak directly with realistic AI visa interviewers and monitor your mic clearly.",
  },
  {
    id: "report",
    src: "/media/screenshots/visaprep-report.webp",
    alt: "VisaPrep structured readiness feedback report",
    title: "3. Detailed Readiness Report",
    caption: "Review structured scores, risk flags, and one-click weak-question drills.",
  },
];

export function PlatformPreviewGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % PREVIEW_ITEMS.length,
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + PREVIEW_ITEMS.length) % PREVIEW_ITEMS.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? PREVIEW_ITEMS[activeIndex] : null;

  return (
    <>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {PREVIEW_ITEMS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white text-left shadow-2xs transition hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          >
            <div className="relative w-full overflow-hidden border-b border-slate-100 bg-white">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#0F172A] shadow-sm backdrop-blur transition group-hover:border-[#2563EB] group-hover:text-[#2563EB]">
                <Maximize2 className="h-3 w-3" />
                Click to expand
              </span>
            </div>
            <div className="p-5">
              <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                {item.title}
              </div>
              <p className="mt-1 text-xs leading-5 text-[#64748B]">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] px-5 py-3.5 sm:px-6">
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">{activeItem.title}</h3>
                <p className="text-xs text-[#64748B]">{activeItem.caption}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-[#64748B]">
                  {activeIndex + 1} / {PREVIEW_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close enlarged screenshot"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] text-[#475569] transition hover:bg-slate-100 hover:text-[#0F172A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 overflow-auto bg-[#F8FAFC] p-3 sm:p-5">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="mx-auto max-h-[74vh] w-auto rounded-xl border border-[#E2E8F0] bg-white object-contain shadow-sm"
              />
            </div>

            <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-white px-5 py-3 sm:px-6">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + PREVIEW_ITEMS.length) % PREVIEW_ITEMS.length,
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-4 py-1.5 text-xs font-semibold text-[#0F172A] transition hover:bg-slate-50"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % PREVIEW_ITEMS.length)
                }
                className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
