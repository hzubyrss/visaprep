import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Globe,
  Headphones,
  Languages,
  Lock,
  Mic,
  Play,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { ApplicantScenariosSlider } from "@/components/ApplicantScenariosSlider";
import { CountryFlag } from "@/components/CountryFlag";
import { DynamicPricingCatalog } from "@/components/DynamicPricingCatalog";
import { HeroPracticeShowcase } from "@/components/HeroPracticeShowcase";
import { HomeFaqAccordion, type HomeFaqItem } from "@/components/HomeFaqAccordion";
import { MobilePracticeShowcase } from "@/components/MobilePracticeShowcase";
import { SampleVideosSection } from "@/components/SampleVideosSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getLiveVisaPlans } from "@/lib/plans";
import { SITE_DOMAIN, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "VisaPrep — Practice Visa Interviews with AI Confidence",
  description:
    "Prepare for US B1/B2, F-1 Student, UK, Canada & Schengen embassy visa interviews with realistic AI voice conversations, instant feedback, and structured readiness guidance.",
  alternates: { canonical: "/" },
};

const TRUST_CAPABILITIES = [
  {
    icon: ShieldCheck,
    accent: "text-[#2563EB] bg-[#EFF6FF]",
    title: "Visa-Focused Practice",
    subtitle: "US, Canada, UK & Schengen",
  },
  {
    icon: BarChart3,
    accent: "text-[#0D9488] bg-[#F0FDFA]",
    title: "Instant Feedback",
    subtitle: "Consistency, Clarity & Ties",
  },
  {
    icon: Languages,
    accent: "text-[#1D4ED8] bg-[#EFF6FF]",
    title: "11 Voice Languages",
    subtitle: "English, Urdu, Hindi & more",
  },
  {
    icon: Sparkles,
    accent: "text-[#0D9488] bg-[#F0FDFA]",
    title: "Free Starter Credits",
    subtitle: "Included via Email OTP",
  },
];

const DESTINATION_CARDS = [
  {
    flagCode: "us" as const,
    name: "US Visa",
    sub: "(B1/B2, F-1, H-1B)",
    href: "/visa-interview/usa",
  },
  {
    flagCode: "canada" as const,
    name: "Canada Visa",
    sub: "(Visit, Study, Work)",
    href: "/visa-interview/canada",
  },
  {
    flagCode: "uk" as const,
    name: "UK Visa",
    sub: "(Visit, Study, Work)",
    href: "/visa-interview/uk",
  },
  {
    flagCode: "au" as const,
    name: "Australia Visa",
    sub: "(Visit & Study)",
    href: "/visa-interview/schengen",
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Mic,
    accent: "bg-[#EFF6FF] text-[#2563EB]",
    title: "Real Interview Experience",
    desc: "Practice with an AI interviewer using realistic consular & embassy follow-up questions.",
  },
  {
    icon: ClipboardCheck,
    accent: "bg-[#F0FDFA] text-[#0D9488]",
    title: "Instant & Honest Feedback",
    desc: "Receive clear dimension scores, factual consistency checks, and answer improvement tips.",
  },
  {
    icon: Globe,
    accent: "bg-[#EFF6FF] text-[#1D4ED8]",
    title: "All Major Visa Types",
    desc: "US, Canada, UK, Australia, and Schengen visitor, student & work interview tracks in one place.",
  },
  {
    icon: Smartphone,
    accent: "bg-[#F0FDFA] text-[#0D9488]",
    title: "Easy & Flexible",
    desc: "Rehearse smoothly on desktop web or Android mobile anytime with saved progress.",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    num: "1",
    icon: Globe,
    title: "Choose Your Visa",
    desc: "Select your destination country and visa track in seconds.",
  },
  {
    num: "2",
    icon: Play,
    title: "Practice with AI",
    desc: "Answer realistic spoken questions with an AI consular interviewer.",
  },
  {
    num: "3",
    icon: BarChart3,
    title: "Get Feedback & Improve",
    desc: "Review scores, clarity notes, and stronger sample phrasing.",
  },
];

const REASSURANCE_ITEMS = [
  {
    icon: Lock,
    title: "100% Encrypted Privacy",
    desc: "No passport numbers or bank credentials ever stored.",
  },
  {
    icon: ShieldCheck,
    title: "Independent Practice",
    desc: "Transparent preparation tool, never fake approval guarantees.",
  },
  {
    icon: Headphones,
    title: "Direct Email Support",
    desc: `Help with OTP & credits via ${SUPPORT_EMAIL}.`,
  },
  {
    icon: RefreshCw,
    title: "Auto Credit Refunds",
    desc: "Failed voice connections refund credits automatically.",
  },
];

const HOME_FAQS: HomeFaqItem[] = [
  {
    q: "Is VisaPrep affiliated with the U.S. Embassy, IRCC, UKVI, or any government?",
    a: `No. VisaPrep (${SITE_DOMAIN}) is an independent educational AI interview-practice platform. It is not affiliated with any government embassy or consulate, and final visa decisions rest solely with official authorities.`,
  },
  {
    q: "Which visa types are supported?",
    a: "You can rehearse US B1/B2 Visitor, US F-1 Academic Student, H-1B/J-1 Work, UK Student Route & Standard Visitor, Canada Study Permit & TRV, Schengen Type C, and Australia Subclass 500/600 tracks.",
  },
  {
    q: "How does the AI mock visa interview work?",
    a: "Complete a quick tap-based preparation profile (country, trip dates, sponsor, and employment ties), test your microphone, and converse with an adaptive AI interviewer that asks realistic follow-ups and gives rubric feedback.",
  },
  {
    q: "Can I practice in English only or Urdu & Hindi too?",
    a: "Yes. VisaPrep supports 11 practice languages including English, Urdu, Hindi, Arabic, Punjabi, Bengali, Spanish, and French so you can clarify your logic—while noting most U.S. and UK interviews take place in English.",
  },
  {
    q: "Is my data safe and private?",
    a: "Yes. Preparation profiles and transcripts are encrypted at rest, isolated per user account, never made public, and VisaPrep never asks for passport numbers or bank account credentials.",
  },
  {
    q: "Do you offer a free plan?",
    a: "Yes. Registering via Email OTP grants 4 complimentary starter credits with no credit card required so you can try short voice sessions and review your feedback summary.",
  },
  {
    q: "How can I cancel or upgrade my plan?",
    a: "Monthly Pro and Premium subscriptions can be managed or cancelled anytime from your dashboard billing page. Failed connections before conversation starts automatically refund credits.",
  },
  {
    q: "Can I use VisaPrep on mobile?",
    a: "Yes. VisaPrep works smoothly across mobile web browsers (Chrome, Safari, Edge) and offers a signed Android APK (/downloads) with synced credits and reports.",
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
  mainEntity: HOME_FAQS.map((item) => ({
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
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_SOFTWARE) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_FAQ) }}
      />

      {/* 1. Sticky Pill Navigation */}
      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        {/* 2. Hero Section */}
        <section
          className="relative overflow-hidden bg-[#EFF6FF] pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-34 lg:pb-28"
          style={{
            backgroundImage: "url('/marketing/decor/hero_soft_blue_waves.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-10">
              {/* Hero Left Copy (~48%) */}
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white px-4 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-2xs">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB]" />
                  AI Visa Interview Preparation
                </div>

                <h1 className="mt-5 text-[34px] font-extrabold leading-[1.14] tracking-tight text-[#0F172A] sm:text-[42px] xl:text-[48px]">
                  Practice Real Visa Interviews with AI &mdash;{" "}
                  <span className="whitespace-nowrap text-[#2563EB]">Be Ready,</span> Build Confidence
                </h1>

                <p className="mt-5 max-w-xl text-base leading-[1.68] text-[#64748B] sm:text-lg">
                  Prepare for your visa interview with an AI interviewer, realistic follow-up
                  questions, smart feedback, and structured tips.
                </p>

                {/* Quick Supported Visa Track Chips */}
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-[#0F172A]">
                  {["B1/B2 (US)", "Student (F-1)", "Work (H-1B)", "Visit & more"].map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>

                {/* Primary & Secondary Hero CTAs */}
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/register"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1D4ED8]"
                  >
                    Start Free Practice
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="#how-it-works"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-bold text-[#0F172A] transition hover:bg-[#F8FAFC]"
                  >
                    <Play className="h-3.5 w-3.5 fill-[#2563EB] text-[#2563EB]" />
                    See How It Works
                  </Link>
                </div>

                {/* Verifiable Sub-Bar Notes */}
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#64748B]">
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-[#2563EB]" />
                    No Credit Card Required
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Languages className="h-3.5 w-3.5 text-[#0D9488]" />
                    Practice in 11 Languages
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5 text-[#2563EB]" />
                    Simulated Practice Tool
                  </span>
                </div>
              </div>

              {/* Hero Right Simulated Interface Card (~52%) */}
              <div className="min-w-0">
                <HeroPracticeShowcase />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Unified Elevated Metric & Capability Strip Overlapping Hero Bottom */}
        <section className="relative z-10 -mt-9 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1200px] overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_14px_36px_-12px_rgba(15,23,42,0.1)]">
            <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {TRUST_CAPABILITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center gap-4 px-6 py-5">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-sm font-extrabold text-[#0F172A]">{item.title}</div>
                      <div className="mt-0.5 text-xs font-medium text-[#64748B]">{item.subtitle}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Visa Destination Section: 2-Column Intro + Skyline + 5 Destination Cards */}
        <section className="bg-white pt-20 pb-24 lg:pt-24 lg:pb-28">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-bold text-[#1D4ED8]">
                  Visa Interview Preparation for Your Goals
                </span>
                <h2 className="mt-3.5 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-[38px] sm:leading-[1.15]">
                  Get Ready for the Visa Interview That Matters to You
                </h2>
                <p className="mt-3.5 text-base leading-7 text-[#64748B]">
                  Choose your visa type and start practicing with realistic, country-specific
                  questions and AI feedback.
                </p>
              </div>

              {/* Seamless Blended USA + Canada Panorama Beside Title */}
              <div className="lg:col-span-7">
                <img
                  src="/marketing/usa_canada_skyline.webp"
                  alt="United States and Canada skyline destinations for visa interview preparation"
                  width={1400}
                  height={440}
                  loading="lazy"
                  className="w-full object-cover [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
                />
              </div>
            </div>

            {/* 5 Destination Action Cards */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {DESTINATION_CARDS.map((dest) => (
                <Link
                  key={dest.name}
                  href={dest.href}
                  className="group flex min-h-[74px] items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-4 shadow-[0_6px_18px_-8px_rgba(15,23,42,0.08)] transition hover:-translate-y-0.5 hover:border-[#2563EB]/50 hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <CountryFlag country={dest.flagCode} className="h-5 w-7 shrink-0 rounded-sm" />
                    <div>
                      <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                        {dest.name}
                      </div>
                      <div className="text-[11px] text-[#64748B]">{dest.sub}</div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#2563EB]" />
                </Link>
              ))}

              <Link
                href="/visa-interview"
                className="group flex min-h-[74px] items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-4 shadow-[0_6px_18px_-8px_rgba(15,23,42,0.08)] transition hover:-translate-y-0.5 hover:border-[#2563EB]/50 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
                    <Globe className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                      Other Visas
                    </div>
                    <div className="whitespace-nowrap text-[11px] text-[#64748B]">(Schengen &amp; more)</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#2563EB]" />
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Why Choose VisaPrepAI (Compact Light-Blue Horizontal Cards matching Mockup) */}
        <section id="features" className="scroll-mt-24 bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-4">
              <span className="hidden h-px max-w-[140px] flex-1 bg-gradient-to-r from-transparent to-[#CBD5E1] sm:block" />
              <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-[36px]">
                Why Choose VisaPrep for US, Canada &amp; Global Tracks
              </h2>
              <span className="hidden h-px max-w-[140px] flex-1 bg-gradient-to-l from-transparent to-[#CBD5E1] sm:block" />
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#DBEAFE] bg-gradient-to-b from-[#F8FBFF] to-[#F0F7FF]/60 p-5"
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-2xs ring-1 ring-[#DBEAFE] ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#0F172A]">{item.title}</h3>
                      <p className="mt-1 text-xs leading-5 text-[#64748B]">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Applicant Scenarios Slider */}
        <section id="stories" className="scroll-mt-24 bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <ApplicantScenariosSlider />
          </div>
        </section>

        {/* 7. How It Works */}
        <section id="how-it-works" className="scroll-mt-24 bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-4">
              <span className="hidden h-px max-w-[160px] flex-1 bg-gradient-to-r from-transparent to-[#CBD5E1] sm:block" />
              <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-[38px]">
                How It Works
              </h2>
              <span className="hidden h-px max-w-[160px] flex-1 bg-gradient-to-l from-transparent to-[#CBD5E1] sm:block" />
            </div>
            <p className="mt-3 text-center text-base text-[#64748B]">
              Get interview-ready in 3 simple steps.
            </p>

            <div className="mt-12 grid items-center gap-6 md:grid-cols-3 lg:gap-4">
              {HOW_IT_WORKS_STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.num} className="flex items-center gap-3">
                    <div className="flex flex-1 items-start gap-4 rounded-2xl p-5">
                      <div className="relative flex shrink-0 items-center">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF] text-[#2563EB]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="absolute -left-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB] text-xs font-extrabold text-white shadow-2xs">
                          {step.num}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#0F172A]">{step.title}</h3>
                        <p className="mt-1.5 text-sm leading-6 text-[#64748B]">{step.desc}</p>
                      </div>
                    </div>

                    {index < HOW_IT_WORKS_STEPS.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="hidden h-6 w-6 shrink-0 text-[#2563EB]/65 md:block"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. Exact Heading: Watch Sample Visa & Job Interviews in Action */}
        <SampleVideosSection />

        {/* 9. Pricing Split Layout: Left Intro & Bullets (3 cols) | Right Currency Switcher & 3 Cards (9 cols) */}
        <section id="pricing" className="scroll-mt-24 bg-gradient-to-b from-white via-[#F4F8FF]/70 to-white py-24 lg:py-28">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-3 lg:pt-12">
                <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-[34px] sm:leading-[1.15]">
                  Simple &amp; Affordable Plans for Everyone
                </h2>
                <ul className="mt-6 space-y-3 text-sm font-medium text-[#0F172A]">
                  {[
                    "Built for applicants in Pakistan, India & globally",
                    "Flexible Free, Monthly Pro & Premium tiers",
                    "Clear credit & minute limits per session",
                    "Manage or cancel anytime",
                  ].map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:underline"
                  >
                    Compare full plan details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-9">
                <DynamicPricingCatalog initialPlans={visaPlans} showPacks={false} compactHeader />
              </div>
            </div>
          </div>
        </section>

        {/* 10. Verifiable Privacy & Support Reassurance Row */}
        <section className="bg-white py-10">
          <div className="mx-auto grid max-w-[1240px] gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {REASSURANCE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#0F172A]">{item.title}</div>
                    <div className="mt-0.5 text-xs leading-5 text-[#64748B]">{item.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 11. Split 2-Column Interactive FAQ Section */}
        <section className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-[36px] sm:leading-[1.16]">
                  Frequently Asked Questions
                </h2>
                <p className="mt-3 text-base leading-7 text-[#64748B]">
                  Got questions? We&apos;ve got you covered.
                </p>
                <div className="mt-5">
                  <Link
                    href="/faqs"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:underline"
                  >
                    View full FAQ page
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8">
                <HomeFaqAccordion items={HOME_FAQS} />
              </div>
            </div>
          </div>
        </section>

        {/* 12. Practice on Mobile Showcase */}
        <MobilePracticeShowcase />

        {/* 13. Final Royal Blue Airplane CTA Banner */}
        <section className="bg-white py-14 lg:py-16">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[24px] bg-[#2563EB] px-6 py-10 text-white shadow-[0_18px_40px_-14px_rgba(37,99,235,0.45)] sm:px-12 sm:py-12">
              <img
                src="/marketing/cta_airplane_sky.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left opacity-95"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2563EB]/10 via-[#2563EB]/92 via-42% to-[#1D4ED8]" />

              <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center lg:pl-80 xl:pl-96">
                <div className="max-w-lg">
                  <h2 className="text-2xl font-extrabold tracking-tight sm:text-[28px] sm:leading-tight">
                    Start Practicing Your Visa Interviews Today
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-blue-100 sm:text-base">
                    Build confidence, improve your answers, and be well prepared.
                  </p>
                </div>
                <Link
                  href="/register"
                  className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#2563EB] shadow-md transition hover:bg-blue-50"
                >
                  Get Started Free
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 14. Full-Width Dark Navy Footer */}
      <SiteFooter />
    </div>
  );
}
