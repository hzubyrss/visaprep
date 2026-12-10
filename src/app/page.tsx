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
    accent: "bg-[#EFF6FF] text-[#2563EB]",
    title: "Visa-Focused Practice",
    subtitle: "US, Canada, UK & Schengen",
  },
  {
    icon: BarChart3,
    accent: "bg-[#F0FDFA] text-[#0D9488]",
    title: "Instant Feedback",
    subtitle: "Consistency, Clarity & Ties",
  },
  {
    icon: Languages,
    accent: "bg-[#EFF6FF] text-[#1D4ED8]",
    title: "11 Voice Languages",
    subtitle: "English, Urdu, Hindi & more",
  },
  {
    icon: Sparkles,
    accent: "bg-[#F0FDFA] text-[#0D9488]",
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
    sub: "(Visit, Study, 500/600)",
    href: "/visa-interview/schengen",
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Mic,
    accent: "bg-[#EFF6FF] text-[#2563EB]",
    title: "Real Interview Experience",
    desc: "Practice spoken follow-up questions with an AI interviewer paced for real embassy counters.",
  },
  {
    icon: ClipboardCheck,
    accent: "bg-[#F0FDFA] text-[#0D9488]",
    title: "Instant & Honest Feedback",
    desc: "Receive clear dimension notes on directness, travel purpose, funding clarity, and home ties.",
  },
  {
    icon: Globe,
    accent: "bg-[#EFF6FF] text-[#1D4ED8]",
    title: "All Major Visa Tracks",
    desc: "US B1/B2, F-1, Canada Study Permit & TRV, UK Student Route, Australia, and Schengen guides.",
  },
  {
    icon: Smartphone,
    accent: "bg-[#F0FDFA] text-[#0D9488]",
    title: "Easy & Flexible Access",
    desc: "Rehearse smoothly from any modern desktop browser, mobile web, or our signed Android APK.",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    num: "1",
    icon: Globe,
    title: "Choose Your Visa",
    desc: "Select your home country, destination embassy, visa track, and preferred language in under a minute.",
  },
  {
    num: "2",
    icon: Play,
    title: "Practice with AI",
    desc: "Speak naturally with an interactive AI interviewer that asks realistic, tailored follow-up questions.",
  },
  {
    num: "3",
    icon: BarChart3,
    title: "Get Feedback & Improve",
    desc: "Review factual consistency highlights, suggested phrasing upgrades, and repeat weak prompts.",
  },
];

const REASSURANCE_ITEMS = [
  {
    icon: Lock,
    title: "Encrypted Profile Privacy",
    desc: "We never ask for or store passport numbers or bank credentials.",
  },
  {
    icon: ShieldCheck,
    title: "Independent Practice Tool",
    desc: "Transparent preparation guidance with zero exaggerated guarantees.",
  },
  {
    icon: Headphones,
    title: "Direct Email Support",
    desc: `Reach real product support at ${SUPPORT_EMAIL}.`,
  },
  {
    icon: RefreshCw,
    title: "Auto Credit Protection",
    desc: "Failed voice connections before speaking starts are refunded automatically.",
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
    a: "You complete a short tap-based preparation profile (country, trip dates, sponsor, and employment ties), check your microphone, and speak aloud with an adaptive AI interviewer that asks realistic follow-ups and scores your clarity.",
  },
  {
    q: "Can I practice in Urdu, Hindi, or English?",
    a: "Yes. VisaPrep supports 11 practice languages including English, Urdu, Hindi, Arabic, Punjabi, Bengali, Spanish, and French so you can organize your facts comfortably—while noting that most U.S. and UK interviews take place in English.",
  },
  {
    q: "Is my personal data safe and private?",
    a: "Yes. Preparation profiles and interview transcripts are encrypted at rest, strictly isolated per account, never published publicly, and VisaPrep explicitly never asks for passport numbers or bank account credentials.",
  },
  {
    q: "What is included in the free plan?",
    a: "Signing up with your email verification code (Email OTP) grants 4 complimentary starter credits with zero credit card required, letting you test short voice simulations and inspect sample transcripts and rubric feedback.",
  },
  {
    q: "How can I cancel a plan or get help with credits?",
    a: "Monthly Pro and Premium subscriptions can be managed or cancelled anytime from your dashboard billing page. Any session that fails to connect before conversation starts triggers an automatic credit refund.",
  },
  {
    q: "Can I use VisaPrep on my mobile phone?",
    a: "Yes. VisaPrep is responsive across mobile browsers (Chrome, Safari, Edge) and offers a signed Android APK (/downloads). Credits and reports sync automatically across devices through your Email OTP login.",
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
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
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
          className="relative overflow-hidden bg-[#EFF6FF] pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
          style={{
            backgroundImage: "url('/marketing/decor/hero_soft_blue_waves.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-10">
              {/* Hero Left Copy (~48%) */}
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white px-4 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-2xs">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB]" />
                  AI Visa Interview Preparation
                </div>

                <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[52px] lg:leading-[1.12]">
                  Practice Real Visa Interviews with AI &mdash;{" "}
                  <span className="text-[#2563EB]">Be Ready,</span> Build Confidence
                </h1>

                <p className="mt-5 max-w-xl text-base leading-[1.7] text-[#64748B] sm:text-lg">
                  Prepare for your consular or embassy interview with realistic voice questions,
                  structured funding checks, and instant rubric feedback—before interview day.
                </p>

                {/* Quick Supported Visa Track Chips */}
                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-semibold text-[#0F172A]">
                  {["B1/B2 (US)", "Student (F-1)", "Work (H-1B)", "Canada & UK"].map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>

                {/* Primary & Secondary Hero CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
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
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#64748B]">
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-[#2563EB]" />
                    No Credit Card Required
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Languages className="h-3.5 w-3.5 text-[#0D9488]" />
                    11 Practice Languages
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5 text-[#2563EB]" />
                    Simulated Training Tool
                  </span>
                </div>
              </div>

              {/* Hero Right Simulated Interface Card (~52%) */}
              <div>
                <HeroPracticeShowcase />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Verified Platform Capability Strip */}
        <section className="border-y border-[#E2E8F0] bg-white py-10">
          <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-7 lg:px-8">
            {TRUST_CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/70 p-4"
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.accent}`}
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
        </section>

        {/* 4. Visa Destination Panorama + 5 Country Track Cards */}
        <section className="bg-white py-24 lg:py-28">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-bold text-[#1D4ED8]">
                Visa Interview Preparation for Your Goals
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-[40px] sm:leading-[1.15]">
                Get Ready for the Visa Interview That Matters to You
              </h2>
              <p className="mt-4 text-base leading-7 text-[#64748B]">
                Choose your destination country and practice realistic consular &amp; embassy
                questions with structured feedback.
              </p>
            </div>

            {/* Wide Bespoke USA + Canada Skyline Art with Generous Top & Bottom Space */}
            <div className="mx-auto my-10 max-w-5xl overflow-hidden rounded-3xl border border-[#EFF6FF] bg-white lg:my-12">
              <img
                src="/marketing/usa_canada_skyline.webp"
                alt="United States and Canada skyline destinations overview for visa interview practice"
                width={1400}
                height={440}
                loading="lazy"
                className="w-full object-cover"
              />
            </div>

            {/* 5 Destination Action Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
              {DESTINATION_CARDS.map((dest) => (
                <Link
                  key={dest.name}
                  href={dest.href}
                  className="group flex min-h-[76px] items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#2563EB]/50 hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <CountryFlag country={dest.flagCode} className="h-5 w-7 shrink-0 rounded-sm" />
                    <div>
                      <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                        {dest.name}
                      </div>
                      <div className="text-xs text-[#64748B]">{dest.sub}</div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#2563EB]" />
                </Link>
              ))}

              <Link
                href="/visa-interview"
                className="group flex min-h-[76px] items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#2563EB]/50 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
                    <Globe className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                      Other Visas
                    </div>
                    <div className="text-xs text-[#64748B]">(Schengen &amp; more)</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#2563EB]" />
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Why Choose VisaPrepAI */}
        <section id="features" className="scroll-mt-24 border-t border-[#E2E8F0] bg-[#F8FAFC]/60 py-24 lg:py-28">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-[38px] sm:leading-[1.16]">
                Why Choose VisaPrep for Embassy &amp; Travel Tracks
              </h2>
              <p className="mt-4 text-base leading-7 text-[#64748B]">
                Calm, structured spoken preparation built around real consular questions—never vague
                or generic templates.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
              {WHY_CHOOSE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex flex-col items-start rounded-[20px] border border-[#E2E8F0] bg-white p-7 shadow-2xs"
                  >
                    <span
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.accent}`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-[#0F172A]">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#64748B]">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Applicant Scenarios Slider (Verified Non-Fabricated Walkthroughs) */}
        <section id="stories" className="scroll-mt-24 bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <ApplicantScenariosSlider />
          </div>
        </section>

        {/* 7. How It Works */}
        <section id="how-it-works" className="scroll-mt-24 border-t border-[#E2E8F0] bg-white py-24 lg:py-28">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-[40px]">
                How It Works
              </h2>
              <p className="mt-3 text-base text-[#64748B]">
                Get interview-ready in 3 simple steps.
              </p>
            </div>

            <div className="mt-12 grid items-stretch gap-6 md:grid-cols-3 lg:gap-8">
              {HOW_IT_WORKS_STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.num} className="relative flex items-stretch">
                    <div className="flex w-full flex-col rounded-[20px] border border-[#E2E8F0] bg-white p-7 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-sm font-extrabold text-white">
                          {step.num}
                        </span>
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-[#0F172A]">{step.title}</h3>
                      <p className="mt-2.5 text-sm leading-6 text-[#64748B]">{step.desc}</p>
                    </div>

                    {index < HOW_IT_WORKS_STEPS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="hidden items-center justify-center px-1 text-[#2563EB]/60 md:flex lg:-mr-5 lg:ml-1"
                      >
                        <ArrowRight className="h-6 w-6 shrink-0" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. Exact Heading: Watch Sample Visa & Job Interviews in Action */}
        <SampleVideosSection />

        {/* 9. Pricing: Real Configured Plans + Synced USD/PKR/INR Currency Selector */}
        <section id="pricing" className="scroll-mt-24 border-t border-[#E2E8F0] bg-[#F8FAFC]/60 py-24 lg:py-28">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-[40px] sm:leading-[1.15]">
                Simple &amp; Transparent Plans for Everyone
              </h2>
              <ul className="mt-5 grid gap-2.5 text-sm font-medium text-[#0F172A] sm:grid-cols-2">
                {[
                  "Built for applicants in Pakistan, India & globally",
                  "Flexible Free, Monthly Pro & Premium tiers",
                  "Clear credit & minute limits per session",
                  "Cancel recurring subscriptions anytime",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <DynamicPricingCatalog initialPlans={visaPlans} showPacks={false} compactHeader />
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/pricing"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-6 py-2.5 text-sm font-bold text-[#0F172A] transition hover:bg-slate-50"
              >
                Compare All Plans &amp; Credit Packs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 10. Verifiable Privacy & Support Reassurance Row */}
        <section className="border-t border-[#E2E8F0] bg-white py-12">
          <div className="mx-auto grid max-w-[1240px] gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {REASSURANCE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#0F172A]">{item.title}</div>
                    <div className="mt-1 text-xs leading-5 text-[#64748B]">{item.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 11. Larger 2-Column Interactive FAQ Section (>= 110px Desktop Padding) */}
        <section className="border-t border-[#E2E8F0] bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-[38px]">
                  Frequently Asked Questions
                </h2>
                <p className="mt-2.5 text-base text-[#64748B]">
                  Got questions? Explore answers on interviews, languages, pricing, and privacy.
                </p>
              </div>
              <Link
                href="/faqs"
                className="text-sm font-bold text-[#2563EB] hover:underline"
              >
                View full FAQ directory &rarr;
              </Link>
            </div>

            <div className="mt-10">
              <HomeFaqAccordion items={HOME_FAQS} />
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
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left opacity-90"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2563EB]/25 via-[#2563EB]/85 to-[#1D4ED8]" />

              <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-xl lg:ml-auto lg:mr-8">
                  <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                    Start Practicing Your Visa Interviews Today
                  </h2>
                  <p className="mt-2.5 text-sm leading-6 text-blue-100 sm:text-base">
                    Build confidence, refine your answers, and prepare calmly for interview day.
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
