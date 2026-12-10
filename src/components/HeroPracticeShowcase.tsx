"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  GraduationCap,
  Mic,
  Plane,
  Sparkles,
  Volume2,
} from "lucide-react";
import { CountryFlag } from "@/components/CountryFlag";

interface PracticeScene {
  id: string;
  label: string;
  badgeText: string;
  applicantPhoto: string;
  applicantAlt: string;
  officerName: string;
  officerAvatar: string;
  sampleQuestion: string;
  sampleFeedback: string;
  ctaHref: string;
  ctaLabel: string;
  kind: "visa-us" | "f1" | "uk" | "canada" | "schengen";
}

const PRACTICE_SCENES: PracticeScene[] = [
  {
    id: "us-b1b2",
    label: "US B1/B2 Visa",
    badgeText: "Simulated US B1/B2 Session",
    applicantPhoto: "/hero/practice-us-b1b2.jpg",
    applicantAlt: "Simulated applicant rehearsing a US B1/B2 visitor visa interview on laptop",
    officerName: "Elena Rostova (AI Officer)",
    officerAvatar: "/avatars/elena.jpg",
    sampleQuestion: "What is the purpose of your trip to the United States?",
    sampleFeedback: "Clear, direct timeline with matching employer leave dates.",
    ctaHref: "/visa-interview/usa/b1-b2",
    ctaLabel: "Try US B1/B2",
    kind: "visa-us",
  },
  {
    id: "f1-student",
    label: "F-1 Student",
    badgeText: "Simulated F-1 Student Session",
    applicantPhoto: "/hero/practice-f1-student.jpg",
    applicantAlt: "Simulated university applicant practicing US F-1 student visa answers",
    officerName: "Marcus Vance (AI Officer)",
    officerAvatar: "/avatars/marcus.jpg",
    sampleQuestion: "Why did you choose this specific U.S. program, and who covers Year 1 I-20 costs?",
    sampleFeedback: "Connects coursework fit and verified scholarship plus family funding.",
    ctaHref: "/visa-interview/usa/f1",
    ctaLabel: "Try F-1 Student",
    kind: "f1",
  },
  {
    id: "uk-visa",
    label: "UK Visa",
    badgeText: "Simulated UKVI Session",
    applicantPhoto: "/hero/practice-uk-visa.jpg",
    applicantAlt: "Simulated applicant practicing UK Student Route credibility questions",
    officerName: "Daniel Brooks (AI Officer)",
    officerAvatar: "/avatars/daniel.jpg",
    sampleQuestion: "Which core university modules led you to choose this UK course?",
    sampleFeedback: "Specific module recall with consistent CAS fee breakdown.",
    ctaHref: "/visa-interview/uk",
    ctaLabel: "Try UK Track",
    kind: "uk",
  },
  {
    id: "canada-visa",
    label: "Canada Visa",
    badgeText: "Simulated IRCC Session",
    applicantPhoto: "/hero/practice-canada-visa.jpg",
    applicantAlt: "Simulated applicant preparing Canadian Study Permit and TRV answers",
    officerName: "Maya Chen (AI Officer)",
    officerAvatar: "/avatars/maya.jpg",
    sampleQuestion: "How does your Canadian study plan support career progression back home?",
    sampleFeedback: "Clear progression from prior work history to local market demand.",
    ctaHref: "/visa-interview/canada",
    ctaLabel: "Try Canada Track",
    kind: "canada",
  },
  {
    id: "schengen-visa",
    label: "Schengen",
    badgeText: "Simulated Type C Session",
    applicantPhoto: "/hero/practice-schengen-visa.webp",
    applicantAlt: "Simulated traveler practicing Schengen short-stay itinerary questions",
    officerName: "Elena Rostova (AI Officer)",
    officerAvatar: "/avatars/elena.jpg",
    sampleQuestion: "Which Schengen country is your main destination and where are you staying?",
    sampleFeedback: "Exact city-by-city order matching return ticket and hotel dates.",
    ctaHref: "/visa-interview/schengen",
    ctaLabel: "Try Schengen Track",
    kind: "schengen",
  },
];

function TrackIcon({ kind }: { kind: PracticeScene["kind"] }) {
  switch (kind) {
    case "f1":
      return <GraduationCap className="h-3.5 w-3.5 shrink-0" />;
    case "uk":
      return <CountryFlag country="uk" className="h-3 w-4" />;
    case "canada":
      return <CountryFlag country="canada" className="h-3 w-4" />;
    case "schengen":
      return <CountryFlag country="eu" className="h-3 w-4" />;
    default:
      return <Plane className="h-3.5 w-3.5 shrink-0" />;
  }
}

export function HeroPracticeShowcase() {
  const [selectedId, setSelectedId] = useState<string>("us-b1b2");
  const active = PRACTICE_SCENES.find((s) => s.id === selectedId) ?? PRACTICE_SCENES[0];

  return (
    <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
      {/* Subtle Outer Frame Matching Clean SaaS Preview Card */}
      <div className="overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white p-3 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.14)] sm:p-4">
        {/* Main Simulation Canvas */}
        <div className="relative overflow-hidden rounded-[18px] bg-[#0F172A] aspect-[16/10] sm:aspect-[16/9.5]">
          {/* Neutral Studio Portrait Background of AI Officer */}
          <img
            src={active.officerAvatar}
            alt={active.officerName}
            className="h-full w-full object-cover object-top"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0F172A]/85 via-[#0F172A]/30 to-[#0F172A]/20" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent" />

          {/* Top Bar */}
          <div className="absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0F172A] shadow-sm backdrop-blur">
              <Sparkles className="h-3 w-3 text-[#2563EB]" />
              <span>{active.badgeText}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0F172A]/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-teal-300 backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-400" />
              Example UI Only
            </span>
          </div>

          {/* Left Spoken Question Speech Bubble */}
          <div className="absolute left-3 bottom-14 z-10 max-w-[270px] rounded-2xl border border-[#DBEAFE] bg-white/95 p-3.5 shadow-lg backdrop-blur sm:left-4 sm:bottom-16 sm:max-w-[300px]">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#2563EB]">
              <Volume2 className="h-3.5 w-3.5 shrink-0" />
              <span>Visa Officer (AI)</span>
            </div>
            <p className="mt-1 text-xs font-semibold leading-5 text-[#0F172A] sm:text-[13px]">
              &ldquo;{active.sampleQuestion}&rdquo;
            </p>
            <div className="mt-2.5 flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white">
                <Mic className="h-3.5 w-3.5" />
              </span>
              <div className="flex flex-1 items-center gap-1" aria-hidden="true">
                {[12, 20, 26, 16, 28, 22, 14, 24, 18, 12].map((h, i) => (
                  <span
                    key={i}
                    className="w-1 rounded-full bg-gradient-to-t from-[#2563EB] to-[#0EA5E9]"
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Bottom-Right Applicant Thumbnail Preview */}
          <div className="absolute right-3 bottom-14 z-10 hidden w-28 overflow-hidden rounded-xl border-2 border-white bg-[#0F172A] shadow-xl sm:block sm:right-4 sm:bottom-16 sm:w-32">
            <img
              src={active.applicantPhoto}
              alt={active.applicantAlt}
              className="aspect-[16/10] w-full object-cover object-center"
            />
            <div className="bg-[#0F172A]/90 px-2 py-0.5 text-[9px] font-semibold text-slate-200">
              Your Camera / Mic
            </div>
          </div>

          {/* Bottom Positive Feedback Overlay */}
          <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-3 rounded-xl border border-emerald-200/80 bg-white/95 px-3.5 py-2 shadow-md backdrop-blur">
            <div className="flex min-w-0 items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" />
              <div className="min-w-0 text-[11px] sm:text-xs">
                <span className="font-bold text-[#0D9488]">AI Feedback:</span>{" "}
                <span className="truncate font-medium text-[#0F172A]">{active.sampleFeedback}</span>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F0FDFA] px-2.5 py-0.5 text-[10px] font-bold text-[#0D9488] ring-1 ring-[#0D9488]/20">
              <BarChart3 className="h-3 w-3" />
              Sample Rubric
            </span>
          </div>
        </div>

        {/* Bottom Interactive Track Pills + CTA */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 pt-1">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Preview visa interview track">
            {PRACTICE_SCENES.map((scene) => {
              const isSelected = scene.id === active.id;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setSelectedId(scene.id)}
                  aria-pressed={isSelected}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? "bg-[#2563EB] text-white shadow-2xs"
                      : "bg-[#F8FAFC] text-[#0F172A] ring-1 ring-[#E2E8F0] hover:bg-[#EFF6FF]"
                  }`}
                >
                  <TrackIcon kind={scene.kind} />
                  <span>{scene.label}</span>
                </button>
              );
            })}
          </div>

          <Link
            href={active.ctaHref}
            className="inline-flex min-h-[36px] items-center gap-1 text-xs font-bold text-[#2563EB] hover:underline"
          >
            {active.ctaLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
