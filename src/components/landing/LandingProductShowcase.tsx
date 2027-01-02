"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Maximize2, X } from "lucide-react";
import { LandingTrackedCta } from "./LandingTrackedCta";
import type { LandingProductShowcaseConfig } from "./types";

export function LandingProductShowcase({
  pagePath,
  config,
}: {
  pagePath: string;
  config: LandingProductShowcaseConfig;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeScreen = config.screens[activeIdx] || config.screens[0];
  if (!activeScreen) return null;

  return (
    <section className="relative overflow-hidden bg-[#071D45] py-18 text-white sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-center bg-no-repeat opacity-[0.14]"
        style={{
          backgroundImage: "url('/marketing/decor/footer_world_dots.svg')",
          backgroundSize: "cover",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#2563EB]/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Narrative & Screen Selector */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-300">
              <span>{config.eyebrow}</span>
            </div>

            <h2 className="mt-3.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-[2.2rem] lg:leading-[1.16]">
              {config.title}
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-[15.5px]">
              {config.subtitle}
            </p>

            {/* Screen Switcher Pills */}
            <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Product experience views">
              {config.screens.map((screen, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIdx(idx)}
                    className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-bold transition ${
                      selected
                        ? "border-sky-300 bg-white text-[#071D45]"
                        : "border-white/20 bg-white/5 text-slate-200 hover:bg-white/15"
                    }`}
                  >
                    {screen.label}
                  </button>
                );
              })}
            </div>

            <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
              {config.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#2DD4BF]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <LandingTrackedCta
                href={config.primaryCta.href}
                pagePath={pagePath}
                location={config.primaryCta.location || "product_showcase_primary"}
                label={config.primaryCta.label}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#3B82F6]"
              >
                <span>{config.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </LandingTrackedCta>
              {config.secondaryCta && (
                <LandingTrackedCta
                  href={config.secondaryCta.href}
                  pagePath={pagePath}
                  location={config.secondaryCta.location || "product_showcase_secondary"}
                  label={config.secondaryCta.label}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <span>{config.secondaryCta.label}</span>
                </LandingTrackedCta>
              )}
            </div>
          </div>

          {/* Large Screenshot Stage */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[28px] border border-white/15 bg-white/10 p-2.5 shadow-2xl backdrop-blur sm:p-3.5">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="group relative block w-full cursor-pointer overflow-hidden rounded-[20px] bg-white text-left focus:outline-none focus:ring-2 focus:ring-sky-300"
              >
                <img
                  src={activeScreen.src}
                  alt={activeScreen.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#0F172A]/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                  <Maximize2 className="h-3.5 w-3.5 text-sky-300" />
                  Expand preview
                </span>
              </button>
              <div className="px-2 pt-3 pb-1">
                <div className="text-sm font-bold text-white">{activeScreen.title}</div>
                <p className="mt-0.5 text-xs leading-5 text-slate-300">{activeScreen.caption}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeScreen.title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-700 bg-white text-[#0F172A] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">{activeScreen.title}</h3>
                <p className="text-xs text-[#64748B]">{activeScreen.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close preview"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-[#F8FAFC] p-4">
              <img
                src={activeScreen.src}
                alt={activeScreen.alt}
                className="mx-auto max-h-[75vh] w-auto rounded-xl border border-slate-200 object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
