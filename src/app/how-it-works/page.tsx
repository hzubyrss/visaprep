import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "How It Works — Real-Time AI Voice Interview Simulation",
  description:
    "Learn how VisaPrep conducts realistic voice interviews with adaptive follow-up questions and structured rubric assessments.",
  alternates: { canonical: "/how-it-works" },
};

const STEPS = [
  {
    num: "01",
    title: "Select Your Track & Complete Your Profile",
    desc: "Choose Visa Interview Preparation (e.g. US B1/B2, US F-1, UK, Canada) or Job Interview Preparation across 10 career fields — or paste any custom job description. Complete a concise preparation questionnaire stored encrypted at rest.",
  },
  {
    num: "02",
    title: "Choose Difficulty, Duration & Test Audio",
    desc: "Pick Beginner (with coaching hints), Realistic, Advanced, or Focused Practice. Test your microphone and speakers, confirm explicit consent preferences, and enter a distraction-free interview room.",
  },
  {
    num: "03",
    title: "Converse Naturally with Adaptive AI Voice",
    desc: "Speak naturally over low-latency bidirectional audio powered by Gemini Live. The AI listens, understands context, cross-checks your profile, supports natural interruption, and asks relevant follow-up questions.",
  },
  {
    num: "04",
    title: "Review Evidence-Backed Reports & Repeat Weak Questions",
    desc: "Receive a structured report tailored to your category rubric: dimension breakdown charts, question-by-question feedback citing your actual answers, stronger answer structures, full transcript, and one-click repeat drills.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="mx-auto max-w-5xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Platform Workflow
          </div>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
            How VisaPrep Prepares You for Real Spoken Interviews
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Designed from day one around one reusable interview engine with strict privacy
            guardrails, verified audio streaming, and transparent category-specific rubrics.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {STEPS.map((s) => (
            <div key={s.num} className="rounded-2xl border border-slate-200 p-7">
              <div className="text-sm font-bold text-blue-600">{s.num}</div>
              <h2 className="mt-2 text-lg font-bold text-slate-900">{s.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
          <h2 className="text-xl font-bold text-slate-900">Experience it in 60 seconds</h2>
          <p className="mt-2 text-sm text-slate-600">
            Try our interactive demo account or register free with 4 complimentary practice credits.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/demo" className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
              Try Free Demo
            </Link>
            <Link href="/register" className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50">
              Sign Up Free
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
