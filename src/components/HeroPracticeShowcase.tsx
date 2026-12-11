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
      {/*
        Responsive Grid:
        - Mobile (< lg): Heading & Subtitle -> 4 Interactive Visa Tabs -> Video Preview Card (immediately visible when tabs are tapped!) -> Primary & Secondary CTAs
        - Desktop (lg+): Classic 2-Column SaaS Hero (Left: Pill + Heading + Subtitle + Tabs + CTAs | Right: Video Preview Card)
      */}
      <div className="grid grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-x-12 lg:gap-y-6">
        {/* Block 1: Hero Top Copy + 4 Interactive Tabs */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end">
          {/* Pill hidden on mobile view per UX requirement to pull headline & interactive preview above the fold */}
          <div className="hidden items-center gap-2 rounded-full border border-[#BFDBFE] bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-2xs sm:inline-flex sm:px-4">
            <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB]" />
            AI Visa Interview Preparation
          </div>

          <h1 className="mt-1 text-[26px] font-extrabold leading-[1.18] tracking-tight text-[#0F172A] sm:mt-5 sm:text-[40px] sm:leading-[1.15] lg:text-[41px] xl:text-[44px]">
            Practice Real
            <br className="hidden lg:inline" /> Visa Interviews with AI &mdash;
            <br className="hidden lg:inline" />{" "}
            <span className="sm:whitespace-nowrap">Be Ready,</span>{" "}
            <span className="text-[#2563EB] sm:whitespace-nowrap">Build Confidence</span>
          </h1>

          <p className="mt-2.5 max-w-[500px] text-[14.5px] leading-[1.58] text-[#475569] sm:mt-5 sm:text-[17px] sm:leading-[1.68] sm:text-[#64748B]">
            Prepare for your visa interview with an AI interviewer, realistic follow-up
            questions, smart feedback, and structured tips.
          </p>

          {/* Interactive Visa Track Tabs (Directly above the picture on mobile so tapping updates the visible preview instantly!) */}
          <div
            className="mt-3.5 grid grid-cols-2 gap-2 text-[12px] font-bold text-[#0F172A] sm:mt-5 sm:flex sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-2 sm:text-[13.5px]"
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
                  className={`inline-flex min-h-[38px] cursor-pointer items-center justify-start gap-1.5 rounded-xl px-2.5 py-1.5 text-left transition sm:min-h-0 sm:rounded-full sm:px-3 sm:py-1 ${
                    isSelected
                      ? "border border-[#2563EB] bg-white text-[#0F172A] shadow-2xs ring-1 ring-[#93C5FD]"
                      : "border border-[#DBEAFE]/90 bg-white/70 text-[#475569] hover:bg-white hover:text-[#2563EB] sm:border-transparent sm:bg-transparent"
                  }`}
                >
                  <CheckCircle2
                    className={`h-3.5 w-3.5 shrink-0 transition sm:h-4 sm:w-4 ${
                      isSelected ? "text-[#2563EB]" : "text-[#0D9488]/75"
                    }`}
                  />
                  <span className="whitespace-nowrap">{scene.chipLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Block 2: Simulated Video Call Card & Live Question Preview (Directly under 4 tabs on mobile; Right column on desktop) */}
        <div className="relative min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center lg:pl-4">
          <div className="relative mx-auto w-full max-w-[600px] rounded-[24px] border-2 border-white bg-white p-2 shadow-[0_24px_54px_-14px_rgba(37,99,235,0.24)] ring-1 ring-[#DBEAFE]/80 lg:max-w-none">
            {/* Inner 16:10 Crisp Office Video Frame */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#E2E8F0]">
              <img
                src="/marketing/hero_officer_bg.webp"
                alt="VisaPrep AI interviewer inside modern office simulation"
                className="h-full w-full object-cover object-top sm:object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent sm:from-slate-900/20" />

              {/* Top-Right REC Simulation Pill */}
              <div className="absolute right-2.5 top-2.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-[#0F172A] shadow-sm sm:right-3.5 sm:top-3.5 sm:px-3 sm:py-1 sm:text-[11px]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-rose-500 sm:h-2.5 sm:w-2.5" />
                <span>REC &middot; SAMPLE</span>
              </div>

              {/* Mobile-Only Clean Live Speaker Badge */}
              <div className="absolute bottom-2.5 left-2.5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0F172A]/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md md:hidden">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#2563EB]">
                  <Mic className="h-2.5 w-2.5 text-white" />
                </span>
                <span>Visa Officer (AI)</span>
              </div>

              {/* Applicant Webcam PiP Window */}
              <div className="absolute bottom-2.5 right-2.5 z-20 w-[80px] overflow-hidden rounded-xl border-2 border-white bg-white shadow-[0_10px_24px_rgba(15,23,42,0.28)] sm:bottom-3.5 sm:right-3.5 sm:w-[132px] sm:rounded-[14px] lg:w-[146px]">
                <img
                  src="/marketing/applicant_pip.webp"
                  alt="Sample applicant speaking with headset during practice"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
              </div>

              {/* Tablet/Desktop Only Bottom-Left Emerald Feedback Pill Inside Video */}
              <div className="absolute bottom-3.5 left-4 right-[160px] z-20 hidden items-center justify-between gap-2.5 rounded-2xl border border-white/95 bg-white/95 px-3.5 py-2 shadow-[0_16px_34px_-8px_rgba(15,23,42,0.22)] backdrop-blur-sm md:flex lg:right-[174px]">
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

                <Link
                  href={active.ctaHref}
                  title="View Sample Assessment Rubric"
                  className="flex shrink-0 flex-col items-center"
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

            {/* Mobile-Only Dynamic Question & Feedback Cards Right Below Video (Updates visibly as user taps any of the 4 tabs!) */}
            <div className="mt-2 space-y-2 md:hidden">
              <div className="rounded-2xl border border-[#DBEAFE] bg-gradient-to-br from-[#F8FBFF] to-[#EFF6FF]/90 p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1D4ED8]">
                    <Users className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                    Visa Officer (AI) &bull; {active.chipLabel}
                  </span>
                  <div className="flex items-center gap-[2px]" aria-hidden="true">
                    {WAVE_BARS.slice(2, 11).map((h, i) => (
                      <span
                        key={i}
                        className="w-[2.5px] rounded-full bg-gradient-to-t from-[#2563EB] to-[#38BDF8]"
                        style={{ height: `${Math.max(6, Math.round(h * 0.55))}px` }}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-1.5 text-[13.5px] font-bold leading-snug text-[#0F172A]">
                  &ldquo;{active.sampleQuestion}&rdquo;
                </p>
              </div>

              <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-[#A7F3D0]/75 bg-[#ECFDF5]/65 px-3 py-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#10B981] text-white shadow-2xs">
                    <Check className="h-4 w-4 stroke-[2.75]" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#0F172A]">
                      AI Feedback: <span className="text-[#0D9488]">{active.feedbackTitle}</span>
                    </div>
                    <div className="truncate text-[11.5px] font-medium text-[#475569]">
                      {active.sampleFeedback}
                    </div>
                  </div>
                </div>
                <Link
                  href={active.ctaHref}
                  className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#0D9488] ring-1 ring-[#A7F3D0]"
                >
                  Try &rarr;
                </Link>
              </div>
            </div>

            {/* Desktop Overhanging Floating Question Card (Preserved 100% Identical to Mockup) */}
            <div className="absolute -left-5 top-6 z-30 hidden w-[256px] rounded-[20px] border border-white/95 bg-gradient-to-br from-white via-[#F4F8FF] to-[#EBF3FF] p-4 shadow-[0_20px_44px_-12px_rgba(15,23,42,0.22)] ring-1 ring-[#DBEAFE]/80 md:block lg:-left-7 lg:top-8 lg:w-[272px]">
              <div className="inline-flex items-center gap-2 text-[13px] font-bold text-[#0F172A]">
                <Users className="h-4 w-4 shrink-0 text-[#2563EB]" />
                <span>Visa Officer (AI)</span>
              </div>
              <p className="mt-2 text-[15px] font-bold leading-[1.35] text-[#0F172A]">
                {active.sampleQuestion}
              </p>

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

        {/* Block 3: Primary & Secondary Hero CTAs + Trust Notes */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-2 lg:self-start">
          <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
            <Link
              href={user ? "/dashboard/start?category=visa" : "/register"}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(37,99,235,0.45)] transition hover:bg-[#1D4ED8] sm:w-auto"
            >
              {user ? "Start Interview Now" : "Create Free Account"}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-full border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-bold text-[#0F172A] shadow-2xs transition hover:border-[#93C5FD] hover:bg-[#F8FAFC] sm:min-h-[48px] sm:w-auto"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB] text-white">
                <Play className="ml-0.5 h-3 w-3 fill-white" />
              </span>
              See How It Works
            </Link>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 text-[11px] font-semibold text-[#64748B] sm:mt-5 sm:justify-start sm:gap-x-4 sm:text-xs">
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <Lock className="h-3.5 w-3.5 text-[#2563EB]" />
              Free Account Signup
            </span>
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <Languages className="h-3.5 w-3.5 text-[#0D9488]" />
              11 Languages
            </span>
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <Zap className="h-3.5 w-3.5 text-[#2563EB]" />
              Live AI Simulation
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
