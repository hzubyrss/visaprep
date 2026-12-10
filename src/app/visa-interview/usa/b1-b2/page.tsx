import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, ShieldAlert } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "US B1/B2 Visitor Visa Interview Practice Simulator",
  description:
    "Practice realistic US B1/B2 visitor and business visa interviews by voice. Get factual consistency checks against your trip profile and evidence-backed preparation feedback.",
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

const SAMPLE_QUESTIONS = [
  "What is the specific purpose of your visit to the United States, and which cities will you visit?",
  "What do you currently do for a living, and how long have you been with your employer or business?",
  "Who is funding your flights, hotel stay, and expenses during this trip?",
  "How long do you intend to stay, and when are you scheduled back at work or school?",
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
  {
    q: "How long should my answers be in a real B1/B2 interview?",
    a: "Aim for 2 to 3 crisp, direct sentences per answer (about 10 to 20 seconds). Wait calmly for the consular officer to ask any follow-up.",
  },
];

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Visa Practice", item: `${SITE_URL}/visa-interview` },
    { "@type": "ListItem", position: 3, name: "USA", item: `${SITE_URL}/visa-interview/usa` },
    {
      "@type": "ListItem",
      position: 4,
      name: "B1/B2 Visitor Visa",
      item: `${SITE_URL}/visa-interview/usa/b1-b2`,
    },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function UsB1B2Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <SiteHeader />

      <main id="main-content" className="flex-1">
        <PageHeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Visa Practice", href: "/visa-interview" },
            { label: "USA", href: "/visa-interview/usa" },
            { label: "B1/B2 Visitor Visa" },
          ]}
          badge="US Business & Tourism Visitor Track"
          title="US B1/B2 Visitor Visa Interview Simulator"
          description="Rehearse a natural, concise U.S. B1/B2 visitor visa conversation by voice. Our simulated interviewer probes vague responses, checks factual alignment against your trip details, and delivers a structured preparation report."
          primaryCta={{
            label: "Start B1/B2 Voice Practice",
            href: "/dashboard/start?category=visa&visa=b1-b2",
          }}
          secondaryCta={{ label: "Try Free Demo First", href: "/demo" }}
          imageSrc="/hero/practice-us-b1b2.jpg"
          imageAlt="Applicant practicing US B1/B2 business and tourist visa answers online"
          imageBadge="B1/B2 Consular Questioning"
          highlights={["Purpose & Itinerary", "Sponsor Clarity", "Home-Country Ties"]}
        />

        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <section className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-8">
            <h2 className="text-xl font-bold text-[#0F172A]">Core B1/B2 Topics Covered</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {SAMPLE_TOPICS.map((t) => (
                <div key={t} className="flex items-center gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" />
                  {t}
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-[#0F172A]">
              <FileCheck2 className="h-5 w-5 text-[#2563EB]" />
              Common B1/B2 Consular Questions to Practice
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

          <section className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-6">
              <div className="text-xs font-bold uppercase tracking-wider text-rose-700">
                Vague Reply to Avoid
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                &ldquo;I want to see New York and visit some business contacts next month if possible.&rdquo;
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Specific, Consistent Reply
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                &ldquo;I am attending a 5-day fintech conference in Chicago from October 12 to 16. My
                employer covers my travel, and I return to my role on October 19.&rdquo;
              </p>
            </div>
          </section>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-6">
            <div>
              <div className="text-sm font-bold text-[#0F172A]">
                Want deeper B1/B2 examples before starting?
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Read our step-by-step US B1/B2 Interview Question &amp; Answer Guide.
              </p>
            </div>
            <Link
              href="/blog/us-b1-b2-visa-interview-questions-and-sample-answers"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
            >
              Read Full B1/B2 Guide <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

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
              <strong>Official Information Notice:</strong> Always consult{" "}
              <a
                href="https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                travel.state.gov
              </a>{" "}
              for official U.S. visitor visa eligibility and application requirements. VisaPrep is
              an independent educational practice simulator.
            </p>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
