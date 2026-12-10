import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, ShieldAlert } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Canada Visa Interview Preparation — Study Permit & Visitor Visa (TRV)",
  description:
    "Prepare for Canadian Study Permit, Visitor Visa (TRV), and Port-of-Entry interviews out loud with adaptive AI voice practice covering study plan coherence, finances, and home ties.",
  alternates: { canonical: "/visa-interview/canada" },
};

const FOCUS_AREAS = [
  {
    title: "Study Permit Plan & Program Fit",
    detail:
      "Explain why your Designated Learning Institution (DLI) and program match your past education and future home-country career goals.",
  },
  {
    title: "Proof of Funds & Tuition Clarity",
    detail:
      "Walk clearly through first-year tuition receipts, GIC/bank savings, sponsor income, and realistic living expense coverage in Canada.",
  },
  {
    title: "Visitor Visa (TRV) & Port-of-Entry Screening",
    detail:
      "Practice concise answers for Temporary Resident Visa (TRV) checks and CBSA border arrival questions about length of stay and return tickets.",
  },
  {
    title: "Dual-Intent & Home Ties Consistency",
    detail:
      "Communicate strong family, employment, or property obligations at home alongside full compliance with temporary stay conditions.",
  },
];

const SAMPLE_QUESTIONS = [
  "Why did you select this Canadian institution and program rather than continuing locally?",
  "How does this diploma or degree connect with your previous work or academic background?",
  "Who is sponsoring your studies in Canada, and how are your tuition and living funds structured?",
  "Where will you be staying upon arrival in Canada, and how long is your planned visit?",
  "What professional or family commitments require you to return home after completing your program or trip?",
];

const FAQS = [
  {
    q: "Does Canada conduct interviews for Study Permits or Visitor Visas?",
    a: "While many IRCC applications are decided on documents, applicants can be invited for an interview to clarify study intent, ties, or employment details—and every traveler answers live Port-of-Entry screening questions with CBSA officers upon arrival in Canada.",
  },
  {
    q: "What should I align before practicing Canada interview questions?",
    a: "Ensure your spoken answers match your submitted Letter of Acceptance (LOA), Statement of Purpose (SOP), financial proofs, travel dates, and current job or academic history without contradictions.",
  },
  {
    q: "Is VisaPrep connected with IRCC or the Government of Canada?",
    a: "No. VisaPrep is an independent AI voice simulator built strictly for personal communication rehearsal. Official eligibility decisions are made exclusively by IRCC and CBSA.",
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
    { "@type": "ListItem", position: 3, name: "Canada Visa", item: `${SITE_URL}/visa-interview/canada` },
  ],
};

export default function CanadaVisaPage() {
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
            { label: "Canada Visa" },
          ]}
          badge="IRCC Study Permit, TRV & Arrival Prep"
          title="Canada Visa & Study Permit Interview Prep"
          description="Practice articulating your Canadian Study Permit purpose, TRV travel itinerary, funding documents, and home-country ties clearly—ideal for IRCC verification calls and CBSA Port-of-Entry questioning."
          primaryCta={{ label: "Start Canada Visa Practice", href: "/dashboard/start?category=visa" }}
          secondaryCta={{ label: "Try 4 Free Credits", href: "/register" }}
          imageSrc="/hero/practice-canada-visa.jpg"
          imageAlt="Applicant preparing Canada Study Permit and Visitor TRV visa questions out loud"
          imageBadge="Study Permit & Border Prep"
          highlights={["DLI & LOA Fit", "GIC & Proof of Funds", "CBSA Arrival Ready"]}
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
            Common Canada Study Permit &amp; Visitor Questions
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
              Read our Canada Study Permit &amp; TRV Readiness Checklist
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Covers LOA alignment, sponsor funding proofs, and CBSA border arrival questions.
            </p>
          </div>
          <Link
            href="/blog/canada-study-permit-trv-interview-preparation"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
          >
            Read Canada Guide <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-xs leading-5 text-amber-900">
          <ShieldAlert className="h-5 w-5 shrink-0" />
          <p>
            <strong>Official Guidance Notice:</strong> Always consult{" "}
            <a
              href="https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              canada.ca (IRCC)
            </a>{" "}
            for official Study Permit and Visitor Visa eligibility rules. VisaPrep is an independent
            AI interview preparation simulator.
          </p>
        </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
