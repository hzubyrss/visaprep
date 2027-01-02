"use client";

import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  FileText,
  Globe,
  GraduationCap,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { InteractiveInterviewDemo } from "@/components/InteractiveInterviewDemo";
import { useAuth } from "@/lib/auth-context";

const VIDEO_TRANSCRIPTS = [
  {
    badge: "Walkthrough 1 • 0:43 • US B1/B2 Consular Track",
    title: "US B1/B2 Business & Visitor Visa Simulation (Sample Score: 89/100)",
    context:
      "Demonstrates how a salaried applicant answers purpose, corporate sponsorship, and home-country employment ties in under 30 seconds without contradicting their DS-160.",
    turns: [
      {
        time: "00:00",
        speaker: "AI Consular Officer (Marcus Vance)",
        line: "Good morning. What is the main purpose of your trip to the United States, and who is funding your travel?",
      },
      {
        time: "00:05",
        speaker: "Sample Applicant",
        line: "Attending a 5-day supply chain conference in Chicago in October, employer-funded with approved leave.",
      },
      {
        time: "00:15",
        speaker: "AI Consular Officer (Marcus Vance)",
        line: "How long have you worked at your current company, and what ties bring you back home?",
      },
      {
        time: "00:20",
        speaker: "Sample Applicant",
        line: "Senior operations manager for 4 years; family and full-time role at home; returning October 18.",
      },
      {
        time: "00:30",
        speaker: "VisaPrepAI Rubric Summary",
        line: "89/100 — Strong consistency & concise 2-sentence pacing. Educational practice simulation only; not an embassy guarantee.",
      },
    ],
  },
  {
    badge: "Walkthrough 2 • 0:48 • Senior Engineering Hiring Track",
    title: "Software Engineering STAR Panel Simulation (Sample Score: 91/100)",
    context:
      "Shows how first-person technical ownership and quantified latency metrics outperform vague team generalizations during behavioral probing.",
    turns: [
      {
        time: "00:00",
        speaker: "AI Hiring Partner (Maya Chen)",
        line: "Tell me about a challenging technical project you led and the measurable impact it delivered.",
      },
      {
        time: "00:08",
        speaker: "Sample Candidate",
        line: "Profiled checkout queries, added Redis caching & read replicas — cut latency by 62% at 3x peak load.",
      },
      {
        time: "00:20",
        speaker: "AI Hiring Partner (Maya Chen)",
        line: "What qualifications make you a strong fit for this senior role, and where do you see your career growing next?",
      },
      {
        time: "00:27",
        speaker: "Sample Candidate",
        line: "6 years backend & cloud reliability experience; aiming to mentor engineers & scale distributed systems.",
      },
      {
        time: "00:37",
        speaker: "VisaPrepAI Rubric Summary",
        line: "91/100 — Clear Situation-Action-Result metrics; recommended polish: add brief cross-team rollout coordination detail.",
      },
    ],
  },
];

export function DemoClient() {
  const { user } = useAuth();

  const linkFor = (dest: string) =>
    user ? dest : `/login?next=${encodeURIComponent(dest)}`;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#1E3A8A]/10 px-3 py-1 text-xs font-semibold text-[#1E3A8A]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Interactive &amp; Recorded VisaPrepAI Demonstrations
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Watch Realistic Voice Interviews &amp; Try a Live Preview
          </h1>
          <p className="mt-3 text-base leading-7 text-slate-600">
            Explore subtitled US B1/B2 visa and career hiring walkthroughs, inspect full word-for-word
            transcripts and rubric scores, or test an interactive sample turn right in your browser
            before creating a free account.
          </p>
        </div>

        <div className="mt-10">
          <InteractiveInterviewDemo showVideos />
        </div>

        {/* Full Accessible Video Transcripts & Rubric Commentary */}
        <section className="mt-14">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              <FileText className="h-3.5 w-3.5" />
              Accessible Spoken Transcripts
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#0F172A]">
              Full Video Transcripts &amp; Why Each Sample Answer Scored Well
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Read the complete dialogue from both sample recordings above to see how direct,
              two-sentence answers compare against unfocused replies. All sample personas and scores
              are simulated educational examples.
            </p>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {VIDEO_TRANSCRIPTS.map((vid) => (
              <article
                key={vid.title}
                className="flex flex-col rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-7"
              >
                <span className="w-fit rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
                  {vid.badge}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#0F172A]">{vid.title}</h3>
                <p className="mt-1.5 text-xs leading-5 text-slate-600">{vid.context}</p>

                <div className="mt-5 space-y-3 border-t border-[#E2E8F0] pt-4">
                  {vid.turns.map((turn) => (
                    <div
                      key={`${vid.title}-${turn.time}`}
                      className="rounded-2xl border border-[#E2E8F0] bg-white p-3.5 text-xs leading-5"
                    >
                      <div className="flex items-center justify-between gap-2 font-bold text-[#0F172A]">
                        <span>{turn.speaker}</span>
                        <span className="font-mono text-[11px] text-[#2563EB]">{turn.time}</span>
                      </div>
                      <p className="mt-1 text-slate-700">&ldquo;{turn.line}&rdquo;</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-7 sm:p-10">
          <h2 className="text-2xl font-bold text-[#0F172A]">
            Jump Directly Into a Full Interview Track
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Create your free account via Google or 6-digit Email OTP — start with 1 Free 3-Minute
            Diagnostic Voice Round, save your applicant profile once, and choose a One-Time Credit
            Pack ($5–$39), Starter ($19/mo), or Pro ($49/mo) plan whenever you&apos;re ready for
            full live AI voice sessions.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link
              href={linkFor("/dashboard/start?category=visa&visa=b1-b2")}
              rel="nofollow"
              className="flex items-center justify-between rounded-2xl bg-[#1E3A8A] p-6 text-left text-white shadow-sm transition hover:bg-[#172E6E]"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-blue-200">
                  <Globe className="h-3.5 w-3.5" /> Most Popular
                </div>
                <div className="mt-1.5 text-lg font-bold">US B1/B2 &amp; Consular Visas</div>
                <div className="mt-1 text-xs text-blue-100">
                  6-step country setup + reusable tap profile
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0" />
            </Link>

            <Link
              href={linkFor("/dashboard/start?category=visa&visa=f1")}
              rel="nofollow"
              className="flex items-center justify-between rounded-2xl bg-[#0F766E] p-6 text-left text-white shadow-sm transition hover:bg-[#0D5F58]"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-teal-100">
                  <GraduationCap className="h-3.5 w-3.5" /> Student Credibility
                </div>
                <div className="mt-1.5 text-lg font-bold">US F-1, UK, Canada &amp; Australia</div>
                <div className="mt-1 text-xs text-teal-50">
                  University rationale, funding &amp; career ties
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0" />
            </Link>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Link
              href={linkFor("/dashboard/start?category=job")}
              rel="nofollow"
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              <span className="inline-flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-[#1E3A8A]" />
                Job Interviews
              </span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </Link>

            <Link
              href={linkFor("/dashboard/start?category=academic")}
              rel="nofollow"
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              <span className="inline-flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-[#0F766E]" />
                Academic Panels
              </span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </Link>

            <Link
              href={linkFor("/dashboard/custom")}
              rel="nofollow"
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              <span className="inline-flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-slate-700" />
                Custom Studio
              </span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
