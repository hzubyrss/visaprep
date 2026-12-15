import type { Metadata } from "next";
import Link from "next/link";
import { Check, HelpCircle, ShieldCheck, Smartphone, Sparkles } from "lucide-react";
import { DynamicPricingCatalog } from "@/components/DynamicPricingCatalog";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getLiveVisaPlans } from "@/lib/plans";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing & Visa Interview Practice Plans",
  description:
    "Transparent VisaPrepAI pricing in USD with PKR and INR estimates: create a free account and choose Pro, Premium, or a one-time Credit Pack.",
  path: "/pricing",
});

const PRICING_BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Pricing", item: `${SITE_URL}/pricing` },
  ],
};

const PRICING_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do VisaPrep practice credits work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Creating an account via Email OTP is free. Live AI interview credits come with Pro, Premium, or one-time Credit Packs, are shared across Web and Android, and are automatically refunded if a call fails to connect before speaking begins.",
      },
    },
    {
      "@type": "Question",
      name: "Can I cancel a monthly Pro or Premium subscription anytime?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can manage or cancel recurring renewals directly from your dashboard billing page or opt for one-time top-up credit packs.",
      },
    },
  ],
};

const COMPARISON_ROWS = [
  {
    feature: "Visa Guides & Saved Applicant Profile (US, UK, Canada, AU, Schengen)",
    free: "Included Free",
    pro: "All Categories",
    premium: "All Categories",
  },
  {
    feature: "Live Two-Way AI Voice Mock Interviews",
    free: "Requires Pro / Credit Pack",
    pro: "16 Monthly Credits (15 min)",
    premium: "50 Monthly Credits (30 min)",
  },
  {
    feature: "Instant Feedback & 4-Pillar Readiness Rubric",
    free: "Interactive Sample Preview",
    pro: "Full Evidence Reports",
    premium: "Full Reports + Probing Mode",
  },
  {
    feature: "11 Live Practice Languages & Mid-Call Switching",
    free: " — ",
    pro: "Included",
    premium: "Included",
  },
  {
    feature: "Custom Job Description & Scenario Studio",
    free: " — ",
    pro: "Standard Roles",
    premium: "Included",
  },
  {
    feature: "Auto Credit Refund on Connection Failure",
    free: " — ",
    pro: "Included",
    premium: "Included",
  },
];

export default async function PricingPage() {
  const initialPlans = await getLiveVisaPlans();

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRICING_BREADCRUMB_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRICING_FAQ_SCHEMA) }}
      />
      <SiteHeader />

      <main id="main-content" className="flex-1">
        {/* Clean Centered Header */}
        <section className="border-b border-[#E2E8F0] bg-white pt-12 pb-10 sm:pt-16 sm:pb-12">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold text-[#1D4ED8]">
              <Sparkles className="h-3.5 w-3.5" />
              Visa Interview Preparation Plans
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              Simple, Transparent Pricing
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#64748B]">
              Create your free Email OTP account, save your applicant profile, and activate a
              monthly Pro, Premium, or pay-as-you-go credit pack when your embassy interview approaches.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[#0F172A]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8FAFC] px-3.5 py-1.5 ring-1 ring-[#E2E8F0]">
                <Check className="h-3.5 w-3.5 text-[#0D9488]" />
                Free to Join via Email OTP
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8FAFC] px-3.5 py-1.5 ring-1 ring-[#E2E8F0]">
                <Smartphone className="h-3.5 w-3.5 text-[#2563EB]" />
                Web &amp; Android Synced
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8FAFC] px-3.5 py-1.5 ring-1 ring-[#E2E8F0]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488]" />
                Failed-Connect Credit Refunds
              </span>
            </div>
          </div>
        </section>

        {/* Live Admin-Synced Plan Cards */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <DynamicPricingCatalog initialPlans={initialPlans} />
        </section>

        {/* Clean Plan Comparison Table */}
        <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-xs">
            <div className="border-b border-[#E2E8F0] px-6 py-5 sm:px-8">
              <h2 className="text-lg font-bold text-[#0F172A]">Compare VisaPrep Plans</h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Every plan includes realistic AI voice interviews, guided profile setup, and structured readiness feedback.
              </p>
            </div>
            {/* Mobile Stacked Comparison Cards (prevents horizontal clipping on 390px) */}
            <div className="divide-y divide-[#E2E8F0] sm:hidden">
              {COMPARISON_ROWS.map((row) => (
                <div key={row.feature} className="space-y-2.5 px-5 py-4">
                  <div className="text-sm font-semibold text-[#0F172A]">{row.feature}</div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="rounded-xl bg-[#F8FAFC] p-2.5">
                      <div className="text-[10px] font-bold uppercase text-[#64748B]">Free</div>
                      <div className="mt-0.5 font-medium text-slate-700">{row.free}</div>
                    </div>
                    <div className="rounded-xl bg-[#EFF6FF] p-2.5">
                      <div className="text-[10px] font-bold uppercase text-[#2563EB]">Pro</div>
                      <div className="mt-0.5 font-semibold text-[#1D4ED8]">{row.pro}</div>
                    </div>
                    <div className="rounded-xl bg-[#F8FAFC] p-2.5">
                      <div className="text-[10px] font-bold uppercase text-[#0F172A]">Premium</div>
                      <div className="mt-0.5 font-semibold text-[#0F172A]">{row.premium}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop & Tablet Comparison Table */}
            <div className="hidden overflow-x-auto sm:block">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold uppercase tracking-wide text-[#64748B]">
                    <th className="px-6 py-3.5">Included Capability</th>
                    <th className="px-4 py-3.5">Free Account</th>
                    <th className="px-4 py-3.5 text-[#2563EB]">Pro</th>
                    <th className="px-4 py-3.5">Premium</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-xs sm:text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-[#F8FAFC]/60">
                      <td className="px-6 py-3.5 font-medium text-[#0F172A]">{row.feature}</td>
                      <td className="px-4 py-3.5 text-[#64748B]">{row.free}</td>
                      <td className="px-4 py-3.5 font-semibold text-[#1D4ED8]">{row.pro}</td>
                      <td className="px-4 py-3.5 font-semibold text-[#0F172A]">{row.premium}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Billing, Cancellation & Refund Clarity Section (Second H2) */}
          <div className="mt-10 rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Billing, Cancellation &amp; Credit Protection Policy
            </h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <div>
                <h3 className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                  <HelpCircle className="h-4 w-4 text-[#2563EB]" />
                  How credits, currencies &amp; promo codes work
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                  All web plans are billed in USD via Stripe (PKR and INR toggles show approximate
                  display estimates). Have a partner discount code? Apply it directly on your
                  dashboard billing screen before checkout. If a voice call fails to connect before
                  speaking starts, your reserved credit is restored automatically.
                </p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                  <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
                  Cancel anytime or buy non-recurring Credit Packs
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                  Cancel monthly Pro or Premium auto-renewal anytime in one click inside Dashboard
                  &rarr; Subscriptions &amp; Credits, or choose a one-time 10-Credit or 30-Credit
                  Pack with zero recurring billing.
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <Link
                    href="/register"
                    className="inline-flex items-center rounded-full bg-[#2563EB] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1D4ED8]"
                  >
                    Create Free Account
                  </Link>
                  <Link
                    href="/demo"
                    className="inline-flex items-center rounded-full border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
                  >
                    Watch Sample Demo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
