"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { CountryFlag } from "@/components/CountryFlag";

interface ApplicantScenario {
  id: string;
  avatarSrc: string;
  applicantRole: string;
  applicantCityCountry: string;
  applicantFlag: "pk" | "in";
  targetVisa: string;
  quoteSample: string;
}

const SCENARIOS: ApplicantScenario[] = [
  {
    id: "pk-b1b2-business",
    avatarSrc: "/marketing/sample_avatar_1.webp",
    applicantRole: "B1/B2 Candidate",
    applicantCityCountry: "Lahore, Pakistan",
    applicantFlag: "pk",
    targetVisa: "US B1/B2 Visa (Sample)",
    quoteSample:
      "Practiced answering trip purpose and employer leave clearly in two concise sentences.",
  },
  {
    id: "in-canada-study",
    avatarSrc: "/marketing/sample_avatar_2.webp",
    applicantRole: "MS Candidate",
    applicantCityCountry: "Delhi, India",
    applicantFlag: "in",
    targetVisa: "Canada Study Permit (Sample)",
    quoteSample:
      "Structured tuition funding explanations and post-study return goals under AI follow-ups.",
  },
  {
    id: "in-b1b2-visitor",
    avatarSrc: "/marketing/sample_avatar_3.webp",
    applicantRole: "Operations Lead",
    applicantCityCountry: "Mumbai, India",
    applicantFlag: "in",
    targetVisa: "US Visitor Visa (Sample)",
    quoteSample:
      "Refined exact 14-day itinerary dates and family ties with instant clarity feedback.",
  },
  {
    id: "pk-f1-undergrad",
    avatarSrc: "/marketing/sample_avatar_1.webp",
    applicantRole: "F-1 Candidate",
    applicantCityCountry: "Islamabad, Pakistan",
    applicantFlag: "pk",
    targetVisa: "US F-1 Visa (Sample)",
    quoteSample:
      "Rehearsed Form I-20 living cost breakdown calmly through rapid consular follow-up drills.",
  },
  {
    id: "in-uk-credibility",
    avatarSrc: "/marketing/sample_avatar_2.webp",
    applicantRole: "MSc Candidate",
    applicantCityCountry: "Bengaluru, India",
    applicantFlag: "in",
    targetVisa: "UK Student Route (Sample)",
    quoteSample:
      "Practiced UKVI degree module recall and campus city details without reading from notes.",
  },
  {
    id: "pk-schengen-typec",
    avatarSrc: "/marketing/sample_avatar_3.webp",
    applicantRole: "Trade Candidate",
    applicantCityCountry: "Karachi, Pakistan",
    applicantFlag: "pk",
    targetVisa: "Schengen Type C (Sample)",
    quoteSample:
      "Checked main-destination hotel nights and leave documentation before embassy day.",
  },
];

// Append first 2 slides to keep 3-up desktop & 2-up tablet tracks full during smooth transitions
const TRACK_ITEMS = [...SCENARIOS, SCENARIOS[0], SCENARIOS[1]];

export function ApplicantScenariosSlider() {
  const [startIndex, setStartIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const total = SCENARIOS.length;

  const prev = () => setStartIndex((i) => (i - 1 + total) % total);
  const next = () => setStartIndex((i) => (i + 1) % total);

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
      className="relative overflow-hidden rounded-[24px] border border-[#DBEAFE] bg-gradient-to-br from-[#EAF2FF] via-[#E5F0FF] to-[#F3F8FF] px-4 py-5 shadow-[0_16px_42px_-16px_rgba(37,99,235,0.14)] focus:outline-none focus:ring-2 focus:ring-[#2563EB] sm:rounded-[28px] sm:px-7 sm:py-6 lg:py-8"
    >
      {/* Subtle Photo & Wave Background Texture Matching Mockup */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-55"
        style={{ backgroundImage: "url('/marketing/decor/hero_soft_blue_waves.svg')" }}
      />
      <img
        src="/marketing/usa_canada_skyline.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-28 w-auto max-w-[70%] object-contain opacity-[0.08]"
      />

      <div className="relative grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-4">
        <div className="min-w-0 lg:col-span-3">
          <Quote className="h-8 w-8 fill-[#2563EB]/20 text-[#2563EB] sm:h-9 sm:w-9" aria-hidden="true" />
          <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#0F172A] sm:mt-1.5 sm:text-[26px] sm:leading-[1.18]">
            Sample Prep
            <br className="hidden lg:inline" /> Scenarios
          </h2>
          <p className="mt-1.5 text-xs leading-5 text-[#64748B] sm:mt-2 sm:text-[13px]">
            Illustrative workflows for applicants from Pakistan &amp; India. Sample previews only.
          </p>
        </div>

        <div className="relative flex min-w-0 items-center gap-2 lg:col-span-9">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous scenarios"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DBEAFE] bg-white text-[#2563EB] shadow-md transition hover:scale-105 hover:border-[#2563EB] sm:inline-flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {/* Smooth Horizontal Sliding Viewport */}
          <div className="min-w-0 flex-1 overflow-hidden py-1">
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [--cards-per-view:1] md:[--cards-per-view:2] xl:[--cards-per-view:3]"
              style={{
                transform: `translateX(calc(-${startIndex} * (100% / var(--cards-per-view))))`,
              }}
            >
              {TRACK_ITEMS.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="w-full shrink-0 px-0.5 sm:px-2 md:w-1/2 xl:w-1/3"
                >
                  <article className="flex h-full min-h-[196px] flex-col justify-between rounded-[20px] border border-white/90 bg-white/95 p-4 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.14)] backdrop-blur-xs sm:min-h-[214px] sm:p-4.5">
                    <div>
                      {/* Portrait Photo + Candidate Role + Origin Country Flag */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <img
                            src={item.avatarSrc}
                            alt={`${item.applicantRole} portrait`}
                            width={44}
                            height={44}
                            loading="lazy"
                            className="h-11 w-11 shrink-0 rounded-full object-cover object-top ring-2 ring-[#EFF6FF] shadow-2xs"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="truncate text-xs font-extrabold text-[#0F172A] sm:text-[13px]">
                                {item.applicantRole}
                              </span>
                              <CountryFlag
                                country={item.applicantFlag}
                                circular
                                className="h-3.5 w-3.5 shrink-0"
                              />
                            </div>
                            <div className="truncate text-[11px] font-medium text-[#64748B]">
                              {item.applicantCityCountry}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 5-Star Visual Row Clearly Marked Sample UI */}
                      <div className="mt-2.5 flex items-center gap-1.5">
                        <div className="flex items-center gap-0.5" aria-hidden="true">
                          {[0, 1, 2, 3, 4].map((star) => (
                            <Star
                              key={star}
                              className="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]"
                            />
                          ))}
                        </div>
                        <span className="text-[10px] font-semibold uppercase tracking-wide text-[#94A3B8]">
                          Sample Preview
                        </span>
                      </div>

                      {/* Concise Clamped Description */}
                      <p className="mt-2 line-clamp-3 text-xs leading-[1.55] text-[#334155] sm:text-[12.5px]">
                        &ldquo;{item.quoteSample}&rdquo;
                      </p>
                    </div>

                    <div className="mt-3.5">
                      <span className="block truncate rounded-full border border-[#A7F3D0]/70 bg-[#ECFDF5] px-3 py-1 text-center text-[11px] font-bold text-[#059669]">
                        {item.targetVisa}
                      </span>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next scenarios"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DBEAFE] bg-white text-[#2563EB] shadow-md transition hover:scale-105 hover:border-[#2563EB] sm:inline-flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Pagination Dots + Mobile Arrows */}
      <div className="relative mt-5 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DBEAFE] bg-white text-[#2563EB] shadow-xs sm:hidden"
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
                className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DBEAFE] bg-white text-[#2563EB] shadow-xs sm:hidden"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
