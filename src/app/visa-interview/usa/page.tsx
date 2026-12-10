import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "US Visa Interview Preparation — B1/B2, F-1, J-1 & Employment",
  description:
    "Prepare for your U.S. Embassy consular interview with realistic two-way AI voice simulations, profile consistency checks, DS-160 alignment, and structured feedback.",
  alternates: { canonical: "/visa-interview/usa" },
};

const US_VISAS = [
  {
    code: "B1/B2",
    title: "US B1/B2 Visitor Visa Interview",
    desc: "Business meetings, conferences, tourism, and family visits. Focuses on concise travel purpose, itinerary specificity, funding clarity, and home-country ties.",
    href: "/visa-interview/usa/b1-b2",
  },
  {
    code: "F-1",
    title: "US F-1 Student Visa Interview",
    desc: "University admissions, Form I-20 academic plan coherence, tuition funding, and post-graduation home-market career goals.",
    href: "/visa-interview/usa/f1",
  },
  {
    code: "J-1",
    title: "US J-1 Exchange Visitor Visa",
    desc: "Cultural and educational exchange objectives, program sponsor clarity, DS-2019 details, and home return obligations.",
    href: "/dashboard/start?category=visa",
  },
  {
    code: "H-1B / L-1",
    title: "US Employment & Petition Visas",
    desc: "Specialty occupation duties, employer details, credentials, and factual alignment with approved petition summaries.",
    href: "/dashboard/start?category=visa",
  },
];

const CONSULAR_PILLARS = [
  "Keep oral answers factual and concise (2 to 3 clear sentences per prompt).",
  "Match every travel date, university name, sponsor, and employer role with your DS-160.",
  "Communicate concrete home-country commitments—job tenure, study enrollment, or family ties.",
  "Respond directly to the officer's follow-up instead of delivering memorized speeches.",
];

const FAQS = [
  {
    q: "Why are U.S. embassy interviews typically only 1 to 3 minutes?",
    a: "Consular officers review dozens of applicants per morning and already hold your electronic DS-160. Live questioning focuses on verifying intent, ties, and credibility quickly.",
  },
  {
    q: "What should I avoid saying during a U.S. consular interview?",
    a: "Avoid vague statements ('maybe visit some friends'), contradicting dates or funding figures on your DS-160, or reciting overly rehearsed scripts.",
  },
  {
    q: "Does VisaPrep guarantee U.S. visa approval?",
    a: "No. All U.S. visa eligibility decisions are made solely by Department of State consular officers.",
  },
];

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Visa Practice", item: `${SITE_URL}/visa-interview` },
    { "@type": "ListItem", position: 3, name: "USA Visas", item: `${SITE_URL}/visa-interview/usa` },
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

export default function UsaVisaPage() {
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
            { label: "United States" },
          ]}
          badge="United States Consular Preparation"
          title="US Visa Interview Preparation — B1/B2, F-1 & J-1 Tracks"
          description="U.S. consular interviews are brisk, direct, and centered on clarity and consistency. Rehearse speaking calmly out loud so you explain your trip, university study plan, or role naturally."
          primaryCta={{ label: "Start US Visa Practice", href: "/register" }}
          secondaryCta={{ label: "US B1/B2 Simulator", href: "/visa-interview/usa/b1-b2" }}
          imageSrc="/hero/practice-us-b1b2.jpg"
          imageAlt="Applicant speaking clearly during US embassy visa interview rehearsal"
          imageBadge="US Consular Interview Track"
          highlights={["DS-160 Alignment", "B1/B2 & F-1 Ready", "Concise Pacing"]}
        />

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#0F172A]">Select a U.S. Visa Category</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {US_VISAS.map((v) => (
              <div
                key={v.code}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] p-6 transition hover:border-[#2563EB]/40 hover:shadow-sm"
              >
                <div>
                  <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1E3A8A]">
                    {v.code}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#0F172A]">{v.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{v.desc}</p>
                </div>
                <Link
                  href={v.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  Open {v.code} Preparation <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold text-[#0F172A]">
              Key Principles for U.S. Embassy Questioning
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {CONSULAR_PILLARS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-2xl border border-[#E2E8F0] bg-white p-5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#0F172A]">Frequently Asked Questions</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border border-[#E2E8F0] p-6">
                <h3 className="text-sm font-bold text-[#0F172A]">{f.q}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-xs leading-5 text-amber-900">
            <ShieldAlert className="h-5 w-5 shrink-0" />
            <p>
              <strong>Official Information Notice:</strong> Review official U.S. nonimmigrant visa
              guidance at{" "}
              <a
                href="https://travel.state.gov/content/travel/en/us-visas.html"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                travel.state.gov
              </a>
              . VisaPrep is an independent practice simulator.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
