import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Globe,
  HelpCircle,
  Languages,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { CountryFlag } from "@/components/CountryFlag";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Visa Interview Practice: US, UK, Canada",
  description:
    "Compare AI visa interview practice tracks for US B1/B2, US F-1, UK Student Route, Canada Study & TRV, Australia, and Schengen short-stay visas.",
  path: "/visa-interview",
  image: "/hero/practice-us-b1b2.jpg",
  imageAlt: "Applicant preparing for global consular visa interviews on VisaPrepAI",
});

const DESTINATIONS = [
  {
    country: "United States (B1/B2, F-1, C1/D, Work)",
    flag: "us" as const,
    href: "/visa-interview/usa",
    secondaryHref: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Dc1-d",
    secondaryLabel: "Practice C1/D",
    badge: "Most Popular",
    format: "Brief Consular Window Oral Interview (1–3 mins)",
    visas: [
      "US B1/B2 Visitor & Business Visa",
      "US F-1 Academic Student Visa",
      "USA C1/D Crewmember & Transit Visa",
      "US J-1 Exchange & H-1B / L-1 Employment",
    ],
  },
  {
    country: "United Kingdom (Student & Visitor)",
    flag: "uk" as const,
    href: "/visa-interview/uk",
    secondaryHref: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Duk-student",
    secondaryLabel: "Practice UK",
    badge: "Active",
    format: "UKVI Credibility & Document Review",
    visas: [
      "Student Route CAS Credibility Interview",
      "Standard Visitor & Family Visit",
      "Tuition Deposit & Maintenance Math",
    ],
  },
  {
    country: "Canada (Study Permit, TRV & Border)",
    flag: "canada" as const,
    href: "/visa-interview/canada",
    secondaryHref: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Dcanada",
    secondaryLabel: "Practice Canada",
    badge: "Active",
    format: "IRCC Verification & CBSA Port-of-Entry Screening",
    visas: [
      "Study Permit SOP & DLI Rationale",
      "Temporary Resident Visitor Visa (TRV)",
      "CBSA Airport Port-of-Entry Readiness",
    ],
  },
  {
    country: "Australia (Subclass 500 & 600)",
    flag: "au" as const,
    href: "/visa-interview/australia",
    secondaryHref: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
    secondaryLabel: "Practice Australia",
    badge: "GS & Visitor",
    format: "Home Affairs Telephone Verification Calls",
    visas: [
      "Subclass 500 Genuine Student (GS) Requirement",
      "CoE Tuition, OSHC & Living Cost Verification",
      "Subclass 600 Tourist & Sponsored Family Stream",
    ],
  },
  {
    country: "Germany Visa Appointment (Embassy & VFS)",
    flag: "de" as const,
    href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Dgermany-visa-appointment",
    secondaryHref: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Dgermany-student-visa",
    secondaryLabel: "Germany D-Visa",
    badge: "New • Embassy & Chancenkarte",
    format: "German Mission Consular & Document Appointment",
    visas: [
      "Germany Visa Appointment (Business, Visit & Trade Fair)",
      "Germany National Student Visa (D-Visa, APS & Sperrkonto)",
      "Germany Opportunity Card (Chancenkarte) & EU Blue Card",
    ],
  },
  {
    country: "European Schengen (29 States)",
    flag: "eu" as const,
    href: "/visa-interview/schengen",
    secondaryHref: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
    secondaryLabel: "Practice Schengen",
    badge: "Type C Short-Stay",
    format: "Consular Verification Calls & Desk Checks",
    visas: [
      "Schengen Type C Short-Stay Tourism & Business",
      "Main-Destination Night Split & Hotel Timeline",
      "Employer Leave NOC, Invitations & Insurance",
    ],
  },
];

const COMPARISON_MATRIX = [
  {
    track: "US B1/B2 Visitor Visa",
    format: "In-person consular window",
    duration: "90 sec – 3 min",
    focus: "Travel purpose, salary/funding, 214(b) home ties",
    href: "/b1-b2-visa",
  },
  {
    track: "US F-1 Student Visa",
    format: "In-person consular window",
    duration: "2 – 4 min",
    focus: "University shortlist, curriculum fit, Form I-20 funding",
    href: "/f1-visa",
  },
  {
    track: "UK Student Route / Visitor",
    format: "Video / audio credibility call",
    duration: "10 – 20 min",
    focus: "CAS course modules, tuition deposit, living budget",
    href: "/visa-interview/uk",
  },
  {
    track: "Canada Study / TRV & CBSA",
    format: "IRCC clarification / airport desk",
    duration: "3 – 10 min",
    focus: "DLI program progression, GIC, housing & return ties",
    href: "/visa-interview/canada",
  },
  {
    track: "Australia Subclass 500 & 600",
    format: "Home Affairs verification phone call",
    duration: "5 – 15 min",
    focus: "Genuine Student (GS) logic, CoE funds & return incentives",
    href: "/visa-interview/australia",
  },
  {
    track: "USA C1/D Crewmember & Transit",
    format: "In-person consular window",
    duration: "90 sec – 3 min",
    focus: "Vessel/flight assignment, U.S. joining port, 29-day transit & home ties",
    href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Dc1-d",
  },
  {
    track: "Germany Visa Appointment",
    format: "German Embassy / Consulate appointment",
    duration: "3 – 12 min",
    focus: "Sperrkonto / Verpflichtungserklärung, APS, Chancenkarte or itinerary",
    href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Dgermany-visa-appointment",
  },
  {
    track: "Schengen Type C Short-Stay",
    format: "Consular phone / counter review",
    duration: "2 – 8 min",
    focus: "Main-destination night split, leave NOC & €30k insurance",
    href: "/visa-interview/schengen",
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
    a: "U.S. embassies conduct brief 1-to-3 minute oral consular interviews at a window for most B1/B2 and F-1 applicants. UKVI uses structured video or audio credibility interviews for Student Route checks. Canada and Schengen embassies often conduct verification phone calls alongside live CBSA border screening.",
  },
  {
    q: "Which VisaPrep destination track should I start with?",
    a: "Pick the exact destination and visa page matching your application (US B1/B2, US F-1, UK Visa, Canada Visa, or Schengen & Australia). Inside your dashboard setup wizard, tap-friendly country and category selectors customize the AI interviewer automatically.",
  },
  {
    q: "Can I rehearse in my native language before switching to English?",
    a: "Yes. VisaPrepAI supports 11 live practice languages—English, Urdu, Hindi, Arabic, Punjabi, Bengali, Spanish, French, German, Portuguese, and Mandarin Chinese—so you can organize your timeline naturally before practicing directly in English for official consular readiness.",
  },
  {
    q: "What documents should I keep consistent with my spoken practice?",
    a: "Keep key facts aligned with your DS-160 and Form I-20 (U.S.), CAS letter (UK), Letter of Acceptance & Study Plan (Canada), or travel itinerary and Employer Leave NOC (Schengen). Never enter passport numbers or bank account credentials into VisaPrep.",
  },
  {
    q: "How do I get started?",
    a: "Create a Free Account ($0) via Google or 6-digit Email OTP to launch your 1 Free 3-Minute Diagnostic Voice Round, save your preparation profile, and activate a One-Time Credit Pack ($5–$39), Starter ($19/mo), or Pro ($49/mo) plan synced across desktop and our Mobile Browser Web App (Android & iOS — No Download Needed).",
  },
  {
    q: "Is VisaPrep affiliated with any embassy or government agency?",
    a: "No. VisaPrep is strictly an independent educational AI voice simulator for communication practice and never provides legal advice or predicts official visa decisions.",
  },
];

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Visa Preparation", item: `${SITE_URL}/visa-interview` },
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

const ITEM_LIST_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "VisaPrep Consular & Embassy Interview Tracks",
  itemListElement: COMPARISON_MATRIX.map((row, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: row.track,
    url: `${SITE_URL}${row.href}`,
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ITEM_LIST_SCHEMA) }}
      />
      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        <PageHeroBanner
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa Preparation" }]}
          badge="Global Consular & Embassy Tracks"
          title="AI Visa Interview Practice Across Major Destinations"
          description="Practice natural two-way consular conversations out loud for the United States (B1/B2 & F-1), United Kingdom, Canada, and Schengen embassies—calibrated to realistic pacing and factual consistency."
          primaryCta={{
            label: "Create Free Account",
            href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
          }}
          secondaryCta={{ label: "Try Interactive Demo", href: "/demo" }}
          imageSrc="/hero/practice-us-b1b2.jpg"
          imageAlt="Applicant preparing for global consular visa interview out loud on VisaPrep"
          imageBadge="US • UK • Canada • Schengen"
          highlights={[
            "1 Free 3-Min Diagnostic",
            "Mobile Browser Web App (Android & iOS — No Download Needed)",
            "11 Live Languages",
          ]}
        />

        {/* AEO Quick Summary Banner */}
        <section className="border-b border-[#E2E8F0] bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-[#DBEAFE] bg-gradient-to-br from-[#F8FAFC] to-white p-6 sm:p-9">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#2563EB]">
                <Sparkles className="h-3.5 w-3.5" />
                Platform Overview
              </div>
              <h2 className="mt-3 text-2xl font-bold text-[#0F172A]">
                How VisaPrep Prepares Applicants for Consular &amp; Credibility Interviews
              </h2>
              <p className="mt-2.5 max-w-4xl text-sm leading-7 text-[#475569] sm:text-[15px]">
                Consular interviews rarely fail because an applicant lacks documents—they fail when
                spoken answers sound contradictory, vague, or overly rehearsed under brief time
                limits. VisaPrep uses tap-based preparation profiles (never requesting passport
                numbers) to run adaptive live voice mock interviews tailored to US B1/B2, F-1, UK,
                Canada, and Schengen standards, then computes an objective four-part readiness report.
              </p>
            </div>
          </div>
        </section>

        {/* Destination Cards Grid */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                <Globe className="h-3.5 w-3.5" />
                Choose Your Country Track
              </div>
              <h2 className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Select a Consular Guide &amp; Simulator
              </h2>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {DESTINATIONS.map((d) => (
                <div
                  key={d.country}
                  className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-7 transition hover:border-[#2563EB]/40 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <CountryFlag country={d.flag} className="h-6 w-9 rounded shadow-2xs" />
                      <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                        {d.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-[#0F172A]">{d.country}</h3>
                    <div className="mt-1 text-xs font-semibold text-[#0D9488]">{d.format}</div>
                    <ul className="mt-4 space-y-2 text-sm text-[#475569]">
                      {d.visas.map((v) => (
                        <li key={v} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                          <span>{v}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E2E8F0] pt-5">
                    <Link
                      href={d.href}
                      rel={d.href.startsWith("/register") ? "nofollow" : undefined}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1D4ED8]"
                    >
                      Explore Full Guide <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={d.secondaryHref}
                      rel={d.secondaryHref.startsWith("/register") ? "nofollow" : undefined}
                      className="inline-flex items-center rounded-full border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
                    >
                      {d.secondaryLabel}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AEO Side-by-Side Comparison Matrix */}
        <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <ClipboardCheck className="h-3.5 w-3.5" />
                Side-by-Side Format Comparison
              </div>
              <h2 className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Compare Visa Interview Styles by Destination
              </h2>
            </div>

            <div className="mt-8 overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      <th className="px-6 py-4">Visa Track</th>
                      <th className="px-4 py-4">Interview Format</th>
                      <th className="px-4 py-4">Typical Length</th>
                      <th className="px-4 py-4">Primary Assessment Focus</th>
                      <th className="px-4 py-4">Guide</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0] text-xs sm:text-sm">
                    {COMPARISON_MATRIX.map((row) => (
                      <tr key={row.track} className="hover:bg-[#F8FAFC]/70">
                        <td className="px-6 py-4 font-bold text-[#0F172A]">{row.track}</td>
                        <td className="px-4 py-4 text-[#475569]">{row.format}</td>
                        <td className="px-4 py-4 font-semibold text-[#0D9488]">{row.duration}</td>
                        <td className="px-4 py-4 text-[#475569]">{row.focus}</td>
                        <td className="px-4 py-4">
                          <Link
                            href={row.href}
                            rel={row.href.startsWith("/register") ? "nofollow" : undefined}
                            className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline"
                          >
                            Open <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Rubric + Languages */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                  <BarChart3 className="h-3.5 w-3.5" />
                  Objective Feedback System
                </div>
                <h2 className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl">
                  Four Metrics Scored After Every Practice Interview
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#0F172A]">
                <Languages className="h-4 w-4 text-[#2563EB]" />
                11 Live Languages Supported
              </div>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {EVALUATION_RUBRIC.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
                >
                  <h3 className="text-base font-bold text-[#0F172A]">{item.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-[#64748B]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs + Conversion CTA */}
        <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-[#0F172A]">
              <HelpCircle className="h-5 w-5 text-[#2563EB]" />
              Visa Interview Preparation FAQs
            </h2>

            <div className="mt-6 space-y-4">
              {FAQS.map((faq) => (
                <article
                  key={faq.q}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xs"
                >
                  <h3 className="text-base font-bold text-[#0F172A]">{faq.q}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">{faq.a}</p>
                </article>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-[#DBEAFE] bg-white p-6">
              <h3 className="text-base font-bold text-[#0F172A]">
                In-Depth Editorial Visa Interview Guides
              </h3>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2 text-sm">
                <Link
                  href="/blog/us-b1-b2-visa-interview-questions-and-sample-answers"
                  className="font-semibold text-[#2563EB] hover:underline"
                >
                  US B1/B2 Visa Interview Questions &amp; Sample Answers &rarr;
                </Link>
                <Link
                  href="/blog/us-f1-student-visa-interview-complete-guide"
                  className="font-semibold text-[#2563EB] hover:underline"
                >
                  US F-1 Student Visa Complete Interview Guide &rarr;
                </Link>
                <Link
                  href="/blog/uk-student-route-credibility-interview-guide"
                  className="font-semibold text-[#2563EB] hover:underline"
                >
                  UK Student Route Credibility Interview Guide &rarr;
                </Link>
                <Link
                  href="/blog/canada-study-permit-trv-interview-preparation"
                  className="font-semibold text-[#2563EB] hover:underline"
                >
                  Canada Study Permit &amp; TRV Preparation Checklist &rarr;
                </Link>
              </div>
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-xs leading-5 text-amber-950">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <strong>Independent Educational Disclaimer:</strong> VisaPrep is an independent AI
                voice preparation tool and is not affiliated with the U.S. Embassy, UKVI, IRCC,
                CBSA, or any government body. We never provide immigration legal advice or guarantee
                official visa approval.
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
