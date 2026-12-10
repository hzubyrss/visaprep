import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Download,
  GraduationCap,
  HelpCircle,
  Languages,
  Lock,
  MessageSquare,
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
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getLiveVisaPlans } from "@/lib/plans";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "VisaPrep — Practice Visa & Career Interviews with AI Confidence",
  description:
    "Prepare for US B1/B2, F-1, UK, Canada & Schengen visa interviews, job interviews, and university admissions with realistic AI conversations, instant feedback, and structured guidance.",
  alternates: { canonical: "/" },
};

const FEATURE_CARDS = [
  {
    icon: Zap,
    title: "Realistic AI Interviews",
    detail: "Get follow-up questions paced just like a real interview.",
    accent: "text-[#2563EB] bg-[#EFF6FF]",
  },
  {
    icon: ClipboardCheck,
    title: "Instant Feedback",
    detail: "Improve clarity and consistency with clear rubric notes.",
    accent: "text-[#0D9488] bg-[#F0FDFA]",
  },
  {
    icon: ShieldCheck,
    title: "Common Questions",
    detail: "Country and visa-specific question banks tailored to you.",
    accent: "text-[#1E3A8A] bg-[#EFF6FF]",
  },
  {
    icon: Smartphone,
    title: "Practice Anywhere",
    detail: "Synchronized web browser and Android mobile access.",
    accent: "text-[#2563EB] bg-[#F8FAFC]",
  },
];

const DESTINATIONS = [
  {
    flag: "🇺🇸",
    country: "United States",
    format: "Consular Oral Interview",
    visas: ["B1/B2 Visitor & Tourism", "F-1 Academic Student", "J-1 Exchange Visitor", "H-1B / L-1 Employment"],
    href: "/visa-interview/usa",
    badge: "Most Popular",
  },
  {
    flag: "🇬🇧",
    country: "United Kingdom",
    format: "Credibility & Document Review",
    visas: ["Standard Visitor Visa", "Student Route Credibility Interview", "Graduate & Skilled Worker Prep"],
    href: "/visa-interview/uk",
    badge: "Active",
  },
  {
    flag: "🇨🇦",
    country: "Canada",
    format: "Eligibility & Port-of-Entry",
    visas: ["Visitor Visa (TRV)", "Study Permit Statement Prep", "Work Permit Screening"],
    href: "/visa-interview/canada",
    badge: "Active",
  },
  {
    flag: "🇦🇺",
    country: "Australia & Schengen",
    format: "Genuine Stay & Embassy Prep",
    visas: ["Australia Subclass 600 & 500", "Schengen Type C Short-Stay", "Embassy Document Alignment"],
    href: "/visa-interview/schengen",
    badge: "Multi-Region",
  },
];

const TRACKS = [
  {
    icon: Briefcase,
    title: "Job & Career Interviews",
    desc: "Behavioral STAR storytelling, technical deep-dives, and seniority-calibrated follow-ups across 10+ industries.",
    href: "/job-interview",
    cta: "Explore Job Tracks",
    accent: "text-[#1E3A8A] bg-[#1E3A8A]/10",
  },
  {
    icon: GraduationCap,
    title: "Academic & University Panels",
    desc: "University admissions, F-1 & Student Route credibility, scholarship panels, and research thesis defense.",
    href: "/academic-interview",
    cta: "Explore Academic Prep",
    accent: "text-[#0F766E] bg-[#0F766E]/10",
  },
  {
    icon: Sparkles,
    title: "General & Custom Interviews",
    desc: "Paste any prompt, relocation scenario, or stakeholder brief to generate a bespoke AI voice interview in seconds.",
    href: "/other-interviews",
    cta: "Explore Custom Panels",
    accent: "text-[#0F172A] bg-slate-100",
  },
];

const SETUP_STEPS = [
  { num: "01", title: "Home Country", desc: "Select where you are applying from using searchable flag chips." },
  { num: "02", title: "Destination", desc: "Pick USA, United Kingdom, Canada, Australia, or Schengen." },
  { num: "03", title: "Visa Category", desc: "Choose B1/B2, F-1, J-1, Student Route, Visitor, or Work." },
  { num: "04", title: "Tap Profile", desc: "Complete our v3.0.0 dropdown & chip questionnaire in under 60 seconds." },
  { num: "05", title: "Language & Voice", desc: "Select your practice language, difficulty, duration, and interviewer." },
  { num: "06", title: "Speak & Review", desc: "Converse live by voice and get an evidence-backed readiness report." },
];

const REPORT_METRICS = [
  { name: "Factual Consistency", score: 92, note: "Matches travel dates, funding & employment profile" },
  { name: "Clarity & Directness", score: 88, note: "2–3 sentence answers with zero filler" },
  { name: "Completeness", score: 85, note: "Covers itinerary, sponsor & return commitments" },
  { name: "Conciseness", score: 90, note: "Responds promptly at realistic consular pace" },
];

const FAQS = [
  {
    q: "Is VisaPrep affiliated with the U.S. Embassy or any government?",
    a: `No. VisaPrep is an independent educational voice simulator at ${SITE_DOMAIN}. We do not provide immigration legal advice and never predict or guarantee official visa decisions.`,
  },
  {
    q: "Do I have to type long paragraphs to set up an interview?",
    a: "No. Our v3.0.0 preparation questionnaires use home-country flags, dropdowns, checkboxes, and month/year pickers so setup takes under a minute on mobile or desktop.",
  },
  {
    q: "Can I practice in Urdu, Hindi, Arabic, or my native language?",
    a: "Yes. You can rehearse concepts in 11 verified languages including Urdu, Hindi, Arabic, Punjabi, Bengali, Spanish, French, and English—with clear guidance when official interviews occur in English.",
  },
  {
    q: "Do Web and Android App share the same credits and reports?",
    a: `Yes. Sign in on ${SITE_DOMAIN} or the VisaPrep v1.6.0 Android app with Email OTP or Mobile OTP—your credits, questionnaires, and readiness reports sync automatically.`,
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
    "AI-powered voice interview practice simulator for visa preparation, job interviews, and academic admissions. Educational practice tool only; does not guarantee visa approval or employment.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    description: "Free starter credits included upon registration",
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
      <SiteHeader />

      <main id="main-content" className="flex-1">
        {/* 1. Hero Section */}
        <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.08),_transparent_52%),radial-gradient(ellipse_at_bottom_left,_rgba(13,148,136,0.06),_transparent_45%),linear-gradient(to_bottom,#F8FAFC,#FFFFFF,#FFFFFF)] pt-10 pb-14 sm:pt-14 sm:pb-18">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#1E3A8A] shadow-2xs backdrop-blur">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#0D9488]" />
                <span>AI-Powered Visa &amp; Interview Preparation</span>
              </div>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.1rem] lg:leading-[1.1]">
                Practice Visa &amp; Career{" "}
                <span className="inline">Interviews with </span>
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

              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-[17px]">
                Prepare for US B1/B2, F-1, UK, Canada &amp; Schengen visas, job interviews, and
                university admissions with realistic AI conversations, instant rubric feedback, and
                structured guidance.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(37,99,235,0.45)] transition hover:-translate-y-0.5 hover:from-[#1D4ED8] hover:to-[#1E3A8A]"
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
                  Watch Demo (1 min)
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 shadow-2xs">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" />4 Free Practice Credits
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 shadow-2xs">
                  <Lock className="h-3.5 w-3.5 text-[#2563EB]" />
                  Encrypted &amp; Private
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 shadow-2xs">
                  <Smartphone className="h-3.5 w-3.5 text-[#0D9488]" />
                  Web &amp; Mobile Apps
                </span>
              </div>
            </div>

            {/* Hero Right Interactive Scene Switcher */}
            <div className="lg:col-span-7">
              <HeroPracticeShowcase />
            </div>
          </div>

          {/* 2. Four Feature Cards Strip */}
          <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURE_CARDS.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.title}
                    className="group flex items-start gap-3.5 rounded-2xl border border-[#E2E8F0] bg-white/95 p-5 shadow-2xs backdrop-blur transition-all hover:-translate-y-0.5 hover:border-[#2563EB]/35 hover:shadow-md"
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ring-black/5 transition-transform group-hover:scale-105 ${f.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-sm font-bold text-[#0F172A]">{f.title}</div>
                      <p className="mt-1 text-xs leading-5 text-slate-600">{f.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2A. Destinations & Honest Trust Strip */}
        <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-4">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-bold text-[#0F172A]">Prepare for Top Destinations</span>
              <Link
                href="/visa-interview/usa"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 font-semibold text-slate-700 transition hover:border-[#2563EB]/40 hover:text-[#2563EB]"
              >
                <CountryFlag country="us" className="h-3 w-4" />
                <span>US</span>
              </Link>
              <Link
                href="/visa-interview/uk"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 font-semibold text-slate-700 transition hover:border-[#2563EB]/40 hover:text-[#2563EB]"
              >
                <CountryFlag country="uk" className="h-3 w-4" />
                <span>UK</span>
              </Link>
              <Link
                href="/visa-interview/canada"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 font-semibold text-slate-700 transition hover:border-[#2563EB]/40 hover:text-[#2563EB]"
              >
                <CountryFlag country="canada" className="h-3 w-4" />
                <span>Canada</span>
              </Link>
              <Link
                href="/visa-interview/schengen"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 font-semibold text-slate-700 transition hover:border-[#2563EB]/40 hover:text-[#2563EB]"
              >
                <CountryFlag country="eu" className="h-3 w-4" />
                <span>Schengen &amp; More</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <Mic className="h-4 w-4 text-[#0D9488]" />
                Adaptive Live Voice
              </span>
              <span className="inline-flex items-center gap-1.5">
                <HelpCircle className="h-4 w-4 text-[#2563EB]" />
                Category-Specific Rubrics
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
                Private &amp; Encrypted
              </span>
            </div>
          </div>
        </section>

        {/* 2B. Interactive Demo & Video Walkthroughs */}
        <section id="watch-demos" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <InteractiveInterviewDemo showVideos />
        </section>

        {/* 2C. Real Application Screenshots Gallery */}
        <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                Real Application Previews
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Inside the Working VisaPrep Platform
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Unretouched views captured directly from the live VisaPrep setup wizard, voice interview room, and readiness rubric report.
              </p>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              <figure className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
                <div className="border-b border-slate-100 bg-slate-50">
                  <img
                    src="/media/screenshots/visaprep-setup.webp"
                    alt="VisaPrep guided 6-step interview setup wizard with country selection, visa category, and language controls"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="p-5">
                  <div className="text-sm font-bold text-[#0F172A]">1. Guided Setup Wizard</div>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Pick home country, destination, visa category or job track, and preferred practice language using quick selectors instead of typing paragraphs.
                  </p>
                </figcaption>
              </figure>

              <figure className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
                <div className="border-b border-slate-100 bg-slate-50">
                  <img
                    src="/media/screenshots/visaprep-interview-room.webp"
                    alt="VisaPrep live AI voice interview room featuring Maya Chen interviewer portrait and microphone level check"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="p-5">
                  <div className="text-sm font-bold text-[#0F172A]">2. Live Voice Interview Room</div>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Speak directly with realistic AI interviewers like Maya Chen or Marcus Vance, with pre-session microphone monitoring and clear turn pacing.
                  </p>
                </figcaption>
              </figure>

              <figure className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
                <div className="border-b border-slate-100 bg-slate-50">
                  <img
                    src="/media/screenshots/visaprep-report.webp"
                    alt="VisaPrep readiness assessment report showing category scores, strengths, risk signals, and educational disclaimer"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="p-5">
                  <div className="text-sm font-bold text-[#0F172A]">3. Evidence-Backed Readiness Report</div>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Review structured rubric scores, sample answer upgrades, and improvement priorities after every practice session.
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 3. Destination Visa Tracks */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                  Destination-Calibrated Simulations
                </div>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
                  Prepare for Global Consulates &amp; Embassies
                </h2>
              </div>
              <Link href="/visa-interview" className="text-sm font-semibold text-[#1E3A8A] hover:underline">
                View all destinations &rarr;
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {DESTINATIONS.map((d) => (
                <div
                  key={d.country}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 transition hover:border-[#1E3A8A]/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{d.flag}</span>
                      <span className="rounded-full bg-[#1E3A8A]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#1E3A8A]">
                        {d.badge}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-[#0F172A]">{d.country}</h3>
                    <div className="text-xs font-semibold text-[#0F766E]">{d.format}</div>
                    <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                      {d.visas.map((v) => (
                        <li key={v}>&bull; {v}</li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={d.href}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] hover:underline"
                  >
                    Start {d.country} Prep <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Complete Interview Tracks */}
        <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                Beyond Visa Interviews
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
                Career, Academic &amp; General Speaking Panels
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                One universal interview engine powers every high-stakes spoken evaluation.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {TRACKS.map((t) => {
                const Icon = t.icon;
                return (
                  <div key={t.title} className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-7">
                    <div>
                      <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${t.accent}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 text-lg font-bold text-[#0F172A]">{t.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{t.desc}</p>
                    </div>
                    <Link
                      href={t.href}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] hover:underline"
                    >
                      {t.cta} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. 6-Step Guided Setup Preview */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                Zero Clutter &bull; Fast Onboarding
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
                6-Step Country-First Interview Setup
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Start with where you apply from, pick your destination and visa track, tap through
                structured profile fields, and launch your voice interview.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SETUP_STEPS.map((s) => (
                <div key={s.num} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                  <div className="text-xs font-bold tracking-wider text-[#1E3A8A]">STEP {s.num}</div>
                  <h3 className="mt-1.5 text-base font-bold text-[#0F172A]">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Multilingual Support + 7. Evidence-Backed Report Preview */}
        <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0F766E]/10 px-3 py-1 text-xs font-semibold text-[#0F766E]">
                <Languages className="h-3.5 w-3.5" />
                Multilingual Coaching
              </div>
              <h2 className="mt-4 text-2xl font-bold text-[#0F172A]">
                Practice in Your Preferred Language
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Clarify your story in 11 verified live languages including English, Urdu, Hindi,
                Arabic, Punjabi, Bengali, Spanish, French, German, Turkish, and Filipino—then switch
                to English for realistic embassy pacing.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["English", "Urdu (اردو)", "Hindi", "Arabic", "Punjabi", "Bengali", "Spanish", "French"].map((lang) => (
                  <span key={lang} className="rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-slate-700">
                    {lang}
                  </span>
                ))}
              </div>
              <p className="mt-5 rounded-xl bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900">
                <strong>Transparency Note:</strong> Most U.S. &amp; UK visa interviews occur in
                English unless an embassy interpreter is approved. Rehearsing both your native
                logic and concise English responses builds real readiness.
              </p>
            </div>

            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#1E3A8A]/10 px-3 py-1 text-xs font-semibold text-[#1E3A8A]">
                <BarChart3 className="h-3.5 w-3.5" />
                Post-Interview Evaluation
              </div>
              <h2 className="mt-4 text-2xl font-bold text-[#0F172A]">
                Evidence-Backed Readiness Reports
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Every session outputs dimension scores, profile mismatch flags, model responses,
                and one-click weak-question drills.
              </p>

              <div className="mt-6 space-y-4">
                {REPORT_METRICS.map((m) => (
                  <div key={m.name}>
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#0F172A]">{m.name}</span>
                      <span className="text-[#1E3A8A]">{m.score}/100</span>
                    </div>
                    <div className="mt-1.5 h-2 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#0F766E]"
                        style={{ width: `${m.score}%` }}
                      />
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">{m.note}</div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[11px] text-slate-500">
                Illustrative rubric dimensions shown above; your actual report scores are computed
                from your spoken responses.
              </p>
            </div>
          </div>
        </section>

        {/* 8. Android Mobile App Section */}
        <section className="bg-[#0F172A] py-16 text-white">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-teal-300">
                <Smartphone className="h-3.5 w-3.5" />
                Android Release v1.6.0 Ready
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                Practice Hands-Free on the VisaPrep Android App
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Includes Visa, Job &amp; Academic interview tracks, saved applicant profile reuse,
                animated AI voice interviewers, and synchronized account credits.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/downloads"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0D5F58]"
              >
                <Download className="h-4 w-4" />
                Get VisaPrep APK (v1.6.0)
              </Link>
              <Link
                href="/pricing"
                className="rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                View Plans
              </Link>
            </div>
          </div>
        </section>

        {/* 9. Live Admin-Synced Pricing & 10. Concise FAQs */}
        <section id="pricing" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                Transparent Admin-Synced Pricing
              </div>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Flexible Credits &amp; Monthly Interview Plans
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Begin with 4 free starter credits, choose a monthly plan aligned to your practice
                goals, or compare one-time credit packs anytime.
              </p>
            </div>

            <DynamicPricingCatalog initialPlans={visaPlans} showPacks={false} />

            <div className="mt-8 text-center">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-6 py-2.5 text-sm font-semibold text-[#0F172A] transition hover:bg-[#F8FAFC]"
              >
                Compare All Plans &amp; One-Time Credit Packs &rarr;
              </Link>
            </div>

            <div className="mx-auto mt-16 max-w-5xl">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-2xl font-bold text-[#0F172A]">
                  <MessageSquare className="h-5 w-5 text-[#2563EB]" />
                  Frequently Asked Questions
                </h2>
                <Link href="/faqs" className="text-sm font-semibold text-[#2563EB] hover:underline">
                  All FAQs &rarr;
                </Link>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {FAQS.map((f) => (
                  <div key={f.q} className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                    <h3 className="text-sm font-bold text-[#0F172A]">{f.q}</h3>
                    <p className="mt-2 text-xs leading-5 text-slate-600">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
