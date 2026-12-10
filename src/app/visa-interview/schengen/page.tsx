import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, ShieldAlert } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Schengen & Australia Visa Interview Preparation — Short-Stay & Student Prep",
  description:
    "Prepare for Schengen Type C short-stay, Australia Subclass 600/500, and embassy verification questions with clear travel itinerary, funding, and genuine temporary entrant rehearsal.",
  alternates: { canonical: "/visa-interview/schengen" },
};

const FOCUS_AREAS = [
  {
    title: "Schengen Type C Itinerary Alignment",
    detail:
      "Explain multi-country entry order, hotel reservations, return flights, and day-by-day business or tourism schedules cleanly.",
  },
  {
    title: "Genuine Temporary Entrant (GTE) Logic",
    detail:
      "Articulate your employment leave, business ownership, or family ties for European embassies and Australian Subclass 600/500 reviews.",
  },
  {
    title: "Funding, Bank Statements & Sponsorship",
    detail:
      "Summarize your personal savings, monthly income, employer sponsorship letter, or invitation letter without contradicting submitted documents.",
  },
  {
    title: "Calm Spoken Delivery in Embassy Calls",
    detail:
      "Handle unexpected verification phone calls or VFS/embassy desk questions calmly without sounding vague or contradictory.",
  },
];

const SAMPLE_QUESTIONS = [
  "Which Schengen country is your main destination, and how many nights will you stay in each country?",
  "How is your travel funded, and what is your current monthly income or business role at home?",
  "Why are you traveling on these specific dates, and when are you expected back at work or university?",
  "Do you have prior travel history in Europe, the UK, North America, or Australia?",
];

const FAQS = [
  {
    q: "Do Schengen embassies conduct in-person or phone interviews?",
    a: "While many Schengen Type C decisions rely on biometric submission and verified itinerary documents, consular officers can call or request an in-person interview to clarify travel purpose, sponsorship, or return ties.",
  },
  {
    q: "Does VisaPrep help align my answers with my visa file?",
    a: "Yes. Practicing out loud ensures your spoken dates, host details, employer leave, and financial figures match your submitted application forms cleanly.",
  },
  {
    q: "Is VisaPrep affiliated with any Schengen member embassy or the European Union?",
    a: "No. VisaPrep is an independent educational AI voice simulator for personal interview readiness and is not affiliated with any embassy or government agency.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Visa Practice", item: `${SITE_URL}/visa-interview` },
    { "@type": "ListItem", position: 3, name: "Schengen & Australia", item: `${SITE_URL}/visa-interview/schengen` },
  ],
};

export default function SchengenVisaPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <SiteHeader />

      <main id="main-content" className="mx-auto max-w-5xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <nav className="text-xs text-slate-500">
          <Link href="/visa-interview" className="hover:underline">
            Visa Practice
          </Link>{" "}
          / <span className="text-slate-900">Schengen &amp; Australia</span>
        </nav>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1E3A8A]">
          🇪🇺 Schengen Type C &amp; International Short-Stay Prep
        </div>

        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#0F172A]">
          Schengen &amp; Australia Visa Interview Preparation
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          Rehearse clear spoken explanations for Schengen Type C short-stay business or tourism
          trips and Australian genuine-stay checks—aligning itinerary, sponsorship, and return ties.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/dashboard/start?category=visa"
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            Start Visa Practice <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] px-6 py-3 text-sm font-semibold text-[#0F172A] transition hover:bg-[#F8FAFC]"
          >
            Try 4 Free Credits
          </Link>
        </div>

        <section className="mt-12 grid gap-4 sm:grid-cols-2">
          {FOCUS_AREAS.map((area) => (
            <div key={area.title} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#0D9488]" />
                <div>
                  <h2 className="text-base font-bold text-[#0F172A]">{area.title}</h2>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{area.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-12">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-[#0F172A]">
            <FileCheck2 className="h-5 w-5 text-[#2563EB]" />
            Common Schengen &amp; Embassy Verification Prompts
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
            <strong>Official Guidance Notice:</strong> Consult the European Commission{" "}
            <a
              href="https://home-affairs.ec.europa.eu/policies/schengen/visa-policy_en"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              Schengen Visa Policy portal
            </a>{" "}
            and your destination embassy checklist for current document requirements.
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
