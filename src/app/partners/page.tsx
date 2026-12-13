import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Globe2,
  Lock,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import { PartnerEarningsCalculator } from "@/components/PartnerEarningsCalculator";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Visa Consultant & Creator Affiliate Program (10% Cash)",
  description:
    "Partner with VisaPrepAI. Help students pass US F-1, B1/B2, UK Pre-CAS, Canada & Australia visa interviews and earn 10% cash commission with 100% client privacy.",
  path: "/partners",
});

const PARTNER_FAQS = [
  {
    question: "How quickly do I get my 10% partner referral link?",
    answer:
      "Immediately. Sign in with your email via 6-digit OTP and open Dashboard -> Referrals. Your unique tracking link (visaprepai.com/r/YOURCODE) is active in under 60 seconds with zero approval wait or monthly fee.",
  },
  {
    question: "Are my agency's student names and email addresses kept private?",
    answer:
      "Yes — 100% private. Your partner dashboard tracks referral signups, conversion counts, and USD commission earned while masking student names and email addresses so your client roster stays confidential.",
  },
  {
    question: "Which visa tracks and languages are supported for referred applicants?",
    answer:
      "VisaPrepAI covers US F-1 Student, US B1/B2 Visitor, UK Student Pre-CAS Credibility, Australia Subclass 500 Genuine Student (GS), Canada Study & Visitor, and Schengen interviews with multilingual clarification across English, Urdu, Hindi, Punjabi, Telugu, Tamil, Arabic, and Spanish.",
  },
  {
    question: "How do payouts and thresholds work?",
    answer:
      "Partners earn 10% cash commission on every qualifying credit pack ($5 Trial, $15 Pack) or monthly plan ($19 Starter, $49 Pro, $199 Business). Once your confirmed balance reaches $100 USD, request payout directly from your dashboard.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PARTNER_FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
    },
  })),
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Partner & Affiliate Program", item: `${SITE_URL}/partners` },
  ],
};

export default function PartnersPage() {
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

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-[#EFF6FF] via-white to-white py-12 sm:py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-blue-700 uppercase shadow-xs">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Consultant, Creator &amp; Student Club Program</span>
                </div>

                <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
                  Help Applicants Pass Visa Interviews &amp;{" "}
                  <span className="text-blue-600">Earn 10% Cash Commission</span>
                </h1>

                <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                  Give your students, viewers, or readers realistic live AI voice mock interviews for{" "}
                  <strong>US F-1, B1/B2, UK Pre-CAS, Australia GS, Canada, and Schengen</strong> visas
                  — while earning 10% USD revenue share on every pack or plan.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-2.5 text-sm font-semibold text-slate-700 sm:grid-cols-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Instant 60-sec Email OTP partner link</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Lock className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Client names &amp; emails stay 100% hidden</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Urdu, Hindi, Punjabi &amp; 11 languages</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Local PKR / INR debit cards accepted</span>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/register?next=%2Fdashboard%2Freferrals"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_28px_-8px_rgba(37,99,235,0.55)] transition hover:bg-blue-700"
                  >
                    <span>Activate Free Partner Account</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/demo"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 transition hover:bg-slate-50"
                  >
                    <Play className="h-4 w-4 text-blue-600" />
                    <span>Watch Sample Interview</span>
                  </Link>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-600">
                  <span className="text-slate-500">Major tracks:</span>
                  {["🇺🇸 US Visa", "🇬🇧 UK Pre-CAS", "🇨🇦 Canada", "🇦🇺 Australia GS", "🇪🇺 Schengen"].map(
                    (flag) => (
                      <span
                        key={flag}
                        className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1"
                      >
                        {flag}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                <PartnerEarningsCalculator />
              </div>
            </div>
          </div>
        </section>

        {/* 3 Partner Segments */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Built for Agencies, Creators &amp; Student Associations
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Choose the partnership workflow that fits your audience in Pakistan, India, or globally.
              </p>
            </div>

            <div className="mt-9 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Building2 className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-slate-900">
                  Study-Abroad &amp; Visa Agencies
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Protect your $1,500–$4,000 university enrollment commissions by having admitted F-1,
                  UK Pre-CAS, and Australia GS students rehearse 5+ spoken mock interviews before
                  their embassy slot.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Video className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-slate-900">
                  YouTube, TikTok &amp; Visa Bloggers
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Place your personal referral link inside visa checklists, F-1 funding guides, and
                  video descriptions. Applicants convert rapidly on our $5 Trial and $15 one-time
                  practice packs right before interview day.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                  <Users className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-slate-900">
                  University PSA &amp; ISA Student Clubs
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Share VisaPrepAI in your incoming Fall/Spring admitted-student guide and raise 10%
                  partner funds directly for your Pakistani or Indian Student Association events.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="border-t border-slate-100 bg-slate-50/70 py-12 sm:py-16">
          <div className="mx-auto max-w-[900px] px-4 sm:px-6">
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-blue-700 uppercase">
                <Award className="h-4 w-4" />
                <span>Partner Program FAQ</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Common Partnership Questions
              </h2>
            </div>

            <div className="mt-8 space-y-4">
              {PARTNER_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
                >
                  <h3 className="text-base font-bold text-slate-900">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
