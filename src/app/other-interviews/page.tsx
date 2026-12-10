import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageSquare, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "General & Custom AI Voice Interview Panels",
  description:
    "Practice general communication evaluations, relocation screenings, media/stakeholder briefings, or build your own custom interview panel on VisaPrep.",
  alternates: { canonical: "/other-interviews" },
};

const GENERAL_PANELS = [
  {
    title: "General Communication & Confidence Practice",
    desc: "Open-ended voice interviews evaluating structured speaking, clarity under follow-ups, and calm pacing.",
    href: "/dashboard/start?category=general",
    cta: "Launch General Practice",
  },
  {
    title: "Custom Scenario & Prompt Builder",
    desc: "Define any panel role, audience seniority, topic rubric, or pasted brief and practice immediately.",
    href: "/dashboard/custom",
    cta: "Open Custom Builder",
  },
];

export default function OtherInterviewsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="mx-auto max-w-5xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#1E3A8A]/10 px-3 py-1 text-xs font-semibold text-[#1E3A8A]">
            <Sparkles className="h-3.5 w-3.5" />
            General &amp; Bespoke Panels
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#0F172A]">
            General &amp; Custom AI Voice Interviews
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Beyond embassy visas and structured career tracks, VisaPrep supports general speaking
            assessments, stakeholder briefings, and fully customized interview scenarios.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {GENERAL_PANELS.map((p) => (
            <div key={p.title} className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] p-7">
              <div>
                <MessageSquare className="h-6 w-6 text-[#0F766E]" />
                <h2 className="mt-3 text-xl font-bold text-[#0F172A]">{p.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{p.desc}</p>
              </div>
              <Link
                href={p.href}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] hover:underline"
              >
                {p.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
