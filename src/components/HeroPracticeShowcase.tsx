"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Languages,
  Lock,
  Mic,
  Play,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";

interface PracticeScene {
  id: string;
  chipLabel: string;
  sampleQuestion: string;
  feedbackTitle: string;
  sampleFeedback: string;
  ctaHref: string;
}

const PRACTICE_SCENES: PracticeScene[] = [
  {
    id: "us-b1b2",
    chipLabel: "B1/B2 (US)",
    sampleQuestion: "What is the purpose of your visit to the United States?",
    feedbackTitle: "Strong Answer",
    sampleFeedback: "Clear, relevant, and confident.",
    ctaHref: "/visa-interview/usa/b1-b2",
  },
  {
    id: "f1-student",
    chipLabel: "Student (F-1)",
    sampleQuestion: "Why did you choose this U.S. university and how is it funded?",
    feedbackTitle: "Strong Answer",
    sampleFeedback: "Specific degree fit & verified sponsor details.",
    ctaHref: "/visa-interview/usa/f1",
  },
  {
    id: "work-h1b",
    chipLabel: "Work (H-1B)",
    sampleQuestion: "What specialized duties will you perform in this role?",
    feedbackTitle: "Strong Answer",
    sampleFeedback: "Clear role scope & employer petitioner facts.",
    ctaHref: "/visa-interview/usa",
  },
  {
    id: "visit-more",
    chipLabel: "Visit & more",
    sampleQuestion: "What strong ties ensure you will return home after travel?",
    feedbackTitle: "Strong Answer",
    sampleFeedback: "Consistent leave letter, job & family ties.",
    ctaHref: "/visa-interview",
  },
];

const WAVE_BARS = [7, 13, 21, 11, 25, 16, 28, 14, 23, 18, 10, 22, 15, 26, 12, 19, 9];

export function HeroPracticeShowcase() {
  const { user } = useAuth();
  const [selectedId, setSelectedId] = useState<string>("us-b1b2");
  const active = PRACTICE_SCENES.find((s) => s.id === selectedId) ?? PRACTICE_SCENES[0];

  return (
    <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12">
        {/* Hero Left Copy (~46-48%) */}
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white/95 px-4 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-2xs">
            <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB]" />
            AI Visa Interview Preparation
          </div>

          <h1 className="mt-5 text-[32px] font-extrabold leading-[1.15] tracking-tight text-[#0F172A] sm:text-[40px] lg:text-[41px] xl:text-[44px]">
            Practice Real
            <br className="hidden lg:inline" /> Visa Interviews with AI &mdash;
            <br className="hidden lg:inline" />{" "}
            <span className="whitespace-nowrap">Be Ready,</span>{" "}
            <span className="whitespace-nowrap text-[#2563EB]">Build Confidence</span>
          </h1>

          <p className="mt-5 max-w-[500px] text-base leading-[1.68] text-[#64748B] sm:text-[17px]">
            Prepare for your visa interview with an AI interviewer, realistic follow-up
            questions, smart feedback, and structured tips.
          </p>

          {/* Interactive Visa Track Checkmarks (subtle, mockup-matched single horizontal bar) */}
          <div
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13.5px] font-semibold text-[#0F172A]"
            role="group"
            aria-label="Preview simulated interview track"
          >
            {PRACTICE_SCENES.map((scene) => {
              const isSelected = scene.id === active.id;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setSelectedId(scene.id)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 transition ${
                    isSelected
                      ? "bg-white/90 text-[#0F172A] ring-1 ring-[#BFDBFE] shadow-2xs"
                      : "text-[#475569] hover:text-[#2563EB]"
                  }`}
                >
                  <CheckCircle2
                    className={`h-4 w-4 transition ${
                      isSelected ? "text-[#0D9488]" : "text-[#0D9488]/75"
                    }`}
                  />
                  <span>{scene.chipLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Primary & Secondary Hero CTAs matching mockup */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href={user ? "/dashboard/start?category=visa" : "/register"}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(37,99,235,0.45)] transition hover:bg-[#1D4ED8]"
            >
              {user ? "Start Interview Now" : "Create Free Account"}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-bold text-[#0F172A] shadow-2xs transition hover:border-[#93C5FD] hover:bg-[#F8FAFC]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB] text-white">
                <Play className="ml-0.5 h-3 w-3 fill-white" />
              </span>
              See How It Works
            </Link>
          </div>

          {/* Verifiable Sub-Bar Notes */}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px] font-semibold text-[#64748B] sm:text-xs">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Lock className="h-3.5 w-3.5 text-[#2563EB]" />
              Free Account Signup
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Languages className="h-3.5 w-3.5 text-[#0D9488]" />
              Practice in 11 Languages
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Zap className="h-3.5 w-3.5 text-[#2563EB]" />
              Interactive Simulation
            </span>
          </div>
        </div>

        {/* Hero Right Glossy Simulated Video Call Card (~52-54%) */}
        <div className="relative min-w-0 lg:pl-4">
          {/* Outer White Video Window */}
          <div className="relative mx-auto w-full max-w-[600px] rounded-[24px] border-2 border-white bg-white p-2 shadow-[0_26px_60px_-14px_rgba(37,99,235,0.24)] ring-1 ring-[#DBEAFE]/80 lg:max-w-none">
            {/* Inner 16:10 Crisp Office Video Frame */}
            <div className="relative min-h-[268px] w-full overflow-hidden rounded-[18px] bg-[#E2E8F0] sm:aspect-[16/10] sm:min-h-0">
              <img
                src="/marketing/hero_officer_bg.webp"
                alt="VisaPrep AI interviewer inside modern office simulation"
                className="h-full w-full object-cover object-center"
              />
              {/* Soft bottom depth gradient so bottom white UI cards pop crisply */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent" />

              {/* Top-Right REC Simulation Pill matching Mockup */}
              <div className="absolute right-2.5 top-2.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-[#0F172A] shadow-sm sm:right-3.5 sm:top-3.5 sm:px-3 sm:py-1 sm:text-[11px]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-rose-500 sm:h-2.5 sm:w-2.5" />
                <span>REC &middot; SAMPLE</span>
              </div>

              {/* Mobile-only compact inset question card (placed cleanly below top pill with zero collision) */}
              <div className="absolute left-2.5 top-10 z-20 w-[58%] max-w-[192px] rounded-2xl border border-white/90 bg-gradient-to-br from-white/95 via-[#F4F8FF]/95 to-[#EBF3FF]/95 p-2.5 shadow-[0_16px_36px_-10px_rgba(15,23,42,0.2)] backdrop-blur-md md:hidden">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0F172A]">
                  <Users className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                  <span>Visa Officer (AI)</span>
                </div>
                <p className="mt-1 text-xs font-semibold leading-snug text-[#0F172A]">
                  {active.sampleQuestion}
                </p>
                <div className="mt-2.5 flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#3B82F6] to-[#2563EB] text-white shadow-sm ring-2 ring-[#DBEAFE]">
                    <Mic className="h-3.5 w-3.5" />
                  </span>
                  <div className="flex flex-1 items-center gap-[2px]" aria-hidden="true">
                    {WAVE_BARS.slice(0, 13).map((h, i) => (
                      <span
                        key={i}
                        className="w-[2.5px] rounded-full bg-gradient-to-t from-[#2563EB] to-[#38BDF8]"
                        style={{ height: `${Math.round(h * 0.72)}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom-Right Applicant Webcam PiP Window matching Mockup */}
              <div className="absolute bottom-3.5 right-3.5 z-20 hidden w-[132px] overflow-hidden rounded-[14px] border-2 border-white bg-white shadow-[0_14px_30px_rgba(15,23,42,0.25)] sm:block lg:w-[146px]">
                <img
                  src="/marketing/applicant_pip.webp"
                  alt="Sample applicant speaking with headset during practice"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
              </div>

              {/* Bottom-Left Emerald Feedback Pill with Radial Rubric Gauge (sits neatly left of PiP, zero overlap) */}
              <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-2.5 rounded-2xl border border-white/95 bg-white/95 px-3 py-2 shadow-[0_16px_34px_-8px_rgba(15,23,42,0.22)] backdrop-blur-sm sm:bottom-3.5 sm:left-4 sm:right-[160px] sm:px-3.5 lg:right-[174px]">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#10B981] text-white shadow-2xs">
                    <Check className="h-4 w-4 stroke-[2.75]" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-extrabold text-[#0F172A]">
                      AI Feedback:{" "}
                      <span className="text-[#0D9488]">{active.feedbackTitle}</span>
                    </div>
                    <div className="truncate text-[11px] font-medium text-[#64748B]">
                      {active.sampleFeedback}
                    </div>
                  </div>
                </div>

                {/* Clean Semicircular Sample Gauge matching Mockup Silhouette without unverified % claims */}
                <Link
                  href={active.ctaHref}
                  title="View Sample Assessment Rubric"
                  className="hidden shrink-0 flex-col items-center sm:flex"
                >
                  <div className="relative flex h-[34px] w-[58px] items-end justify-center">
                    <svg
                      viewBox="0 0 64 36"
                      className="h-full w-full overflow-visible"
                      aria-hidden="true"
                    >
                      <path
                        d="M 6 32 A 26 26 0 0 1 58 32"
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 6 32 A 26 26 0 0 1 55 21"
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute bottom-0 text-[9px] font-extrabold uppercase tracking-tight text-[#0F172A]">
                      Sample
                    </span>
                  </div>
                </Link>
              </div>
            </div>

            {/* Desktop Overhanging Floating Question Card (protrudes slightly off left edge like Mockup) */}
            <div className="absolute -left-5 top-6 z-30 hidden w-[256px] rounded-[20px] border border-white/95 bg-gradient-to-br from-white via-[#F4F8FF] to-[#EBF3FF] p-4 shadow-[0_20px_44px_-12px_rgba(15,23,42,0.22)] ring-1 ring-[#DBEAFE]/80 md:block lg:-left-7 lg:top-8 lg:w-[272px]">
              <div className="inline-flex items-center gap-2 text-[13px] font-bold text-[#0F172A]">
                <Users className="h-4 w-4 shrink-0 text-[#2563EB]" />
                <span>Visa Officer (AI)</span>
              </div>
              <p className="mt-2 text-[15px] font-bold leading-[1.35] text-[#0F172A]">
                {active.sampleQuestion}
              </p>

              {/* Glossy Blue Microphone Button + Wave Bars */}
              <div className="mt-3.5 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#3B82F6] to-[#2563EB] text-white shadow-[0_8px_18px_rgba(37,99,235,0.42)] ring-4 ring-[#DBEAFE]/80">
                  <Mic className="h-4 w-4" />
                </span>
                <div className="flex flex-1 items-center gap-[3px]" aria-hidden="true">
                  {WAVE_BARS.map((h, i) => (
                    <span
                      key={i}
                      className="w-[2.5px] rounded-full bg-gradient-to-t from-[#2563EB] to-[#38BDF8]"
                      style={{ height: `${h}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
