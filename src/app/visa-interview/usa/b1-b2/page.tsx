import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "US B1/B2 Visitor Visa Interview Practice Simulator",
  description:
    "Practice realistic US B1/B2 visitor visa interviews by voice. Get factual consistency checks against your trip profile and evidence-backed preparation feedback.",
  alternates: { canonical: "/visa-interview/usa/b1-b2" },
};

const SAMPLE_TOPICS = [
  "Primary travel purpose & itinerary dates",
  "Occupation, employer tenure & approved leave",
  "Trip funding & realistic budget alignment",
  "Home-country commitments & return obligations",
  "U.S. contacts, relatives & accommodation details",
  "Prior international travel & previous visa history",
];

const FAQS = [
  {
    q: "Does VisaPrep predict whether my B1/B2 visa will be approved?",
    a: "No. VisaPrep strictly avoids predicting official visa decisions. Instead, it scores preparation readiness: clarity, completeness, concise communication, and factual consistency with your profile.",
  },
  {
    q: "How does the AI interviewer adapt to my trip?",
    a: "Before starting, you complete an encrypted B1/B2 preparation profile (purpose, cities, duration, employment, funding — never passport numbers). The AI asks realistic follow-ups grounded in your actual answers.",
  },
];

export default function UsB1B2Page() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SiteHeader />
      <main className="mx-auto max-w-5xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <nav className="text-xs text-slate-500">
          <Link href="/visa-interview" className="hover:underline">Visa Practice</Link> /{" "}
          <Link href="/visa-interview/usa" className="hover:underline">USA</Link> /{" "}
          <span className="text-slate-900">B1/B2 Visitor Visa</span>
        </nav>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
          US B1/B2 Visitor Visa Interview Simulator
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          Rehearse a natural, concise U.S. B1/B2 visitor visa conversation by voice. Our simulated
          interviewer probes vague responses, checks factual alignment against your trip details,
          and delivers an evidence-backed preparation report after every session.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/dashboard/start?category=visa&visa=b1-b2"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Start B1/B2 Voice Practice <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/demo"
            className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Try Free Demo First
          </Link>
        </div>

        <section className="mt-14 rounded-2xl border border-slate-200 p-8">
          <h2 className="text-xl font-bold text-slate-900">Core Topics Covered</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {SAMPLE_TOPICS.map((t) => (
              <div key={t} className="flex items-center gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                {t}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
          {FAQS.map((f) => (
            <div key={f.q} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-900">{f.q}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{f.a}</p>
            </div>
          ))}
        </section>

        <div className="mt-10 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-xs leading-5 text-amber-900">
          <ShieldAlert className="h-5 w-5 shrink-0" />
          <p>
            <strong>Official Information Notice:</strong> Always consult{" "}
            <a
              href="https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              travel.state.gov
            </a>{" "}
            for official U.S. visitor visa eligibility and application requirements. VisaPrep is an
            independent educational practice simulator.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
