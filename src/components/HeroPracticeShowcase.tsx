"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Mic, Sparkles, Volume2 } from "lucide-react";

interface PracticeScene {
  id: string;
  label: string;
  applicantPhoto: string;
  applicantAlt: string;
  officerName: string;
  officerAvatar: string;
  sampleQuestion: string;
  sampleFeedback: string;
  ctaHref: string;
}

const PRACTICE_SCENES: PracticeScene[] = [
  {
    id: "us-b1b2",
    label: "US B1/B2",
    applicantPhoto: "/hero/practice-us-b1b2.jpg",
    applicantAlt: "Sample applicant practicing US B1/B2 interview",
    officerName: "Elena Rostova",
    officerAvatar: "/avatars/elena.jpg",
    sampleQuestion: "What is the purpose of your visit to the United States?",
    sampleFeedback: "Clear, relevant, and confident.",
    ctaHref: "/visa-interview/usa/b1-b2",
  },
  {
    id: "f1-student",
    label: "F-1 Student",
    applicantPhoto: "/hero/practice-f1-student.jpg",
    applicantAlt: "Sample applicant practicing F-1 Student interview",
    officerName: "Marcus Vance",
    officerAvatar: "/avatars/marcus.jpg",
    sampleQuestion: "Why did you choose this university and how is Year 1 funded?",
    sampleFeedback: "Specific degree fit & verified sponsor details.",
    ctaHref: "/visa-interview/usa/f1",
  },
  {
    id: "canada-visa",
    label: "Canada",
    applicantPhoto: "/hero/practice-canada-visa.jpg",
    applicantAlt: "Sample applicant practicing Canada Study Permit interview",
    officerName: "Maya Chen",
    officerAvatar: "/avatars/maya.jpg",
    sampleQuestion: "How does this Canadian program align with your background?",
    sampleFeedback: "Logical study progression & return ties.",
    ctaHref: "/visa-interview/canada",
  },
  {
    id: "uk-visa",
    label: "UK Visa",
    applicantPhoto: "/hero/practice-uk-visa.jpg",
    applicantAlt: "Sample applicant practicing UK Student Route interview",
    officerName: "Daniel Brooks",
    officerAvatar: "/avatars/daniel.jpg",
    sampleQuestion: "Which core modules make this UK course right for your career?",
    sampleFeedback: "Accurate module knowledge & CAS clarity.",
    ctaHref: "/visa-interview/uk",
  },
];

export function HeroPracticeShowcase() {
  const [selectedId, setSelectedId] = useState<string>("us-b1b2");
  const active = PRACTICE_SCENES.find((s) => s.id === selectedId) ?? PRACTICE_SCENES[0];

  return (
    <div className="relative mx-auto w-full max-w-[600px] lg:max-w-none">
      {/* Glossy White Floating Frame matching approved mockup */}
      <div className="relative rounded-[26px] border border-white/90 bg-white/95 p-2.5 shadow-[0_24px_64px_-12px_rgba(37,99,235,0.22)] ring-1 ring-[#BFDBFE]/60 sm:p-3.5">
        <div className="relative min-h-[264px] w-full overflow-hidden rounded-[20px] bg-gradient-to-br from-[#F4F8FF] via-[#E8F1FF] to-[#DBEAFE] sm:aspect-[16/10] sm:min-h-0">
          {/* Bright Studio Portrait cleanly framed right without washed face fog */}
          <img
            src={active.officerAvatar}
            alt={`${active.officerName} AI Interviewer`}
            className="absolute right-0 top-0 h-full w-[58%] object-cover object-top"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F4F8FF] via-[#F4F8FF]/95 via-38% to-transparent to-58%" />

          {/* Top-Right Sample Simulation Tag (Honest replacement for REC badge) */}
          <div className="absolute right-2.5 top-2.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/90 px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide text-[#0F172A] shadow-sm backdrop-blur sm:right-3.5 sm:top-3.5 sm:px-3 sm:py-1 sm:text-[10px]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#0D9488]" />
            <span>Sample Simulation</span>
          </div>

          {/* Left Spoken Question Card matching mockup */}
          <div className="absolute left-2.5 top-10 z-10 w-[60%] max-w-[215px] rounded-2xl border border-[#DBEAFE] bg-white/95 p-2.5 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.16)] backdrop-blur sm:left-5 sm:top-6 sm:w-[56%] sm:max-w-[268px] sm:p-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB]">
              <Volume2 className="h-3.5 w-3.5 shrink-0" />
              <span>Visa Officer (AI)</span>
            </div>
            <p className="mt-1.5 text-xs font-semibold leading-5 text-[#0F172A] sm:text-sm sm:leading-snug">
              {active.sampleQuestion}
            </p>

            {/* Blue Mic Button + Live Audio Wave Bar */}
            <div className="mt-3 flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-sm ring-4 ring-[#DBEAFE]/70">
                <Mic className="h-4 w-4" />
              </span>
              <div className="flex flex-1 items-center gap-1" aria-hidden="true">
                {[10, 18, 26, 14, 24, 30, 18, 22, 12, 20, 14].map((h, i) => (
                  <span
                    key={i}
                    className="w-1 rounded-full bg-gradient-to-t from-[#2563EB] to-[#0EA5E9]"
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Bottom-Right Applicant PiP Window */}
          <div className="absolute bottom-14 right-3.5 z-10 hidden w-28 overflow-hidden rounded-xl border-2 border-white bg-white shadow-xl sm:block sm:bottom-14 sm:right-4 sm:w-32">
            <img
              src={active.applicantPhoto}
              alt={active.applicantAlt}
              className="aspect-[16/11] w-full object-cover object-center"
            />
          </div>

          {/* Bottom-Center White/Mint AI Feedback Pill (No fake % approval badge) */}
          <div className="absolute bottom-3 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2.5 rounded-2xl border border-emerald-200 bg-white/95 px-3.5 py-2 shadow-lg backdrop-blur sm:left-5 sm:right-5 sm:px-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#0D9488]">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <div className="min-w-0 text-xs">
                <span className="font-extrabold text-[#0D9488]">AI Feedback: Strong Answer</span>
                <div className="truncate text-[11px] text-[#64748B]">{active.sampleFeedback}</div>
              </div>
            </div>
            <Link
              href={active.ctaHref}
              className="hidden shrink-0 items-center gap-1 rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-bold text-[#2563EB] transition hover:bg-[#2563EB] hover:text-white sm:inline-flex"
            >
              <Sparkles className="h-3 w-3" />
              <span>Practice</span>
            </Link>
          </div>
        </div>

        {/* Minimal Track Switcher Pills Tucked Cleanly Outside Visual Frame */}
        <div
          className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5"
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
                className={`min-h-[32px] rounded-full px-3 py-1 text-xs font-semibold transition ${
                  isSelected
                    ? "bg-[#2563EB] text-white shadow-2xs"
                    : "bg-[#F8FAFC] text-[#64748B] hover:bg-[#EFF6FF] hover:text-[#0F172A]"
                }`}
              >
                {scene.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
