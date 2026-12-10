import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, ShieldAlert } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "US F-1 Student Visa Interview Practice Simulator",
  description:
    "Practice realistic US F-1 student visa interviews covering university selection, study plan clarity, I-20 funding explanation, and post-graduation career goals.",
  alternates: { canonical: "/visa-interview/usa/f1" },
};

const FOCUS_AREAS = [
  "Academic rationale & university/course fit",
  "Comparison against other admitted universities",
  "Tuition, Form I-20 & multi-year funding clarity",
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
    a: "Yes. Your university name, program dates, sponsor income or scholarship figures, and academic history should align cleanly with your DS-160 and Form I-20.",
  },
  {
    q: "Does VisaPrep guarantee my F-1 visa approval?",
    a: "No. VisaPrep is an independent AI voice simulator for structured communication practice. Consular officers at U.S. embassies make all visa eligibility decisions.",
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
      name: "F-1 Student Visa",
      item: `${SITE_URL}/visa-interview/usa/f1`,
    },
  ],
};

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
      <SiteHeader />

      <main id="main-content" className="flex-1">
        <PageHeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Visa Practice", href: "/visa-interview" },
            { label: "USA", href: "/visa-interview/usa" },
            { label: "F-1 Student Visa" },
          ]}
          badge="U.S. Academic Student Track"
          title="US F-1 Student Visa Interview Preparation"
          description="Articulate why you selected your university, how your degree advances your academic background, and how tuition and living costs on your Form I-20 are funded — clearly and naturally out loud."
          primaryCta={{
            label: "Start F-1 Practice Interview",
            href: "/dashboard/start?category=visa&visa=f1",
          }}
          secondaryCta={{ label: "Try 4 Free Credits", href: "/register" }}
          imageSrc="/hero/practice-f1-student.jpg"
          imageAlt="University applicant preparing US F-1 student visa answers out loud on a laptop"
          imageBadge="Form I-20 & Funding Prep"
          highlights={["University Rationale", "I-20 Sponsorship", "Home Return Ties"]}
        />

        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-3 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-7 sm:grid-cols-2">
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

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-6">
            <div>
              <div className="text-sm font-bold text-[#0F172A]">
                Read our complete F-1 Student Visa study plan &amp; I-20 funding article
              </div>
              <p className="mt-1 text-xs text-slate-600">
                See sample vague vs specific sponsor explanations before your session.
              </p>
            </div>
            <Link
              href="/blog/us-f1-student-visa-interview-complete-guide"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
            >
              Read F-1 Study Guide <ArrowRight className="h-4 w-4" />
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
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
