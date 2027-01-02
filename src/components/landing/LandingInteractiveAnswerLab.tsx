"use client";

import { useState } from "react";
import { AlertTriangle, ArrowRight, CheckCircle2, Clock, MessageSquareQuote, Sparkles } from "lucide-react";
import { LandingTrackedCta } from "./LandingTrackedCta";
import type { LandingInteractiveAnswerLabConfig } from "./types";

export function LandingInteractiveAnswerLab({
  pagePath,
  config,
}: {
  pagePath: string;
  config: LandingInteractiveAnswerLabConfig;
}) {
  const [selectedId, setSelectedId] = useState(config.scenarios[0]?.id || "");
  const active =
    config.scenarios.find((s) => s.id === selectedId) || config.scenarios[0];

  if (!active) return null;

  return (
    <section className="border-y border-[#E2E8F0] bg-gradient-to-b from-[#F4F8FF] via-[#F8FAFC] to-white py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            <MessageSquareQuote className="h-4 w-4" />
            <span>{config.eyebrow}</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl lg:text-[2.15rem]">
            {config.title}
          </h2>
          <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-[15.5px]">
            {config.subtitle}
          </p>
        </div>

        {/* Clickable Prompt Pills */}
        <div
          className="mt-8 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Sample consular questions"
        >
          {config.scenarios.map((scenario, idx) => {
            const isSelected = scenario.id === active.id;
            return (
              <button
                key={scenario.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(scenario.id)}
                className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  isSelected
                    ? "border-[#2563EB] bg-[#2563EB] text-white shadow-[0_10px_24px_-10px_rgba(37,99,235,0.6)]"
                    : "border-[#CBD5E1] bg-white text-[#334155] hover:border-[#2563EB]/50 hover:text-[#0F172A]"
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-extrabold ${
                    isSelected ? "bg-white/20 text-white" : "bg-[#EFF6FF] text-[#2563EB]"
                  }`}
                >
                  {idx + 1}
                </span>
                <span>{scenario.category}</span>
              </button>
            );
          })}
        </div>

        {/* Active Before / After Comparison Workspace */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-[#DBEAFE] bg-white shadow-[0_22px_54px_-26px_rgba(15,23,42,0.16)]">
          {/* Officer Prompt Header */}
          <div className="border-b border-[#E2E8F0] bg-[#0F172A] px-6 py-5 text-white sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-300">
                <Sparkles className="h-3.5 w-3.5 text-[#2DD4BF]" />
                {active.category} &bull; Consular Prompt
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                <Clock className="h-3.5 w-3.5 text-[#38BDF8]" />
                Target Pacing: <strong className="text-white">{active.idealPacing}</strong>
              </span>
            </div>
            <h3 className="mt-3 text-lg font-extrabold leading-snug text-white sm:text-2xl">
              &ldquo;{active.question}&rdquo;
            </h3>
            <p className="mt-1.5 text-xs leading-5 text-slate-300 sm:text-sm">
              {active.officerContext}
            </p>
          </div>

          {/* Weak vs Improved Split */}
          <div className="grid divide-y divide-[#E2E8F0] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            {/* Weak Answer */}
            <div className="p-6 sm:p-8">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700 ring-1 ring-rose-200/70">
                <AlertTriangle className="h-3.5 w-3.5" />
                Weaker Spoken Answer
              </div>
              <blockquote className="mt-4 rounded-2xl border border-rose-100 bg-rose-50/40 p-4 text-sm italic leading-7 text-[#334155]">
                {active.weakAnswer}
              </blockquote>
              <div className="mt-4">
                <div className="text-xs font-bold uppercase tracking-wider text-rose-700">
                  Why Officers Follow Up Skeptically
                </div>
                <p className="mt-1 text-sm leading-6 text-[#475569]">{active.weakIssue}</p>
              </div>
            </div>

            {/* Strong Answer */}
            <div className="bg-[#F0FDFA]/35 p-6 sm:p-8">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-[#0F766E] ring-1 ring-teal-200/80">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Improved Direct Answer
              </div>
              <blockquote className="mt-4 rounded-2xl border border-teal-200/80 bg-white p-4 text-sm font-medium leading-7 text-[#0F172A] shadow-2xs">
                {active.strongAnswer}
              </blockquote>
              <div className="mt-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                  Why This Works Better
                </div>
                <p className="mt-1 text-sm leading-6 text-[#334155]">{active.whyItWorks}</p>
              </div>
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4 sm:flex-row sm:items-center sm:px-8">
            <p className="text-xs font-medium text-[#475569] sm:text-sm">
              Speak your own factual version out loud—VisaPrepAI adapts follow-up questions to your exact profile.
            </p>
            <LandingTrackedCta
              href={config.practiceCta.href}
              pagePath={pagePath}
              location={config.practiceCta.location || "answer_lab_cta"}
              label={config.practiceCta.label}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#1D4ED8] sm:text-sm"
            >
              <span>{config.practiceCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </LandingTrackedCta>
          </div>
        </div>
      </div>
    </section>
  );
}
