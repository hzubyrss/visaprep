import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, ShieldAlert } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "UK Visa Interview Preparation — Student Route & Standard Visitor",
  description:
    "Practice UK Student Route credibility interviews and Standard Visitor visa questions out loud with realistic AI voice feedback on course logic, finances, and genuine intent.",
  alternates: { canonical: "/visa-interview/uk" },
};

const FOCUS_AREAS = [
  {
    title: "Genuine Student & Course Knowledge",
    detail:
      "Explain why you chose your UK university modules, course structure, and how the degree fits your academic progression without sounding memorized.",
  },
  {
    title: "CAS, Tuition & Maintenance Funds",
    detail:
      "Articulate your Confirmation of Acceptance for Studies (CAS), sponsor source, scholarship letters, and maintenance budget accurately.",
  },
  {
    title: "Standard Visitor & Business Purpose",
    detail:
      "Clarify exact UK travel itinerary, accommodation details, employer leave approval, and strong home-country return commitments.",
  },
  {
    title: "Concise Directness Under Time Limits",
    detail:
      "Practice clear 2-to-3 sentence answers for UKVI credibility interview follow-ups with structured rubric scoring after every turn.",
  },
];

const SAMPLE_QUESTIONS = [
  "Why did you choose this specific UK university and course instead of studying in your home country?",
  "Can you walk me through the core modules in your degree and what career role you plan afterward?",
  "Who is funding your UK tuition and living costs, and how are those savings held?",
  "What is the exact duration of your visit to the United Kingdom, and where will you stay?",
  "What employment, family, or academic ties ensure you will return home after your stay?",
];

const FAQS = [
  {
    q: "Who is asked to take a UK visa credibility interview?",
    a: "UK Visas and Immigration (UKVI) may conduct a credibility interview for Student Route applicants—or ask clarifying questions for certain Visitor and work applications—to confirm genuine study intent, academic understanding, and financial readiness.",
  },
  {
    q: "What matters most in a UK Student Route credibility check?",
    a: "Interviewers look for authentic understanding of your university syllabus, tuition and living costs, realistic accommodation plans, English readiness, and logical career alignment—not scripted textbook answers.",
  },
  {
    q: "Does practicing with VisaPrep guarantee UKVI approval?",
    a: "No. VisaPrep is an independent voice preparation tool that helps you organize truthful facts and speak clearly under interview pressure. All visa decisions rest solely with UKVI.",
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

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Visa Practice", item: `${SITE_URL}/visa-interview` },
    { "@type": "ListItem", position: 3, name: "UK Visa", item: `${SITE_URL}/visa-interview/uk` },
  ],
};

export default function UkVisaPage() {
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
            { label: "United Kingdom Visa" },
          ]}
          badge="UKVI Credibility & Visitor Prep"
          title="UK Visa Interview Preparation"
          description="Rehearse UK Student Route credibility checks and Standard Visitor interviews out loud. Explain your university choice, CAS details, funding breakdown, and return ties calmly before speaking with a caseworker."
          primaryCta={{ label: "Start UK Visa Practice", href: "/dashboard/start?category=visa" }}
          secondaryCta={{ label: "Try 4 Free Credits", href: "/register" }}
          imageSrc="/hero/practice-uk-visa.jpg"
          imageAlt="Applicant in navy blazer preparing UK Student Route credibility visa interview"
          imageBadge="Student Route & Visitor Prep"
          highlights={["CAS & Modules", "Maintenance Funds", "Genuine Intent"]}
        />

        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">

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
            Common UK Visa Credibility Questions to Practice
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

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-6">
          <div>
            <div className="text-sm font-bold text-[#0F172A]">
              Read our UK Student Route Credibility Guide
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Checklist of course knowledge, CAS accuracy, and maintenance fund explanations.
            </p>
          </div>
          <Link
            href="/blog/uk-student-route-credibility-interview-guide"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
          >
            Read UKVI Guide <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-xs leading-5 text-amber-900">
          <ShieldAlert className="h-5 w-5 shrink-0" />
          <p>
            <strong>Official Guidance Notice:</strong> Always verify current UK Student Route and
            Standard Visitor requirements at{" "}
            <a
              href="https://www.gov.uk/browse/visas-immigration"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              gov.uk/browse/visas-immigration
            </a>
            . VisaPrep is an independent AI educational practice simulator and is not affiliated
            with UKVI or the British government.
          </p>
        </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
