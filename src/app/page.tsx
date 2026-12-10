import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Globe,
  HelpCircle,
  Languages,
  Lock,
  Mic,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { CountryFlag } from "@/components/CountryFlag";
import { DynamicPricingCatalog } from "@/components/DynamicPricingCatalog";
import { HeroPracticeShowcase } from "@/components/HeroPracticeShowcase";
import { InteractiveInterviewDemo } from "@/components/InteractiveInterviewDemo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getLiveVisaPlans } from "@/lib/plans";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "VisaPrep — Practice Visa Interviews with AI Confidence",
  description:
    "Prepare for US B1/B2, F-1 Student, UK, Canada & Schengen embassy visa interviews with realistic AI voice conversations, instant feedback, and structured readiness guidance.",
  alternates: { canonical: "/" },
};

const FEATURE_CARDS = [
  {
    icon: Zap,
    title: "Realistic AI Interviews",
    detail: "Consular & embassy follow-up questions paced just like the real window.",
    accent: "text-[#2563EB] bg-[#EFF6FF]",
  },
  {
    icon: ClipboardCheck,
    title: "Instant Feedback",
    detail: "Improve clarity, timing, and factual consistency with clear rubric notes.",
    accent: "text-[#0D9488] bg-[#F0FDFA]",
  },
  {
    icon: ShieldCheck,
    title: "Common Visa Questions",
    detail: "Country and visa-specific question scenarios for B1/B2, F-1, UK, Canada & Schengen.",
    accent: "text-[#1D4ED8] bg-[#EFF6FF]",
  },
  {
    icon: Smartphone,
    title: "Practice Anywhere",
    detail: "Practice on desktop web or Android mobile with automatic account sync.",
    accent: "text-[#2563EB] bg-[#F8FAFC]",
  },
];

const HERO_TRUST_METRICS = [
  { label: "Visa Destinations", value: "6+ Regions", note: "US, UK, Canada, Schengen & more" },
  { label: "Voice Languages", value: "11 Languages", note: "English, Urdu, Hindi, Arabic & more" },
  { label: "Free Starter", value: "4 Credits", note: "Included free on Email OTP signup" },
  { label: "Readiness Rubric", value: "Instant", note: "Consistency, clarity & answer tips" },
];

const DESTINATIONS = [
  {
    flagCode: "us" as const,
    country: "United States",
    format: "Consular Oral Interview",
    visas: [
      "US B1/B2 Visitor & Business Visa",
      "F-1 Academic Student Visa",
      "J-1 Exchange Visitor Visa",
      "H-1B & L-1 Employment Interviews",
    ],
    href: "/visa-interview/usa",
    badge: "Most Popular",
  },
  {
    flagCode: "uk" as const,
    country: "United Kingdom",
    format: "UKVI Credibility Review",
    visas: [
      "Student Route Credibility Interview",
      "Standard Visitor Visa Prep",
      "CAS & Maintenance Funds Check",
    ],
    href: "/visa-interview/uk",
    badge: "Active",
  },
  {
    flagCode: "canada" as const,
    country: "Canada",
    format: "IRCC Eligibility Prep",
    visas: [
      "Study Permit Statement Defense",
      "Visitor Visa (TRV) Purpose",
      "Port-of-Entry Question Practice",
    ],
    href: "/visa-interview/canada",
    badge: "Active",
  },
  {
    flagCode: "eu" as const,
    country: "Schengen & Australia",
    format: "Embassy & Genuine Stay",
    visas: [
      "Schengen Type C Short-Stay Prep",
      "Australia Subclass 500 & 600",
      "Travel Itinerary & Return Ties",
    ],
    href: "/visa-interview/schengen",
    badge: "Multi-Region",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    num: "1",
    title: "Choose Your Visa Track",
    desc: "Pick your home country, destination embassy (US B1/B2, F-1, UK, Canada, or Schengen), and practice language in seconds.",
  },
  {
    num: "2",
    title: "Practice Live by Voice",
    desc: "Speak naturally with an AI consular interviewer that asks realistic, tailored follow-up questions.",
  },
  {
    num: "3",
    title: "Review Readiness & Improve",
    desc: "Get instant rubric feedback on factual consistency, clarity, and return ties—plus suggested upgrades.",
  },
];

const REPORT_METRICS = [
  { name: "Factual Consistency", score: 92, note: "Matches travel dates, funding & employment profile" },
  { name: "Clarity & Directness", score: 88, note: "Concise 2–3 sentence consular answers" },
  { name: "Completeness", score: 85, note: "Addresses purpose, sponsor & home-country ties" },
  { name: "Confidence & Pacing", score: 90, note: "Clear delivery under realistic timing" },
];

const SUPPORTED_DESTINATIONS_STRIP = [
  { code: "us" as const, name: "United States", href: "/visa-interview/usa" },
  { code: "uk" as const, name: "United Kingdom", href: "/visa-interview/uk" },
  { code: "canada" as const, name: "Canada", href: "/visa-interview/canada" },
  { code: "au" as const, name: "Australia", href: "/visa-interview" },
  { code: "de" as const, name: "Germany", href: "/visa-interview/schengen" },
  { code: "eu" as const, name: "Schengen Area", href: "/visa-interview/schengen" },
];

const FAQS = [
  {
    q: "Is VisaPrep affiliated with the U.S. Embassy or any government?",
    a: `No. VisaPrep is an independent educational AI practice platform at ${SITE_DOMAIN}. We do not provide immigration legal advice and never guarantee official visa decisions.`,
  },
  {
    q: "Which visa interviews can I practice on VisaPrep?",
    a: "You can rehearse US B1/B2 Visitor, US F-1 Student, UK Student Route & Standard Visitor, Canada Study Permit & TRV, Schengen Type C, and Australia Subclass 500/600 interviews.",
  },
  {
    q: "Can I practice in Urdu, Hindi, Arabic, or English?",
    a: "Yes. You can practice concepts in 11 live languages including English, Urdu, Hindi, Arabic, Punjabi, Bengali, Spanish, and French—or rehearse directly in English for official consular readiness.",
  },
  {
    q: "How do I sign in and keep credits across Web and Android?",
    a: `Sign in passwordlessly with Email OTP on ${SITE_DOMAIN} or the VisaPrep Android app—your starter credits, saved profiles, and readiness reports sync automatically.`,
  },
];

const SCHEMA_SOFTWARE = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "VisaPrep",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web, Android",
  url: SITE_URL,
  description:
    "AI-powered voice interview practice simulator focused on visa interview preparation (US B1/B2, F-1, UK, Canada, Schengen) with instant rubric feedback. Educational practice tool only; does not guarantee visa approval.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    description: "Free starter credits included upon Email OTP registration",
  },
};

const SCHEMA_FAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default async function VisaPrepHomePage() {
  const visaPlans = await getLiveVisaPlans();

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_SOFTWARE) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_FAQ) }}
      />

      {/* 1. Sticky Pill Header Focused on Visa Preparation */}
      <SiteHeader />

      <main id="main-content" className="flex-1">
        {/* 2. Strong Hero Section Focused on Visa Interview Practice */}
        <section className="relative overflow-hidden bg-[#F8FAFC] pt-10 pb-14 sm:pt-14 sm:pb-16">
          {/* Architectural SaaS Mesh + Dual Atmospheric Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: `
                radial-gradient(ellipse 68% 58% at 88% 8%, rgba(37, 99, 235, 0.14), transparent 64%),
                radial-gradient(ellipse 52% 50% at 8% 82%, rgba(13, 148, 136, 0.10), transparent 64%),
                linear-gradient(to right, rgba(148, 163, 184, 0.12) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(148, 163, 184, 0.12) 1px, transparent 1px)
              `,
              backgroundSize: "100% 100%, 100% 100%, 36px 36px, 36px 36px",
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
            }}
          />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#1D4ED8] shadow-2xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#0D9488]" />
                <span>AI Visa Interview Simulator</span>
              </div>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.15rem] lg:leading-[1.08]">
                Practice Visa Interviews with{" "}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-[#2563EB] to-[#0D9488] bg-clip-text text-transparent">
                    AI Confidence
                  </span>
                  <svg
                    viewBox="0 0 280 14"
                    fill="none"
                    className="pointer-events-none absolute -bottom-1.5 left-0 w-full text-[#0D9488]"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10.5C68 3.2 190 2.5 277 8.8"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-[#64748B] sm:text-[17px]">
                Prepare for US B1/B2, F-1 Student, UK, Canada, and Schengen embassy interviews with
                realistic AI voice conversations, instant feedback, and multi-language readiness
                coaching.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(37,99,235,0.42)] transition hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                >
                  Start Free Practice
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#watch-demos"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] shadow-2xs transition hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:bg-[#F8FAFC]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
                    <Play className="ml-0.5 h-3 w-3 fill-current" />
                  </span>
                  Watch Demo
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" />4 Free Practice Credits
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5">
                  <Lock className="h-3.5 w-3.5 text-[#2563EB]" />
                  No Credit Card Required
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5">
                  <Smartphone className="h-3.5 w-3.5 text-[#0D9488]" />
                  Web &amp; Android Sync
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HeroPracticeShowcase />
            </div>
          </div>

          {/* 3. Key Benefits / Feature Cards */}
          <div id="features" className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURE_CARDS.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.title}
                    className="group flex items-start gap-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#2563EB]/35 hover:shadow-md"
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ring-black/5 ${f.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-sm font-bold text-[#0F172A]">{f.title}</div>
                      <p className="mt-1 text-xs leading-5 text-[#64748B]">{f.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Verified Platform Snapshot Bar */}
        <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-6">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
            {HERO_TRUST_METRICS.map((item) => (
              <div key={item.label} className="text-center sm:text-left">
                <div className="text-xl font-extrabold text-[#0F172A] sm:text-2xl">{item.value}</div>
                <div className="mt-0.5 text-xs font-bold text-[#2563EB]">{item.label}</div>
                <div className="mt-0.5 text-xs text-[#64748B]">{item.note}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Visa Categories / Countries Section */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                  <Globe className="h-3.5 w-3.5" />
                  Visa Interview Categories
                </div>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
                  Prepare for Major Embassies &amp; Consulates
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  Choose your destination country and visa track to rehearse authentic questions,
                  financial clarity, and home-country ties.
                </p>
              </div>
              <Link
                href="/visa-interview"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
              >
                All visa tracks <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {DESTINATIONS.map((d) => (
                <div
                  key={d.country}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <CountryFlag country={d.flagCode} className="h-6 w-8 rounded shadow-2xs" />
                      <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB]">
                        {d.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#0F172A]">{d.country}</h3>
                    <div className="text-xs font-semibold text-[#0D9488]">{d.format}</div>
                    <ul className="mt-4 space-y-2 text-xs text-[#64748B]">
                      {d.visas.map((v) => (
                        <li key={v} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                          <span>{v}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={d.href}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                  >
                    Practice {d.country} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. How It Works (3 Simple Steps) */}
        <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Simple &amp; Fast Onboarding
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
                Get Ready in 3 Simple Steps
              </h2>
              <p className="mt-2 text-sm text-[#64748B]">
                No long forms or complex configuration — launch your personalized mock interview in
                under a minute.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-2xs"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EFF6FF] text-sm font-extrabold text-[#2563EB]">
                    {step.num}
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0F172A]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#64748B]">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Demo / Sample Practice Section */}
        <section id="watch-demos" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <InteractiveInterviewDemo showVideos />
          </div>
        </section>

        {/* 7. Multi-Language Practice & Readiness Report Preview */}
        <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-8 shadow-2xs">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0D9488]">
                  <Languages className="h-3.5 w-3.5" />
                  11 Verified Practice Languages
                </div>
                <h2 className="mt-4 text-2xl font-bold text-[#0F172A]">
                  Practice in Your Preferred Language
                </h2>
                <p className="mt-2.5 text-sm leading-6 text-[#64748B]">
                  Organize your factual story in English, Urdu, Hindi, Arabic, Punjabi, Bengali,
                  Spanish, or French—then practice crisp English delivery for realistic consular
                  pacing.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["English", "Urdu (اردو)", "Hindi", "Arabic", "Punjabi", "Bengali", "Spanish", "French"].map(
                    (lang) => (
                      <span
                        key={lang}
                        className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#0F172A]"
                      >
                        {lang}
                      </span>
                    ),
                  )}
                </div>
                <p className="mt-5 rounded-xl bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900">
                  <strong>Transparency Note:</strong> Most U.S. &amp; UK consular interviews are
                  conducted in English unless an approved interpreter is present. Practice in English
                  before test day for realistic preparation.
                </p>
              </div>

              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-8 shadow-2xs">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                  <BarChart3 className="h-3.5 w-3.5" />
                  Sample VisaPrep Feedback Rubric
                </div>
                <h2 className="mt-4 text-2xl font-bold text-[#0F172A]">
                  Get a Structured Readiness Report
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  After every interview, review clear dimension scores, risk flags, and model response
                  suggestions tailored to your answers.
                </p>

                <div className="mt-6 space-y-4">
                  {REPORT_METRICS.map((m) => (
                    <div key={m.name}>
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-[#0F172A]">{m.name}</span>
                        <span className="text-[#2563EB]">{m.score}/100</span>
                      </div>
                      <div className="mt-1.5 h-2 rounded-full bg-slate-100">
                        <div
                          className="h-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0D9488]"
                          style={{ width: `${m.score}%` }}
                        />
                      </div>
                      <div className="mt-1 text-[11px] text-[#64748B]">{m.note}</div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[11px] text-[#64748B]">
                  Illustrative rubric example shown above; actual scores are computed from your live
                  spoken responses.
                </p>
              </div>
            </div>

            {/* Clean Real Product Screenshots Strip */}
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <figure className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xs">
                <img
                  src="/media/screenshots/visaprep-setup.webp"
                  alt="VisaPrep guided country and visa setup wizard"
                  loading="lazy"
                  className="aspect-[16/10] w-full border-b border-slate-100 object-cover object-top"
                />
                <figcaption className="p-4">
                  <div className="text-sm font-bold text-[#0F172A]">1. Guided Setup Wizard</div>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Select home country, destination embassy, visa track, and language quickly.
                  </p>
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xs">
                <img
                  src="/media/screenshots/visaprep-interview-room.webp"
                  alt="VisaPrep live AI voice interview room"
                  loading="lazy"
                  className="aspect-[16/10] w-full border-b border-slate-100 object-cover object-top"
                />
                <figcaption className="p-4">
                  <div className="text-sm font-bold text-[#0F172A]">2. Live Voice Interview Room</div>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Speak directly with realistic AI visa interviewers and monitor your mic clearly.
                  </p>
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xs">
                <img
                  src="/media/screenshots/visaprep-report.webp"
                  alt="VisaPrep structured readiness feedback report"
                  loading="lazy"
                  className="aspect-[16/10] w-full border-b border-slate-100 object-cover object-top"
                />
                <figcaption className="p-4">
                  <div className="text-sm font-bold text-[#0F172A]">3. Detailed Readiness Report</div>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Review structured scores, risk flags, and one-click weak-question drills.
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 8. Trust & Supported Countries Section + Android App */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-7 text-center sm:p-10">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                <Mic className="h-3.5 w-3.5" />
                Top Study, Visitor &amp; Work Destinations
              </div>
              <h2 className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Built for Real Consular &amp; Embassy Conversations
              </h2>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {SUPPORTED_DESTINATIONS_STRIP.map((dest) => (
                  <Link
                    key={dest.name}
                    href={dest.href}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] shadow-2xs transition hover:border-[#2563EB]/40 hover:text-[#2563EB]"
                  >
                    <CountryFlag country={dest.code} className="h-3.5 w-5 rounded-[2px]" />
                    <span>{dest.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0F172A] p-7 text-white sm:flex-row sm:items-center sm:p-9">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-teal-300">
                  <Smartphone className="h-3.5 w-3.5" />
                  Android App Available
                </div>
                <h3 className="mt-2.5 text-2xl font-bold">
                  Practice Hands-Free on VisaPrep Mobile
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  Sign in with Email OTP to sync your web credits, saved visa profiles, and readiness
                  reports on Android.
                </p>
              </div>
              <Link
                href="/downloads"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0F766E]"
              >
                <Download className="h-4 w-4" />
                Get Android APK
              </Link>
            </div>
          </div>
        </section>

        {/* 9. Pricing Preview */}
        <section id="pricing" className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                Transparent Plans
              </div>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Simple Visa Interview Packages
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-[#64748B]">
                Begin with 4 free starter credits, or pick Pro or Premium when you want more mock
                sessions before your embassy appointment.
              </p>
            </div>

            <div className="mt-8">
              <DynamicPricingCatalog initialPlans={visaPlans} showPacks={false} />
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-6 py-2.5 text-sm font-semibold text-[#0F172A] transition hover:bg-slate-50"
              >
                Compare Plans &amp; Features <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 10. FAQ + Secondary Practice Tracks */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-[#0F172A]">
                <HelpCircle className="h-5 w-5 text-[#2563EB]" />
                Frequently Asked Questions
              </h2>
              <Link href="/faqs" className="text-sm font-semibold text-[#2563EB] hover:underline">
                View all FAQs &rarr;
              </Link>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {FAQS.map((f) => (
                <div
                  key={f.q}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
                >
                  <h3 className="text-sm font-bold text-[#0F172A]">{f.q}</h3>
                  <p className="mt-2 text-xs leading-5 text-[#64748B]">{f.a}</p>
                </div>
              ))}
            </div>

            {/* Subtle Secondary Practice Option Row */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white px-6 py-4 text-xs">
              <div className="flex items-center gap-2 text-[#64748B]">
                <Sparkles className="h-4 w-4 text-[#2563EB]" />
                <span>
                  Also preparing for a job or university admission panel alongside your visa?
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 font-semibold text-[#2563EB]">
                <Link href="/job-interview" className="hover:underline">
                  Job Interviews
                </Link>
                <span className="text-slate-300">&bull;</span>
                <Link href="/academic-interview" className="hover:underline">
                  Academic Panels
                </Link>
                <span className="text-slate-300">&bull;</span>
                <Link href="/other-interviews" className="hover:underline">
                  Custom Practice
                </Link>
              </div>
            </div>

            <div className="mt-10 rounded-3xl bg-[#2563EB] px-7 py-9 text-center text-white shadow-sm">
              <h2 className="text-2xl font-extrabold">
                Start Practicing Your Visa Interview Today
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm text-blue-100">
                Sign in in seconds with a 6-digit Email verification code and claim 4 free
                practice credits.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#2563EB] transition hover:bg-blue-50"
                >
                  Start Free Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Compare Plans
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Footer */}
      <SiteFooter />
    </div>
  );
}
