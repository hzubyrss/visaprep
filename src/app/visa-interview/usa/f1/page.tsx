import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, ShieldAlert } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "US F-1 Student Visa Interview Practice Simulator",
  description:
    "Practice realistic US F-1 student visa interviews covering university selection, study plan clarity, I-20 funding explanation, and post-graduation career goals.",
  alternates: { canonical: "/visa-interview/usa/f1" },
};

const FOCUS_AREAS = [
  "Academic rationale & university/course fit",
  "Comparison against other admitted universities",
  "Tuition, I-20 & multi-year funding clarity",
  "Post-graduation career plans in home market",
];

const SAMPLE_QUESTIONS = [
  "Why did you choose this U.S. university over the others that admitted you?",
  "How does this degree build directly on your previous academic or work background?",
  "Who is sponsoring your tuition and living expenses on your Form I-20?",
  "What do you plan to do in your home country immediately after graduating?",
];

const FAQS = [
  {
    q: "How long is a typical U.S. F-1 student visa interview?",
    a: "Most F-1 consular interviews last only 2 to 4 minutes. Consular officers expect concise, direct answers explaining why your program fits your goals, how your costs are funded, and what ties bring you home.",
  },
  {
    q: "Should my answers match my Form I-20 and DS-160?",
    a: "Yes. Your university name, program dates, sponsor income or scholarship figures, and academic history should align 100% cleanly with your DS-160 and Form I-20.",
  },
  {
    q: "Does VisaPrep guarantee my F-1 visa approval?",
    a: "No. VisaPrep is an independent AI voice simulator for structured communication practice. Consular officers at U.S. embassies make all visa eligibility decisions.",
  },
];

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function UsF1Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
      <SiteHeader />
      <main className="mx-auto max-w-5xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <nav className="text-xs text-slate-500">
          <Link href="/visa-interview" className="hover:underline">Visa Practice</Link> /{" "}
          <Link href="/visa-interview/usa" className="hover:underline">USA</Link> /{" "}
          <span className="text-slate-900">F-1 Student Visa</span>
        </nav>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1E3A8A]">
          🇺🇸 U.S. Academic Student Prep
        </div>

        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#0F172A]">
          US F-1 Student Visa Interview Preparation
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          Articulate why you selected your university, how your degree advances your career, and
          how tuition and living expenses on your I-20 are funded — clearly and naturally out loud.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/dashboard/start?category=visa&visa=f1"
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            Start F-1 Practice Interview <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] px-6 py-3 text-sm font-semibold text-[#0F172A] transition hover:bg-[#F8FAFC]"
          >
            Try 4 Free Credits
          </Link>
        </div>

        <div className="mt-10 grid gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7 sm:grid-cols-2">
          {FOCUS_AREAS.map((item) => (
            <div key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" />
              {item}
            </div>
          ))}
        </div>

        <section className="mt-12">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-[#0F172A]">
            <FileCheck2 className="h-5 w-5 text-[#2563EB]" />
            Common F-1 Student Visa Questions
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {SAMPLE_QUESTIONS.map((q) => (
              <div
                key={q}
                className="flex items-start gap-2.5 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-sm text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                <span>{q}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 space-y-4">
          <h2 className="text-xl font-bold text-[#0F172A]">Frequently Asked Questions</h2>
          {FAQS.map((f) => (
            <div key={f.q} className="rounded-2xl border border-[#E2E8F0] p-6">
              <h3 className="font-semibold text-[#0F172A]">{f.q}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{f.a}</p>
            </div>
          ))}
        </section>

        <div className="mt-10 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-xs leading-5 text-amber-900">
          <ShieldAlert className="h-5 w-5 shrink-0" />
          <p>
            <strong>Official Guidance Notice:</strong> Always consult{" "}
            <a
              href="https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              travel.state.gov
            </a>{" "}
            for official U.S. F-1 Student Visa rules and Form I-20 requirements. VisaPrep is an
            independent AI practice simulator.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
