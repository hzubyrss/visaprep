"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  GraduationCap,
  Mic,
  Pause,
  PhoneOff,
  Plane,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CountryFlag } from "@/components/CountryFlag";

interface PracticeScene {
  id: string;
  label: string;
  badgeText: string;
  image: string;
  imageAlt: string;
  officerTitle: string;
  officerName: string;
  officerAvatar: string;
  focusText: string;
  sampleQuestion: string;
  ctaHref: string;
  ctaLabel: string;
  rubricDims: string[];
  kind: "visa-us" | "f1" | "uk" | "canada" | "schengen";
}

const PRACTICE_SCENES: PracticeScene[] = [
  {
    id: "us-b1b2",
    label: "US B1/B2 Visa",
    badgeText: "US Consular Track",
    image: "/hero/practice-us-b1b2.jpg",
    imageAlt:
      "Applicant practicing a US B1/B2 visitor or business visa interview out loud on a laptop",
    officerTitle: "AI Visa Officer",
    officerName: "Marcus Vance",
    officerAvatar: "/avatars/marcus.jpg",
    focusText: "Travel purpose, funding & home ties",
    sampleQuestion: "What brings you to the United States, and who covers your trip?",
    ctaHref: "/visa-interview/usa/b1-b2",
    ctaLabel: "Practice US B1/B2",
    rubricDims: ["Consistency", "Directness", "Funding"],
    kind: "visa-us",
  },
  {
    id: "f1-student",
    label: "F-1 Student Visa",
    badgeText: "US Academic Track",
    image: "/hero/practice-f1-student.jpg",
    imageAlt:
      "University applicant practicing US F-1 student visa answers from a bright study desk",
    officerTitle: "AI Visa Officer",
    officerName: "Elena Rostova",
    officerAvatar: "/avatars/elena.jpg",
    focusText: "University fit, I-20 funds & career goals",
    sampleQuestion: "Why did you pick this specific degree, and how is Year 1 funded?",
    ctaHref: "/visa-interview/usa/f1",
    ctaLabel: "Practice F-1 Student",
    rubricDims: ["Academic Fit", "I-20 Clarity", "Home Ties"],
    kind: "f1",
  },
  {
    id: "uk-visa",
    label: "UK Visa",
    badgeText: "UKVI Credibility",
    image: "/hero/practice-uk-visa.jpg",
    imageAlt:
      "Applicant in navy blazer practicing UK Student Route or Visitor visa interview on laptop",
    officerTitle: "AI UKVI Officer",
    officerName: "Daniel Brooks",
    officerAvatar: "/avatars/daniel.jpg",
    focusText: "CAS course knowledge & maintenance funds",
    sampleQuestion: "Which core modules make this UK course right for your career?",
    ctaHref: "/visa-interview/uk",
    ctaLabel: "Practice UK Visa",
    rubricDims: ["Course Logic", "CAS & Funds", "Clarity"],
    kind: "uk",
  },
  {
    id: "canada-visa",
    label: "Canada Visa",
    badgeText: "IRCC & Arrival Prep",
    image: "/hero/practice-canada-visa.jpg",
    imageAlt:
      "Applicant practicing Canadian Study Permit and Visitor TRV visa interview online",
    officerTitle: "AI Consular Panel",
    officerName: "Maya Chen",
    officerAvatar: "/avatars/maya.jpg",
    focusText: "DLI program fit, proof of funds & return ties",
    sampleQuestion: "How does this Canadian program align with your prior experience?",
    ctaHref: "/visa-interview/canada",
    ctaLabel: "Practice Canada Visa",
    rubricDims: ["Study Plan", "Proof of Funds", "Return Intent"],
    kind: "canada",
  },
  {
    id: "schengen-visa",
    label: "Schengen Visa",
    badgeText: "Embassy Short-Stay",
    image: "/hero/practice-job-interview.jpg",
    imageAlt:
      "Applicant practicing European Schengen Type C visa interview at a modern bright desk",
    officerTitle: "AI Embassy Officer",
    officerName: "Elena Rostova",
    officerAvatar: "/avatars/elena.jpg",
    focusText: "Itinerary, accommodation & return ties",
    sampleQuestion: "Which cities are on your European itinerary, and how are bookings covered?",
    ctaHref: "/visa-interview/schengen",
    ctaLabel: "Practice Schengen Visa",
    rubricDims: ["Itinerary", "Accommodation", "Return Ties"],
    kind: "schengen",
  },
];

function SceneTabIcon({ kind, active }: { kind: PracticeScene["kind"]; active: boolean }) {
  if (active) {
    return <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" />;
  }
  switch (kind) {
    case "f1":
      return <GraduationCap className="h-4 w-4 shrink-0 text-slate-500" />;
    case "schengen":
      return <CountryFlag country="eu" className="h-3 w-4" />;
    case "uk":
      return <CountryFlag country="uk" className="h-3 w-4" />;
    case "canada":
      return <CountryFlag country="canada" className="h-3 w-4" />;
    default:
      return <Plane className="h-4 w-4 shrink-0 text-slate-500" />;
  }
}

export function HeroPracticeShowcase() {
  const [selectedId, setSelectedId] = useState<string>("us-b1b2");
  const active = PRACTICE_SCENES.find((s) => s.id === selectedId) ?? PRACTICE_SCENES[0];

  return (
    <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
      {/* Subtle Decorative Glow Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[36px] bg-gradient-to-tr from-[#2563EB]/12 via-[#0D9488]/8 to-transparent blur-2xl"
      />

      <div className="relative md:pl-14">
        {/* Practice For Switcher Card */}
        <div className="mb-4 rounded-2xl border border-[#E2E8F0] bg-white/95 p-2.5 shadow-[0_16px_40px_-12px_rgba(15,23,42,0.14)] backdrop-blur-md md:absolute md:left-0 md:top-6 md:z-20 md:mb-0 md:w-44">
          <div className="mb-2 flex items-center justify-between border-b border-slate-100 px-1 pb-2 text-xs font-bold text-[#0F172A]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#2563EB]" />
              <span>Practice For</span>
            </span>
            <span className="rounded-md bg-[#F8FAFC] px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">
              5 Tracks
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-3 md:grid-cols-1">
            {PRACTICE_SCENES.map((scene) => {
              const isSelected = scene.id === active.id;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setSelectedId(scene.id)}
                  aria-pressed={isSelected}
                  className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-all ${
                    isSelected
                      ? "bg-gradient-to-r from-[#EFF6FF] to-[#F0FDFA] text-[#0F172A] ring-1 ring-[#2563EB]/30 shadow-2xs"
                      : "text-slate-600 hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                  }`}
                >
                  <SceneTabIcon kind={scene.kind} active={isSelected} />
                  <span className="truncate">{scene.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Elevated Visual Stage Card */}
        <div className="overflow-hidden rounded-[26px] border border-[#E2E8F0] bg-white p-2 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16)] ring-1 ring-slate-900/5">
          <div className="relative aspect-[16/9.5] w-full overflow-hidden rounded-[20px] bg-slate-100">
            {/* Cross-fading Preloaded Scene Photos */}
            {PRACTICE_SCENES.map((scene) => {
              const isCurrent = scene.id === active.id;
              return (
                <img
                  key={scene.id}
                  src={scene.image}
                  alt={scene.imageAlt}
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ${
                    isCurrent ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                />
              );
            })}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/25 via-transparent to-transparent" />

            {/* Top-Left Open-Wall Live AI Interviewer PiP (Leaves Right-Side Applicant Face 100% Clear) */}
            <div className="absolute left-2.5 top-2.5 z-10 w-24 overflow-hidden rounded-2xl border border-white/30 bg-[#0F172A]/95 p-1.5 text-white shadow-2xl backdrop-blur sm:left-3 sm:top-3 sm:w-32 md:left-[136px]">
              <div className="flex items-center justify-between gap-1 px-0.5 pb-1 text-[8.5px] sm:text-[9px]">
                <span className="truncate font-semibold text-slate-200">
                  {active.officerTitle}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[7.5px] font-semibold text-emerald-300 sm:text-[8px]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Live
                </span>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-800">
                <img
                  src={active.officerAvatar}
                  alt={active.officerName}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-1.5 py-0.5 text-[8px] font-medium text-white/95 sm:text-[9px]">
                  {active.officerName}
                </div>
              </div>
              <div className="mt-1 flex items-center justify-center gap-1.5 pb-0.5 sm:gap-2">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/15 text-white sm:h-4.5 sm:w-4.5">
                  <Mic className="h-2 w-2 sm:h-2.5 sm:w-2.5" />
                </span>
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/15 text-white sm:h-4.5 sm:w-4.5">
                  <Pause className="h-2 w-2 sm:h-2.5 sm:w-2.5" />
                </span>
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-white sm:h-4.5 sm:w-4.5">
                  <PhoneOff className="h-2 w-2 sm:h-2.5 sm:w-2.5" />
                </span>
              </div>
            </div>

            {/* Top-Right Compact Track Badge */}
            <div className="absolute right-2.5 top-2.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#0F172A]/80 px-2.5 py-1 text-[10px] font-semibold text-white shadow-sm backdrop-blur-md sm:right-3 sm:top-3 sm:text-[11px]">
              <Sparkles className="h-3 w-3 text-[#2DD4BF]" />
              <span>{active.badgeText}</span>
            </div>

            {/* Bottom-Left Subtle Prompt Preview Over Empty Desk */}
            <div className="absolute bottom-2.5 left-2.5 z-10 hidden max-w-[260px] rounded-xl border border-white/25 bg-[#0F172A]/85 px-3 py-2 text-[11px] text-white shadow-lg backdrop-blur-md sm:block md:left-[136px]">
              <div className="text-[9px] font-bold uppercase tracking-wider text-[#2DD4BF]">
                Sample AI Question
              </div>
              <p className="mt-0.5 line-clamp-2 leading-snug text-slate-100">
                &ldquo;{active.sampleQuestion}&rdquo;
              </p>
            </div>
          </div>

          {/* Sleek Rubric & Action Footer Dock Below Photo (Zero Photo/Face Overlap) */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0F172A]">
                <BarChart3 className="h-3.5 w-3.5 text-[#0D9488]" />
                <span>{active.label}:</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {active.rubricDims.map((dim) => (
                  <span
                    key={dim}
                    className="rounded-md bg-[#F8FAFC] px-2 py-0.5 text-[10px] font-semibold text-[#1E3A8A] ring-1 ring-slate-200"
                  >
                    {dim}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href={active.ctaHref}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#EFF6FF] px-3 py-1.5 font-semibold text-[#2563EB] transition hover:bg-[#2563EB] hover:text-white"
            >
              {active.ctaLabel}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
