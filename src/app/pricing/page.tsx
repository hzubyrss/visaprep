import type { Metadata } from "next";
import Link from "next/link";
import { Check, HelpCircle, ShieldCheck, Smartphone, Sparkles } from "lucide-react";
import { DynamicPricingCatalog } from "@/components/DynamicPricingCatalog";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getLiveVisaPlans } from "@/lib/plans";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";
export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing & Visa Interview Practice Plans",
  description:
    "Transparent VisaPrepAI pricing in USD with PKR and INR estimates: start with a free 3-minute AI voice diagnostic, then choose a $5 or $15 One-Time Credit Pack, Starter ($19/mo), Pro ($49/mo), or Business ($199/mo).",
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
      name: "How do VisaPrepAI practice credits and the Free 3-Minute Diagnostic work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every new Free Account ($0) includes 1 Free 3-Minute Diagnostic Voice Round, a saved visa profile, and full destination guides. Full live AI interview sessions are unlocked via One-Time Credit Packs ($5 1-Interview Trial Pack, $15 10-Credit Pack, $39 30-Credit Pack) or Monthly Plans (Starter $19/month, Pro $49/month, Business & Institutions $199/month), work on desktop and our Mobile Browser Web App (Android & iOS — No Download Needed), and refund credits automatically if a call fails to connect before speaking begins.",
      },
    },
    {
      "@type": "Question",
      name: "Can I cancel a monthly Starter, Pro, or Business & Institutions subscription anytime?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can manage or cancel recurring renewals in one click from your dashboard billing page, or choose a non-recurring One-Time Credit Pack ($5, $15, or $39) that never auto-renews.",
      },
    },
  ],
};

const COMPARISON_ROWS = [
  {
    feature: "Visa Guides & Saved Applicant Profile (US, UK, Canada, AU, Schengen)",
    free: "Included Free",
    packs: "All Categories",
    starter: "All Categories",
    pro: "All Categories",
  },
  {
    feature: "Live Two-Way AI Voice Mock Interviews",
    free: "1 Free 3-Min Diagnostic Round",
    packs: "+2 / +10 / +30 Credits (10–15 min)",
    starter: "16 Credits/month (up to 15 min)",
    pro: "50 Credits/month (up to 30 min)",
  },
  {
    feature: "Instant Feedback & 4-Pillar Readiness Rubric",
    free: "Overall Score + #1 Red Flag",
    packs: "Full Evidence & Answer Rewrites",
    starter: "Full Evidence Reports",
    pro: "Full Reports + Deep Probing Mode",
  },
  {
    feature: "All 11 Live Practice Languages & Mid-Call Switching",
    free: "Included in 3-Min Diagnostic",
    packs: "Included",
    starter: "Included",
    pro: "Included",
  },
  {
    feature: "Custom Job Description & Scenario Studio",
    free: " — ",
    packs: "Standard & Custom Roles",
    starter: "Standard Roles",
    pro: "Included",
  },
  {
    feature: "Billing Type & Auto Credit Refund on Connection Failure",
    free: "$0 Free Account",
    packs: "One-Time ($5 / $15 / $39) • Auto Refund",
    starter: "$19/month • Cancel Anytime",
    pro: "$49/month • Cancel Anytime",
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
              Start with your <strong>1 Free 3-Minute AI Voice Diagnostic</strong> ($0), then pick a
              non-recurring One-Time Pack ($5, $15, or $39) or a monthly Starter ($19/month), Pro
              ($49/month), or Business &amp; Institutions ($199/month) plan.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5 text-xs font-semibold text-[#0F172A]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8FAFC] px-3.5 py-1.5 ring-1 ring-[#E2E8F0]">
                <Check className="h-3.5 w-3.5 text-[#0D9488]" />
                1 Free 3-Min Diagnostic Voice Round
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8FAFC] px-3.5 py-1.5 ring-1 ring-[#E2E8F0]">
                <Smartphone className="h-3.5 w-3.5 text-[#2563EB]" />
                Mobile Browser Web App (Android &amp; iOS &mdash; No Download Needed)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8FAFC] px-3.5 py-1.5 ring-1 ring-[#E2E8F0]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488]" />
                Failed-Connect Credit Refunds
              </span>
            </div>
          </div>
        </section>

        {/* Live Admin-Synced Plan Cards (One-Time Packs First + Public Coupon Preview) */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <DynamicPricingCatalog initialPlans={initialPlans} />
        </section>

        {/* Clean Plan Comparison Table */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-xs">
            <div className="border-b border-[#E2E8F0] px-6 py-5 sm:px-8">
              <h2 className="text-lg font-bold text-[#0F172A]">Compare VisaPrepAI Plans</h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Every plan includes realistic AI voice interviews, guided profile setup, and
                structured readiness feedback. Consultancies &amp; universities can also activate{" "}
                <strong>Business &amp; Institutions ($199/month, +250 credits/month, up to 30 min/session)</strong>.
              </p>
            </div>
            {/* Mobile Stacked Comparison Cards (prevents horizontal clipping on 390px) */}
            <div className="divide-y divide-[#E2E8F0] sm:hidden">
              {COMPARISON_ROWS.map((row) => (
                <div key={row.feature} className="space-y-2.5 px-5 py-4">
                  <div className="text-sm font-semibold text-[#0F172A]">{row.feature}</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-xl bg-[#F8FAFC] p-2.5">
                      <div className="text-[10px] font-bold uppercase text-[#64748B]">
                        Free Account ($0)
                      </div>
                      <div className="mt-0.5 font-medium text-slate-700">{row.free}</div>
                    </div>
                    <div className="rounded-xl bg-[#F0FDFA] p-2.5">
                      <div className="text-[10px] font-bold uppercase text-[#0F766E]">
                        One-Time Packs ($5–$39)
                      </div>
                      <div className="mt-0.5 font-semibold text-[#0F766E]">{row.packs}</div>
                    </div>
                    <div className="rounded-xl bg-[#EFF6FF] p-2.5">
                      <div className="text-[10px] font-bold uppercase text-[#2563EB]">
                        Starter ($19/month)
                      </div>
                      <div className="mt-0.5 font-semibold text-[#1D4ED8]">{row.starter}</div>
                    </div>
                    <div className="rounded-xl bg-[#F8FAFC] p-2.5">
                      <div className="text-[10px] font-bold uppercase text-[#0F172A]">
                        Pro ($49/month)
                      </div>
                      <div className="mt-0.5 font-semibold text-[#0F172A]">{row.pro}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop & Tablet Comparison Table */}
            <div className="hidden overflow-x-auto sm:block">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold uppercase tracking-wide text-[#64748B]">
                    <th className="px-6 py-3.5">Included Capability</th>
                    <th className="px-4 py-3.5">Free Account ($0)</th>
                    <th className="px-4 py-3.5 text-[#0F766E]">One-Time Packs ($5–$39)</th>
                    <th className="px-4 py-3.5 text-[#2563EB]">Starter ($19/month)</th>
                    <th className="px-4 py-3.5 text-[#0F172A]">Pro ($49/month)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-xs sm:text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-[#F8FAFC]/60">
                      <td className="px-6 py-3.5 font-medium text-[#0F172A]">{row.feature}</td>
                      <td className="px-4 py-3.5 text-[#64748B]">{row.free}</td>
                      <td className="px-4 py-3.5 font-semibold text-[#0F766E]">{row.packs}</td>
                      <td className="px-4 py-3.5 font-semibold text-[#1D4ED8]">{row.starter}</td>
                      <td className="px-4 py-3.5 font-semibold text-[#0F172A]">{row.pro}</td>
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
                  display estimates). Have a partner or promo code? Preview your discounted price
                  right above on this page—it carries automatically into your dashboard checkout. If
                  a voice call fails to connect before speaking starts, your reserved credit is
                  restored automatically.
                </p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                  <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
                  Cancel anytime or buy non-recurring Credit Packs
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                  Cancel monthly Starter ($19/month), Pro ($49/month), or Business &amp;
                  Institutions ($199/month) auto-renewal anytime in one click inside Dashboard
                  &rarr; Plans &amp; Credits, or choose a non-recurring 1-Interview Trial Pack ($5),
                  10-Credit Pack ($15), or 30-Credit Pack ($39) with zero recurring billing.
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <Link
                    href="/register"
                    rel="nofollow"
                    className="inline-flex items-center rounded-full bg-[#2563EB] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1D4ED8]"
                  >
                    Start Free 3-Min Diagnostic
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
