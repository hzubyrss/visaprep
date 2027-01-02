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
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: {
    absolute: "AI Visa Interview Practice & Feedback | VisaPrepAI",
  },
  description:
    "Practice US, Canada, UK, Australia, and Schengen visa interviews with an AI interviewer, realistic follow-ups, and instant feedback in 11 languages.",
  alternates: { canonical: "https://visaprepai.com/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "VisaPrepAI",
    url: "https://visaprepai.com/",
    title: "VisaPrepAI — AI Visa Interview Preparation",
    description:
      "Practice visa interviews with AI-powered mock interviews, realistic questions, and personalized feedback.",
    images: [
      {
        url: "https://visaprepai.com/og-image.jpg",
        secureUrl: "https://visaprepai.com/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "VisaPrepAI — Practice Your Visa Interview with AI for Visa, Student, Work & Tourist Visas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VisaPrepAI — AI Visa Interview Preparation",
    description:
      "Practice visa interviews with AI-powered mock interviews, realistic questions, and personalized feedback.",
    images: ["https://visaprepai.com/og-image.jpg"],
  },
};

const TRUST_CAPABILITIES = [
  {
    icon: ShieldCheck,
    accent: "bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white shadow-[0_8px_18px_-4px_rgba(37,99,235,0.45)]",
    title: "Visa-Focused Practice",
    subtitle: "US, Canada, UK, AU & Schengen",
  },
  {
    icon: BarChart3,
    accent: "bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] text-white shadow-[0_8px_18px_-4px_rgba(14,165,233,0.4)]",
    title: "Instant Feedback",
    subtitle: "Consistency, Clarity & Ties",
  },
  {
    icon: Languages,
    accent: "bg-gradient-to-br from-[#0D9488] to-[#0F766E] text-white shadow-[0_8px_18px_-4px_rgba(13,148,136,0.4)]",
    title: "11 Voice Languages",
    subtitle: "English, Urdu, Hindi & more",
  },
  {
    icon: Sparkles,
    accent: "bg-gradient-to-br from-[#3B82F6] to-[#2563EB] text-white shadow-[0_8px_18px_-4px_rgba(37,99,235,0.45)]",
    title: "Free 3-Min Diagnostic",
    subtitle: "Test live AI voice free first",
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
    href: "/visa-interview/australia",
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
    desc: "Rehearse smoothly on desktop or Mobile Browser Web App (Android & iOS — No Download Needed) with saved progress.",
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
    title: "Online Support Desk",
    desc: "Help with OTP & credits via our Contact form.",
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
    a: "Yes. VisaPrepAI supports 11 live practice languages: English, Urdu, Hindi, Arabic, Punjabi, Bengali, Spanish, French, German, Portuguese, and Mandarin Chinese—so you can clarify your logic naturally while noting most U.S. and UK interviews take place in English.",
  },
  {
    q: "Is my data safe and private?",
    a: "Yes. Preparation profiles and transcripts are encrypted at rest, isolated per user account, never made public, and VisaPrep never asks for passport numbers or bank account credentials.",
  },
  {
    q: "Do you offer a free plan?",
    a: "Yes. Every Free Account ($0) via Google or Email OTP includes 1 Free 3-Minute Diagnostic Voice Round, a saved visa preparation profile, destination guides, and /demo walkthroughs. Full live AI voice interviews are unlocked with One-Time Packs (1-Interview Trial Pack $5, 10-Credit Pack $15, 30-Credit Pack $39) or Monthly Plans (Starter $19/month, Pro $49/month, Business & Institutions $199/month).",
  },
  {
    q: "How can I cancel or upgrade my plan?",
    a: "Monthly Starter, Pro, and Business & Institutions subscriptions can be managed or cancelled anytime in one click from your dashboard billing page, or you can buy non-recurring One-Time Packs ($5–$39). Failed connections before conversation starts automatically refund credits.",
  },
  {
    q: "Can I use VisaPrep on mobile?",
    a: "Yes. VisaPrepAI runs instantly as a Mobile Browser Web App (Android & iOS — No Download Needed) across Chrome, Safari, and Edge, with your preparation profile, credits, and readiness reports synced automatically.",
  },
];

const SCHEMA_SOFTWARE = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "VisaPrepAI",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  url: SITE_URL,
  description:
    "AI-powered voice interview practice simulator focused on visa interview preparation (US B1/B2, F-1, UK, Canada, Australia, Schengen) with instant rubric feedback. Educational practice tool only; does not guarantee visa approval.",
  offers: {
    "@type": "AggregateOffer",
    lowPrice: "0.00",
    highPrice: "199.00",
    offerCount: 7,
    priceCurrency: "USD",
    description:
      "Free Account ($0) includes 1 Free 3-Minute Diagnostic Voice Round; One-Time Packs ($5 1-Interview Trial Pack, $15 10-Credit Pack, $39 30-Credit Pack) and Monthly Plans (Starter $19/month, Pro $49/month, Business & Institutions $199/month) unlock full live AI voice interview sessions.",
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
          className="relative overflow-x-clip bg-[#EFF6FF] pt-[78px] pb-12 sm:pt-[82px] sm:pb-14 lg:pt-[86px] lg:pb-[58px]"
          style={{
            backgroundImage: "url('/marketing/decor/hero_soft_blue_waves.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <HeroPracticeShowcase />
        </section>

        {/* 3. Unified Elevated Metric & Capability Strip Overlapping Hero Bottom */}
        <section className="relative z-10 -mt-7 px-4 sm:-mt-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1220px] overflow-hidden rounded-[22px] border border-[#DBEAFE] bg-gradient-to-r from-[#F8FBFF] via-white to-[#F4F9FF] shadow-[0_18px_44px_-12px_rgba(37,99,235,0.16)]">
            <div className="grid grid-cols-2 divide-x divide-y divide-[#DBEAFE]/70 lg:grid-cols-4 lg:divide-y-0">
              {TRUST_CAPABILITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex flex-col items-start gap-2.5 p-3.5 sm:flex-row sm:items-center sm:gap-3.5 sm:px-5 sm:py-4 lg:px-6"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl ${item.accent}`}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13px] font-extrabold leading-tight tracking-tight text-[#0F172A] sm:text-[15px]">
                        {item.title}
                      </div>
                      <div className="mt-0.5 text-[11px] font-medium leading-snug text-[#64748B] sm:mt-1 sm:text-xs">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Visa Destination Section: 2-Column Intro + Skyline + 5 Destination Cards */}
        <section className="bg-gradient-to-b from-white via-[#F5F9FF]/75 to-white pt-6 pb-6 lg:pt-7 lg:pb-7">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-5 lg:grid-cols-12 lg:items-end lg:gap-6">
              <div className="lg:col-span-5 lg:pb-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3.5 py-1 text-xs font-bold text-[#1D4ED8]">
                  Visa Interview Preparation for Your Goals
                </span>
                <h2 className="mt-3 max-w-[430px] text-[26px] font-extrabold leading-[1.18] tracking-tight text-[#0F172A] sm:text-[29px] lg:text-[30px]">
                  Get Ready for the Visa Interview That Matters to You
                </h2>
                <p className="mt-2.5 max-w-[430px] text-sm leading-6 text-[#64748B] sm:text-[15px]">
                  Choose your visa type and start practicing with realistic, country-specific
                  questions and AI feedback.
                </p>
              </div>

              {/* Seamless Blended USA + Canada Panorama Beside Title */}
              <div className="lg:col-span-7">
                <img
                  src="/marketing/usa_canada_skyline.webp"
                  alt="United States and Canada skyline destinations for visa interview preparation"
                  width={542}
                  height={97}
                  loading="lazy"
                  className="h-auto w-full object-contain [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]"
                />
              </div>
            </div>

            {/* 5 Destination Action Cards */}
            <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
              {DESTINATION_CARDS.map((dest) => (
                <Link
                  key={dest.name}
                  href={dest.href}
                  className="group flex min-h-[72px] items-center justify-between gap-2.5 rounded-2xl border border-[#DCE8F8] bg-white px-4 py-3.5 shadow-[0_8px_22px_-8px_rgba(37,99,235,0.12)] transition hover:-translate-y-0.5 hover:border-[#2563EB]/60 hover:shadow-[0_12px_28px_-8px_rgba(37,99,235,0.2)]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <CountryFlag country={dest.flagCode} circular className="h-10 w-10" />
                    <div className="min-w-0">
                      <div className="truncate text-sm font-extrabold text-[#0F172A] group-hover:text-[#2563EB]">
                        {dest.name}
                      </div>
                      <div className="truncate text-[11px] font-medium text-[#64748B]">{dest.sub}</div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#475569] transition group-hover:translate-x-0.5 group-hover:text-[#2563EB]" />
                </Link>
              ))}

              <Link
                href="/visa-interview"
                className="group flex min-h-[72px] items-center justify-between gap-2.5 rounded-2xl border border-[#DCE8F8] bg-white px-4 py-3.5 shadow-[0_8px_22px_-8px_rgba(37,99,235,0.12)] transition hover:-translate-y-0.5 hover:border-[#2563EB]/60 hover:shadow-[0_12px_28px_-8px_rgba(37,99,235,0.2)]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB] ring-2 ring-[#EFF6FF] shadow-xs">
                    <Globe className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-extrabold text-[#0F172A] group-hover:text-[#2563EB]">
                      Other Visas
                    </div>
                    <div className="truncate text-[11px] font-medium text-[#64748B]">(Schengen &amp; more)</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#475569] transition group-hover:translate-x-0.5 group-hover:text-[#2563EB]" />
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Why Choose VisaPrep (Compact Centered Ice-Blue Wash Strip matching Mockup) */}
        <section
          id="features"
          className="scroll-mt-24 bg-gradient-to-b from-white via-[#F3F8FF] to-white py-6 lg:py-8"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-4">
              <span className="hidden h-px max-w-[130px] flex-1 bg-gradient-to-r from-transparent to-[#93C5FD] sm:block" />
              <h2 className="text-center text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-[32px]">
                Why Choose VisaPrep for US, Canada &amp; Global Tracks
              </h2>
              <span className="hidden h-px max-w-[130px] flex-1 bg-gradient-to-l from-transparent to-[#93C5FD] sm:block" />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#DBEAFE]">
              {WHY_CHOOSE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex flex-col items-center rounded-2xl border border-[#DCE8F8]/90 bg-white/90 p-3.5 text-center shadow-2xs sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:px-4 sm:shadow-none lg:px-6"
                  >
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB] shadow-[0_10px_24px_-8px_rgba(37,99,235,0.32)] ring-1 ring-[#BFDBFE]/80 sm:h-13 sm:w-13 sm:rounded-2xl"
                    >
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </span>
                    <h3 className="mt-2.5 text-[13.5px] font-extrabold leading-snug text-[#0F172A] sm:mt-3.5 sm:text-[15px]">
                      {item.title}
                    </h3>
                    <p className="mt-1 max-w-[235px] text-[11.5px] leading-[1.45] text-[#64748B] sm:mt-1.5 sm:text-xs sm:leading-5">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Applicant Scenarios Slider */}
        <section id="stories" className="scroll-mt-24 bg-white py-5 lg:py-7">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <ApplicantScenariosSlider />
          </div>
        </section>

        {/* 7. How It Works (Compact Rounded White Step Cards matching Mockup) */}
        <section id="how-it-works" className="scroll-mt-24 bg-white py-6 lg:py-8">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-4">
              <span className="hidden h-px max-w-[140px] flex-1 bg-gradient-to-r from-transparent to-[#93C5FD] sm:block" />
              <h2 className="text-center text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-[34px]">
                How It Works
              </h2>
              <span className="hidden h-px max-w-[140px] flex-1 bg-gradient-to-l from-transparent to-[#93C5FD] sm:block" />
            </div>
            <p className="mt-2 text-center text-sm text-[#64748B] sm:text-base">
              Get interview-ready in 3 simple steps.
            </p>

            <div className="mt-7 grid items-stretch gap-4 md:grid-cols-3 lg:gap-5">
              {HOW_IT_WORKS_STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.num} className="flex items-center gap-3">
                    <div className="flex h-full flex-1 items-center gap-3.5 rounded-2xl border border-[#DCE8F8] bg-white px-4 py-4 shadow-[0_10px_28px_-12px_rgba(37,99,235,0.14)] sm:px-5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-extrabold text-white shadow-2xs">
                        {step.num}
                      </span>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] text-[#2563EB]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-sm font-extrabold text-[#0F172A] sm:text-[15px]">
                          {step.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-5 text-[#64748B]">{step.desc}</p>
                      </div>
                    </div>

                    {index < HOW_IT_WORKS_STEPS.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="hidden h-5 w-5 shrink-0 text-[#2563EB]/70 md:block"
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

        {/* 9. Pricing Spotlight Section: High-Focus Ice-Blue Band + 3/9 Split */}
        <section
          id="pricing"
          className="scroll-mt-24 border-y border-[#DBEAFE] bg-gradient-to-b from-[#EFF6FF] via-[#E8F1FF]/85 to-[#F8FAFF] py-8 lg:py-10"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-3 lg:pt-8">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8] shadow-2xs">
                  Simple &amp; Transparent Pricing
                </span>
                <h2 className="mt-3.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-[32px] sm:leading-[1.16]">
                  Simple &amp; Affordable Plans for Everyone
                </h2>
                <ul className="mt-5 space-y-2.5 text-sm font-medium text-[#0F172A]">
                  {[
                    "Built for applicants in Pakistan, India & globally",
                    "Start with 1 Free 3-Min Diagnostic Voice Round ($0)",
                    "One-Time Packs ($5, $15, $39) — never auto-renew",
                    "Starter ($19/mo) & Pro ($49/mo) — cancel anytime",
                  ].map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-2xl border border-[#BFDBFE] bg-white/85 p-3.5 text-xs leading-5 text-[#475569] shadow-2xs">
                  <strong className="text-[#0F172A]">1 Free 3-Min Diagnostic Included</strong> &mdash;
                  test your live spoken score free, then pick a $5 or $15 One-Time Pack or Starter/Pro plan.
                </div>

                <div className="mt-5">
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
        <section className="border-b border-[#E2E8F0]/70 bg-white py-6">
          <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-4 px-4 sm:gap-6 sm:px-6 lg:grid-cols-4 lg:px-8">
            {REASSURANCE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex flex-col items-start gap-2 rounded-2xl border border-slate-100 bg-[#F8FAFC]/70 p-3 sm:flex-row sm:gap-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] sm:h-10 sm:w-10">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold leading-snug text-[#0F172A] sm:text-sm">{item.title}</div>
                    <div className="mt-0.5 text-[11px] leading-4 text-[#64748B] sm:text-xs sm:leading-5">{item.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 11. Split 2-Column Independent-Stack Interactive FAQ Section */}
        <section className="bg-white py-7 lg:py-9">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                  Helpful Answers
                </span>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-[34px] sm:leading-[1.16]">
                  Frequently Asked Questions
                </h2>
                <p className="mt-2.5 text-sm leading-6 text-[#64748B] sm:text-base">
                  Everything you should know about AI interviews, privacy, credits &amp; languages.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href="/faqs"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-4 py-2 text-xs font-bold text-[#1D4ED8] transition hover:bg-[#DBEAFE]"
                  >
                    View full FAQ page
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B] hover:text-[#0F172A]"
                  >
                    Contact Support &rarr;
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
        <section className="bg-white py-6 lg:py-8">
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
                  rel="nofollow"
                  className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#2563EB] shadow-md transition hover:bg-blue-50 sm:w-auto"
                >
                  Start Free 3-Min Diagnostic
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
