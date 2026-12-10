"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, MessageSquareQuote } from "lucide-react";
import { CountryFlag } from "@/components/CountryFlag";

interface ApplicantScenario {
  id: string;
  applicantRole: string;
  applicantCityCountry: string;
  applicantFlag: "pk" | "in";
  applicantCountryName: string;
  targetVisa: string;
  targetBadgeTone: string;
  sampleQuestion: string;
  preparationTakeaway: string;
}

// Grounded sample applicant workflows — explicitly marked as illustrative preparation scenarios
const SCENARIOS: ApplicantScenario[] = [
  {
    id: "pk-b1b2-business",
    applicantRole: "Supply Chain Manager",
    applicantCityCountry: "Lahore, Pakistan",
    applicantFlag: "pk",
    applicantCountryName: "Pakistan",
    targetVisa: "US B1/B2 Business Visitor",
    targetBadgeTone: "bg-[#EFF6FF] text-[#1D4ED8]",
    sampleQuestion: "Who pays for your conference travel, and when do you return to work?",
    preparationTakeaway:
      "Practiced answering in two crisp sentences matching DS-160 employer sponsorship, approved annual leave, and fixed return date.",
  },
  {
    id: "in-f1-graduate",
    applicantRole: "CS Graduate Applicant",
    applicantCityCountry: "Delhi, India",
    applicantFlag: "in",
    applicantCountryName: "India",
    targetVisa: "US F-1 Student Visa",
    targetBadgeTone: "bg-[#F0FDFA] text-[#0D9488]",
    sampleQuestion: "Why this U.S. university over similar master's programs, and how is I-20 funded?",
    preparationTakeaway:
      "Organized exact Year 1 I-20 breakdown, merit scholarship offset, and family liquid sponsor earnings into clear spoken phrasing.",
  },
  {
    id: "in-b1b2-family",
    applicantRole: "Operations Director",
    applicantCityCountry: "Mumbai, India",
    applicantFlag: "in",
    applicantCountryName: "India",
    targetVisa: "US B1/B2 Tourism & Family",
    targetBadgeTone: "bg-[#EFF6FF] text-[#1D4ED8]",
    sampleQuestion: "How long will you stay with relatives, and who runs your business while away?",
    preparationTakeaway:
      "Replaced long background stories with exact 14-day itinerary dates, return flights, and active client contracts at home.",
  },
  {
    id: "pk-canada-study",
    applicantRole: "Analytics Applicant",
    applicantCityCountry: "Islamabad, Pakistan",
    applicantFlag: "pk",
    applicantCountryName: "Pakistan",
    targetVisa: "Canada Study Permit & TRV",
    targetBadgeTone: "bg-[#F0FDFA] text-[#0D9488]",
    sampleQuestion: "How does your Canadian college diploma build on your bachelor's degree?",
    preparationTakeaway:
      "Practiced calm CBSA Port-of-Entry responses aligning Designated Learning Institution (DLI) details, tuition receipt, and GIC proof.",
  },
  {
    id: "in-uk-credibility",
    applicantRole: "MSc Applicant",
    applicantCityCountry: "Bengaluru, India",
    applicantFlag: "in",
    applicantCountryName: "India",
    targetVisa: "UK Student Route Credibility",
    targetBadgeTone: "bg-[#EFF6FF] text-[#1D4ED8]",
    sampleQuestion: "Name three core modules in your UK master's program and campus city.",
    preparationTakeaway:
      "Rehearsed UKVI credibility questions around CAS tuition deposit, module syllabus clarity, and maintenance funds.",
  },
  {
    id: "pk-schengen-typec",
    applicantRole: "Trade Visitor",
    applicantCityCountry: "Karachi, Pakistan",
    applicantFlag: "pk",
    applicantCountryName: "Pakistan",
    targetVisa: "Schengen Type C Short-Stay",
    targetBadgeTone: "bg-[#F0FDFA] text-[#0D9488]",
    sampleQuestion: "Which Schengen country is your main destination and daily budget?",
    preparationTakeaway:
      "Verified longest-stay hotel nights, internal rail dates, and employer Leave NOC before potential embassy call checks.",
  },
];

export function ApplicantScenariosSlider() {
  const [startIndex, setStartIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const total = SCENARIOS.length;

  const prev = () => setStartIndex((i) => (i - 1 + total) % total);
  const next = () => setStartIndex((i) => (i + 1) % total);

  // Show 3 sequential scenarios cleanly wrapped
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
      aria-label="Sample visa preparation scenarios"
      className="relative rounded-[28px] border border-[#DBEAFE] bg-gradient-to-br from-[#F0F7FF] via-[#EFF6FF] to-[#F8FAFC] px-6 py-16 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#2563EB] sm:px-10 lg:py-20"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#2563EB] shadow-2xs ring-1 ring-[#DBEAFE]">
            <MessageSquareQuote className="h-3.5 w-3.5 text-[#0D9488]" />
            Illustrative Applicant Preparation Scenarios
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-[38px] sm:leading-[1.18]">
            How Applicants Prepare by Country &amp; Visa Track
          </h2>
          <p className="mt-3 text-base leading-7 text-[#64748B]">
            Sample practice scenarios illustrating how applicants from Pakistan &amp; India prepare
            clearer spoken answers. Flags identify applicant nationality; destination tracks are
            labeled separately.
          </p>
        </div>

        {/* Arrow Controls */}
        <div className="flex items-center gap-2.5 self-start lg:self-end">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous scenarios"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DBEAFE] bg-white text-[#0F172A] shadow-2xs transition hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next scenarios"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DBEAFE] bg-white text-[#0F172A] shadow-2xs transition hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* 3-Card Desktop / 1-Card Mobile Viewport */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleCards.map((item, idx) => (
          <article
            key={item.id}
            className={`flex min-h-[260px] flex-col justify-between rounded-[20px] border border-[#E2E8F0] bg-white p-7 shadow-[0_10px_28px_-10px_rgba(15,23,42,0.08)] transition ${
              idx === 2 ? "hidden lg:flex" : ""
            } ${idx === 1 ? "hidden md:flex" : ""}`}
          >
            <div>
              {/* Explicit Applicant Nationality Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <CountryFlag country={item.applicantFlag} className="h-4 w-6 shrink-0 rounded-[3px]" />
                  <div>
                    <div className="text-sm font-bold text-[#0F172A]">{item.applicantRole}</div>
                    <div className="text-xs font-medium text-[#64748B]">
                      From {item.applicantCityCountry}
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-600">
                  Sample
                </span>
              </div>

              {/* Sample Question Practiced */}
              <p className="mt-5 text-sm font-semibold leading-6 text-[#0F172A]">
                &ldquo;{item.sampleQuestion}&rdquo;
              </p>

              {/* Practice Takeaway */}
              <p className="mt-2.5 text-sm leading-6 text-[#64748B]">{item.preparationTakeaway}</p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-[11px] font-medium text-[#64748B]">Practiced track:</span>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${item.targetBadgeTone}`}>
                {item.targetVisa}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination Dots */}
      <div className="mt-8 flex items-center justify-center gap-2" role="tablist" aria-label="Scenario slides">
        {SCENARIOS.map((s, idx) => {
          const isCurrent = idx === startIndex;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Show scenario set starting with ${s.applicantRole}`}
              onClick={() => setStartIndex(idx)}
              className={`h-2.5 rounded-full transition-all ${
                isCurrent ? "w-8 bg-[#2563EB]" : "w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8]"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
