"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { CountryFlag } from "@/components/CountryFlag";

interface ApplicantScenario {
  id: string;
  initials: string;
  avatarBg: string;
  applicantRole: string;
  applicantCityCountry: string;
  applicantFlag: "pk" | "in";
  targetVisa: string;
  targetBadgeTone: string;
  quoteSample: string;
}

const SCENARIOS: ApplicantScenario[] = [
  {
    id: "pk-b1b2-business",
    initials: "PK",
    avatarBg: "bg-[#EFF6FF] text-[#1D4ED8]",
    applicantRole: "Business Visitor",
    applicantCityCountry: "Lahore, Pakistan",
    applicantFlag: "pk",
    targetVisa: "US B1/B2 Visa (Sample)",
    targetBadgeTone: "bg-[#EFF6FF] text-[#1D4ED8]",
    quoteSample:
      "Practiced answering trip purpose and employer leave in two clear sentences matching DS-160.",
  },
  {
    id: "in-f1-graduate",
    initials: "IN",
    avatarBg: "bg-[#F0FDFA] text-[#0D9488]",
    applicantRole: "MS Applicant",
    applicantCityCountry: "Delhi, India",
    applicantFlag: "in",
    targetVisa: "Canada Study Permit (Sample)",
    targetBadgeTone: "bg-[#F0FDFA] text-[#0D9488]",
    quoteSample:
      "Organized tuition funding proof, university fit logic, and return career ties into crisp replies.",
  },
  {
    id: "in-b1b2-family",
    initials: "IN",
    avatarBg: "bg-[#EFF6FF] text-[#1D4ED8]",
    applicantRole: "Operations Lead",
    applicantCityCountry: "Mumbai, India",
    applicantFlag: "in",
    targetVisa: "US Visitor Visa (Sample)",
    targetBadgeTone: "bg-[#EFF6FF] text-[#1D4ED8]",
    quoteSample:
      "Replaced long background stories with exact 14-day travel dates and active home commitments.",
  },
  {
    id: "pk-f1-undergrad",
    initials: "PK",
    avatarBg: "bg-[#F0FDFA] text-[#0D9488]",
    applicantRole: "Student Applicant",
    applicantCityCountry: "Islamabad, Pakistan",
    applicantFlag: "pk",
    targetVisa: "US F-1 Visa (Sample)",
    targetBadgeTone: "bg-[#F0FDFA] text-[#0D9488]",
    quoteSample:
      "Rehearsed Form I-20 living costs and scholarship details calmly under follow-up probing.",
  },
  {
    id: "in-uk-credibility",
    initials: "IN",
    avatarBg: "bg-[#EFF6FF] text-[#1D4ED8]",
    applicantRole: "MSc Applicant",
    applicantCityCountry: "Bengaluru, India",
    applicantFlag: "in",
    targetVisa: "UK Student Route (Sample)",
    targetBadgeTone: "bg-[#EFF6FF] text-[#1D4ED8]",
    quoteSample:
      "Practiced UKVI degree module recall, campus city details, and CAS tuition fee explanations.",
  },
  {
    id: "pk-schengen-typec",
    initials: "PK",
    avatarBg: "bg-[#F0FDFA] text-[#0D9488]",
    applicantRole: "Trade Visitor",
    applicantCityCountry: "Karachi, Pakistan",
    applicantFlag: "pk",
    targetVisa: "Schengen Type C (Sample)",
    targetBadgeTone: "bg-[#F0FDFA] text-[#0D9488]",
    quoteSample:
      "Verified main-destination hotel nights and approved employer leave letter before interview.",
  },
];

export function ApplicantScenariosSlider() {
  const [startIndex, setStartIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const total = SCENARIOS.length;

  const prev = () => setStartIndex((i) => (i - 1 + total) % total);
  const next = () => setStartIndex((i) => (i + 1) % total);

  const visibleCards = [0, 1, 2].map((offset) => SCENARIOS[(startIndex + offset) % total]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;
    const delta = e.changedTouches[0]?.clientX - touchStartX;
    if (delta > 45) prev();
    else if (delta < -45) next();
    setTouchStartX(null);
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Sample applicant preparation scenarios"
      className="relative rounded-[28px] border border-[#DBEAFE] bg-gradient-to-br from-[#F0F7FF] via-[#E9F2FF] to-[#F8FAFC] px-6 py-14 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#2563EB] sm:px-8 lg:py-16"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-5">
        <div className="lg:col-span-3">
          <Quote className="h-9 w-9 text-[#2563EB]/35" aria-hidden="true" />
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-[26px] sm:leading-[1.2]">
            Sample Prep Scenarios
          </h2>
          <p className="mt-2 text-xs leading-5 text-[#64748B] sm:text-sm sm:leading-6">
            How applicants from Pakistan &amp; India practice clear answers. (Illustrative workflows;
            flags indicate origin.)
          </p>
        </div>

        <div className="relative flex items-center gap-2.5 lg:col-span-9">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous scenarios"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DBEAFE] bg-white text-[#2563EB] shadow-sm transition hover:border-[#2563EB] hover:bg-[#EFF6FF] sm:inline-flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="grid flex-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleCards.map((item, idx) => (
              <article
                key={item.id}
                className={`flex min-h-[218px] flex-col justify-between rounded-[20px] border border-white bg-white p-5 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.08)] ${
                  idx === 2 ? "hidden xl:flex" : ""
                } ${idx === 1 ? "hidden md:flex" : ""}`}
              >
                <div>
                  {/* Applicant Avatar Initial + Role + Origin Flag */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${item.avatarBg}`}
                      >
                        {item.initials}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[#0F172A] sm:text-sm">
                          {item.applicantRole}
                        </div>
                        <div className="truncate text-[11px] text-[#64748B]">
                          {item.applicantCityCountry}
                        </div>
                      </div>
                    </div>
                    <CountryFlag
                      country={item.applicantFlag}
                      className="h-4 w-6 shrink-0 rounded-[3px]"
                    />
                  </div>

                  <p className="mt-3.5 text-xs leading-5 text-[#0F172A] sm:text-[13px] sm:leading-6">
                    &ldquo;{item.quoteSample}&rdquo;
                  </p>
                </div>

                <div className="mt-4">
                  <span
                    className={`block rounded-full px-3 py-1 text-center text-[11px] font-bold ${item.targetBadgeTone}`}
                  >
                    {item.targetVisa}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next scenarios"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DBEAFE] bg-white text-[#2563EB] shadow-sm transition hover:border-[#2563EB] hover:bg-[#EFF6FF] sm:inline-flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Pagination Dots + Mobile Arrows */}
      <div className="mt-7 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DBEAFE] bg-white text-[#2563EB] sm:hidden"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Scenario slides">
          {SCENARIOS.map((s, idx) => {
            const isCurrent = idx === startIndex;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Show scenario starting with ${s.applicantRole}`}
                onClick={() => setStartIndex(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  isCurrent ? "w-7 bg-[#2563EB]" : "w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8]"
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DBEAFE] bg-white text-[#2563EB] sm:hidden"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
