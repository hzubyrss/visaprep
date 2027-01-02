"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { LandingTrackedCta } from "./LandingTrackedCta";
import type { LandingHowItWorksConfig } from "./types";

export function LandingHowItWorks({
  pagePath,
  config,
}: {
  pagePath: string;
  config: LandingHowItWorksConfig;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = config.steps[activeIdx] || config.steps[0];

  if (!current) return null;

  return (
    <section className="bg-white py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
              {config.eyebrow}
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl lg:text-[2.15rem]">
              {config.title}
            </h2>
            <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-[15.5px]">
              {config.subtitle}
            </p>
          </div>
          {config.cta && (
            <LandingTrackedCta
              href={config.cta.href}
              pagePath={pagePath}
              location={config.cta.location || "how_it_works"}
              label={config.cta.label}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1D4ED8]"
            >
              <span>{config.cta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </LandingTrackedCta>
          )}
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Interactive Step Selector Column */}
          <div className="space-y-3 lg:col-span-5" role="tablist" aria-label="How VisaPrepAI works steps">
            {config.steps.map((step, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={step.stepNumber}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full cursor-pointer rounded-2xl border p-5 text-left transition ${
                    isActive
                      ? "border-[#2563EB] bg-[#EFF6FF]/75 shadow-[0_12px_30px_-18px_rgba(37,99,235,0.45)]"
                      : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition ${
                        isActive
                          ? "bg-[#2563EB] text-white"
                          : "bg-[#F1F5F9] text-[#475569]"
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-base font-bold text-[#0F172A]">{step.title}</span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#64748B] ring-1 ring-slate-200/80">
                          <Clock className="h-3 w-3 text-[#0D9488]" />
                          {step.durationNote}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-5 text-[#475569] sm:text-[13.5px]">
                        {step.description}
                      </p>
                      {isActive && step.bullets.length > 0 && (
                        <ul className="mt-3 space-y-1.5 border-t border-[#DBEAFE] pt-3">
                          {step.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2 text-xs font-semibold text-[#1E3A8A]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Application Screenshot Showcase Column */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[28px] border border-[#DBEAFE] bg-gradient-to-br from-[#F8FAFC] to-[#EFF6FF]/60 p-3 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.16)] sm:p-4">
              {/* Browser Frame Bar */}
              <div className="mb-3 flex items-center justify-between px-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#1D4ED8] ring-1 ring-slate-200/80">
                  Step {current.stepNumber} &bull; {current.shortTitle}
                </span>
              </div>

              <div className="overflow-hidden rounded-[20px] border border-[#E2E8F0] bg-white">
                <img
                  src={current.screenshotSrc}
                  alt={current.screenshotAlt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 text-xs text-[#475569]">
                <span className="font-semibold text-[#0F172A]">{current.title}</span>
                <span>Actual VisaPrepAI web interface</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
