import type { Metadata } from "next";
import Image from "next/image";
import { BarChart3, Check, Globe, Mic } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  type PricingFaqItem,
  PricingPageClient,
} from "@/components/pricing/PricingPageClient";
import { getLiveVisaPlans } from "@/lib/plans";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";
export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing & Visa Interview Preparation Plans",
  description:
    "Simple, affordable Visa Prep monthly plans in USD with PKR and INR estimates: Basic ($5/month — 1 mock interview), Standard ($15/month — 5 mock interviews), Premium ($25/month — 10 mock interviews), plus a free 3-minute AI mock interview.",
  path: "/pricing",
});

const PRICING_FAQS: PricingFaqItem[] = [
  {
    q: "What's included in each plan?",
    a: "Basic ($5/month) includes 1 AI mock interview per month, personalized interview feedback, all supported visa categories, and interview improvement tips. Standard ($15/month, Recommended) includes 5 AI mock interviews per month, detailed feedback and personalized suggestions, all supported visa categories, and performance tracking. Premium ($25/month) includes 10 AI mock interviews per month, advanced follow-up questions, detailed performance reports, progress tracking and insights, and all supported visa categories.",
  },
  {
    q: "Which visa types are supported?",
    a: "Every plan unlocks all supported destination and visa categories—including US B1/B2 Visitor, US F-1 Student, US H-1B Work, US C1/D, UK Student & Visitor, Canada Study Permit & TRV, Australia Genuine Student (Subclass 500) & Visitor, and Schengen embassy interviews across 11 live practice languages.",
  },
  {
    q: "Can I manage or cancel my subscription?",
    a: "Yes. All three consumer packages are monthly recurring subscriptions that renew automatically each billing cycle, and you can manage your payment method or cancel automatic renewal anytime from Dashboard → Plans & Credits. Your access continues through the end of your current paid billing period.",
  },
  {
    q: "Can I upgrade my plan?",
    a: "Yes. You can upgrade from Basic to Standard or Premium (or from Standard to Premium) anytime inside your account dashboard. Activating a higher plan immediately unlocks your upgraded monthly mock interview allowance and replaces your previous plan so you are never double-billed.",
  },
  {
    q: "Do you offer a free interview?",
    a: "Yes. Every new verified account includes 1 free 3-minute AI mock interview diagnostic so you can experience real-time voice questions and preview your readiness feedback before choosing a monthly plan.",
  },
  {
    q: "How long is each mock interview?",
    a: "Each included mock interview in Basic, Standard, and Premium lasts up to 15 minutes of live two-way voice conversation—giving you plenty of time to rehearse realistic 2-to-5 minute embassy interviews plus deeper follow-up questions. Your monthly interview allowance resets cleanly on each monthly renewal date, while any previously purchased bonus credits remain preserved.",
  },
  {
    q: "Is my payment information secure?",
    a: "Yes. Payments are processed over encrypted HTTPS through Stripe's PCI-DSS Level 1 certified checkout. Visa Prep never stores your raw card number or CVV on our servers.",
  },
  {
    q: "What happens if an interview fails to connect?",
    a: "Your mock interview allowance is protected automatically. If a voice session fails to connect due to a network or technical error before live conversation begins, that interview is automatically restored to your balance and is never deducted twice.",
  },
];

const PRICING_BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Pricing",
      item: `${SITE_URL}/pricing`,
    },
  ],
};

const PRICING_OFFERS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Visa Prep",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web, Android, iOS Browser",
  url: `${SITE_URL}/pricing`,
  description:
    "AI voice mock interview preparation plans for US, UK, Canada, Australia, and Schengen visa applicants.",
  offers: [
    {
      "@type": "Offer",
      name: "Basic Monthly Plan",
      price: "5.00",
      priceCurrency: "USD",
      description:
        "1 AI mock interview per month (up to 15 minutes), personalized interview feedback, all supported visa categories, and interview improvement tips.",
      url: `${SITE_URL}/pricing`,
    },
    {
      "@type": "Offer",
      name: "Standard Monthly Plan",
      price: "15.00",
      priceCurrency: "USD",
      description:
        "5 AI mock interviews per month (up to 15 minutes each), detailed feedback and personalized suggestions, all supported visa categories, and performance tracking.",
      url: `${SITE_URL}/pricing`,
    },
    {
      "@type": "Offer",
      name: "Premium Monthly Plan",
      price: "25.00",
      priceCurrency: "USD",
      description:
        "10 AI mock interviews per month (up to 15 minutes each), advanced follow-up questions, detailed performance reports, and progress tracking and insights.",
      url: `${SITE_URL}/pricing`,
    },
    {
      "@type": "Offer",
      name: "Business & Institutions Monthly Plan",
      price: "199.00",
      priceCurrency: "USD",
      description:
        "Agency, consultancy, and university subscription with 125 mock interviews per month (up to 30 minutes each).",
      url: `${SITE_URL}/for-consultants`,
    },
  ],
};

const PRICING_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PRICING_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const HERO_HIGHLIGHTS = [
  { icon: Mic, label: "Realistic AI Interviews" },
  { icon: BarChart3, label: "Personalized Feedback" },
  { icon: Globe, label: "All Major Visa Types" },
];

export default async function PricingPage() {
  const initialPlans = await getLiveVisaPlans();

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#101D36]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PRICING_BREADCRUMB_SCHEMA),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PRICING_OFFERS_SCHEMA),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRICING_FAQ_SCHEMA) }}
      />

      <SiteHeader />

      <main id="main-content" className="flex-1">
        {/* Compact Soft-Blue Pricing Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#EEF5FF] via-[#EAF3FF] to-[#DCEBFF]">
          <div className="mx-auto max-w-[1140px] px-4 pt-7 pb-9 sm:px-6 sm:pt-8 sm:pb-10 lg:px-8 lg:py-9">
            <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-6">
              {/* Left Copy Column */}
              <div className="lg:col-span-7">
                <span className="inline-flex items-center rounded-full bg-[#D9E8FF] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#1555DB]">
                  SIMPLE &amp; AFFORDABLE PRICING
                </span>

                <h1 className="mt-3.5 text-[30px] leading-[1.15] font-extrabold tracking-tight text-[#101D36] sm:text-[42px] lg:text-[46px]">
                  Your Visa Journey
                  <br />
                  Starts with{" "}
                  <span className="text-[#1555DB]">Confidence.</span>
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-6 text-[#334155] sm:text-[15px]">
                  Choose your preparation plan. Practice with AI, improve your
                  answers and be ready for your interview.
                </p>

                {/* Feature Highlight Pills */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {HERO_HIGHLIGHTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <span
                        key={item.label}
                        className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white px-3.5 py-1.5 text-xs font-bold text-[#101D36] shadow-[0_6px_16px_-6px_rgba(16,29,54,0.12)]"
                      >
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#EAF3FF] text-[#1555DB]">
                          <Icon className="h-3 w-3" strokeWidth={2.3} />
                        </span>
                        <span>{item.label}</span>
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Right Applicant Portrait + Travel & Readiness Accents */}
              <div className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none">
                <div className="relative overflow-hidden rounded-[24px] border border-white/75 bg-[#EAF3FF] shadow-[0_18px_40px_-18px_rgba(16,29,54,0.22)]">
                  <Image
                    src="/images/pricing/pricing-hero-applicant.webp"
                    alt="Visa applicant preparing for her embassy interview with Visa Prep"
                    width={640}
                    height={360}
                    priority
                    unoptimized
                    className="h-[220px] w-full object-cover object-[72%_18%] sm:h-[248px] lg:h-[256px]"
                  />
                  {/* Soft left blend into hero canvas */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#EAF3FF]/80 to-transparent"
                  />

                  {/* Floating Readiness Checklist Card (Top-Right) */}
                  <div
                    aria-hidden="true"
                    className="absolute top-3 right-3 rounded-2xl border border-white/90 bg-white/95 px-3 py-2.5 shadow-[0_12px_26px_-10px_rgba(16,29,54,0.22)] backdrop-blur-xs sm:px-3.5"
                  >
                    <ul className="space-y-1.5 text-[11px] font-extrabold text-[#101D36] sm:text-xs">
                      {["Practice", "Improve", "Be Ready"].map((step) => (
                        <li key={step} className="flex items-center gap-2">
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0D9488] text-white">
                            <Check className="h-2.5 w-2.5" strokeWidth={3} />
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Subtle Navy Passport Travel Accent (Bottom-Right) */}
                  <div
                    aria-hidden="true"
                    className="absolute right-3 -bottom-2 flex h-[74px] w-[58px] rotate-[7deg] flex-col items-center justify-center rounded-t-lg border border-white/25 bg-gradient-to-b from-[#13294B] to-[#0B1930] px-1.5 pb-1 text-white shadow-lg sm:h-[82px] sm:w-[64px]"
                  >
                    <span className="text-[7px] font-bold tracking-[0.16em] text-blue-100">
                      PASSPORT
                    </span>
                    <Globe
                      className="mt-1.5 h-6 w-6 text-blue-200/85"
                      strokeWidth={1.35}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Smooth Curved Bottom Wave Divider into White Section */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 36"
            fill="none"
            preserveAspectRatio="none"
            className="block h-5 w-full text-white sm:h-7"
          >
            <path
              d="M0 18C320 38 720 -6 1120 18C1260 26 1370 28 1440 22V36H0V18Z"
              fill="currentColor"
            />
          </svg>
        </section>

        <PricingPageClient initialPlans={initialPlans} faqs={PRICING_FAQS} />
      </main>

      <SiteFooter />
    </div>
  );
}
