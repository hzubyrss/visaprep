import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe, ShieldAlert } from "lucide-react";
import { CountryFlag } from "@/components/CountryFlag";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visa Interview Practice — US B1/B2, F-1, UK, Canada & Schengen",
  description:
    "Practice realistic visa interviews out loud with an adaptive AI interviewer across US B1/B2, US F-1, UK Student Route, Canada Study Permit & TRV, and Schengen destinations.",
  alternates: { canonical: "/visa-interview" },
};

const DESTINATIONS = [
  {
    country: "United States",
    flag: "us" as const,
    href: "/visa-interview/usa",
    badge: "Most Popular",
    format: "Consular Oral Interview",
    visas: [
      "B1/B2 Visitor & Business Visa",
      "F-1 Academic Student Visa",
      "J-1 Exchange Visitor",
      "H-1B / L-1 Employment",
    ],
  },
  {
    country: "United Kingdom",
    flag: "uk" as const,
    href: "/visa-interview/uk",
    badge: "Active",
    format: "UKVI Credibility & Document Review",
    visas: [
      "Student Route Credibility Interview",
      "Standard Visitor Eligibility",
      "CAS & Course Knowledge Checks",
    ],
  },
  {
    country: "Canada",
    flag: "canada" as const,
    href: "/visa-interview/canada",
    badge: "Active",
    format: "IRCC Eligibility & Border Screening",
    visas: [
      "Study Permit Statement & LOA Prep",
      "Visitor Visa (TRV) Purpose & Funds",
      "CBSA Port-of-Entry Questions",
    ],
  },
  {
    country: "Schengen & Australia",
    flag: "eu" as const,
    href: "/visa-interview/schengen",
    badge: "Multi-Region",
    format: "Short-Stay & Genuine Intent Prep",
    visas: [
      "Schengen Type C Business & Tourism",
      "Australia Subclass 600 & 500 Prep",
      "Embassy Itinerary & Funding Alignment",
    ],
  },
];

const EVALUATION_RUBRIC = [
  {
    title: "Factual Consistency",
    desc: "Checks whether spoken travel dates, university details, sponsors, and employer history stay aligned with your submitted profile.",
  },
  {
    title: "Concise Directness",
    desc: "Helps you deliver clear 2-to-3 sentence answers instead of nervous preambles or contradictory side stories.",
  },
  {
    title: "Completeness Under Follow-Ups",
    desc: "Tests how smoothly you answer follow-up questions about funding breakdown, itinerary, or home-country obligations.",
  },
  {
    title: "Calm Spoken Delivery",
    desc: "Live voice turn-taking replicates realistic embassy pacing so you stay composed under brief conversational time limits.",
  },
];

const FAQS = [
  {
    q: "How do visa interview formats differ between the US, UK, Canada, and Europe?",
    a: "U.S. embassies conduct brief, direct oral consular interviews for most B1/B2 and F-1 applicants. UKVI often uses structured Student Route credibility interviews over video/audio. Canada and Schengen embassies focus heavily on aligned documents alongside clarification calls and live border arrival questioning.",
  },
  {
    q: "Can I rehearse in my native language before switching to English?",
    a: "Yes. VisaPrep supports 11 languages so you can organize your timeline and reasoning naturally, then switch to English for official embassy practice.",
  },
  {
    q: "Is VisaPrep affiliated with any embassy or government?",
    a: "No. VisaPrep is strictly an independent AI communication simulator for educational practice and never predicts official visa outcomes.",
  },
];

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Visa Practice", item: `${SITE_URL}/visa-interview` },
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

export default function VisaInterviewHubPage() {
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
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa Practice" }]}
          badge="Global Embassy & Border Interview Simulator"
          title="Realistic AI Visa Interview Practice Across Top Destinations"
          description="Every country assesses applicants differently—from 2-minute U.S. consular window questions to UKVI credibility calls and Canadian Port-of-Entry screening. Rehearse your factual story out loud before appointment day."
          primaryCta={{ label: "Start Free Visa Practice", href: "/register" }}
          secondaryCta={{ label: "Try Interactive Demo", href: "/demo" }}
          imageSrc="/hero/practice-us-b1b2.jpg"
          imageAlt="Applicant rehearsing a global visa interview out loud using VisaPrep voice simulator"
          imageBadge="Live Adaptive Voice Simulator"
          highlights={["US B1/B2 & F-1", "UKVI & Canada", "Schengen Type C"]}
        />

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                <Globe className="h-3.5 w-3.5" />
                Destination Tracks
              </div>
              <h2 className="mt-1.5 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Choose Your Visa Country &amp; Category
              </h2>
            </div>
            <Link href="/blog" className="text-sm font-semibold text-[#2563EB] hover:underline">
              Read Visa Preparation Guides &rarr;
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {DESTINATIONS.map((d) => (
              <div
                key={d.country}
                className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-2xs transition hover:border-[#2563EB]/35 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <CountryFlag country={d.flag} className="h-4 w-6" />
                      <h3 className="text-xl font-bold text-[#0F172A]">{d.country}</h3>
                    </div>
                    <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1E3A8A]">
                      {d.badge}
                    </span>
                  </div>
                  <div className="mt-2 text-xs font-semibold text-[#0D9488]">{d.format}</div>
                  <ul className="mt-4 space-y-2 text-sm text-slate-600">
                    {d.visas.map((v) => (
                      <li key={v} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2563EB]" />
                        <span>{v}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={d.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:underline"
                >
                  Explore {d.country} Preparation <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold text-[#0F172A]">
              What Every Visa Simulation Evaluates
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              After each voice practice run, your readiness report grades four practical
              communication dimensions without predicting embassy decisions.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {EVALUATION_RUBRIC.map((item) => (
                <div key={item.title} className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                  <h3 className="text-sm font-bold text-[#0F172A]">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600">{item.desc}</p>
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
              <strong>Independent Educational Simulator:</strong> VisaPrep prepares applicants for
              clearer spoken interviews. We are not affiliated with any government embassy or
              consulate and never provide legal immigration advice.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
