import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Compass,
  Mic,
  Scale,
  ShieldAlert,
  Sparkles,
  XCircle,
} from "lucide-react";
import { HeroBackgroundBackdrop } from "@/components/HeroBackgroundBackdrop";
import { LandingFaqSection } from "@/components/landing/LandingFaqSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "Best AI Visa Mock Interview vs. $300–$450+ Human Coaching | VisaPrepAI",
  absoluteTitle: true,
  description:
    "Compare 24/7 real-time two-way AI voice consular roleplay (Free 3-Min Diagnostic, $5 Trial, $15 Pack) against $300–$450+ human mock sessions and static PDF question lists.",
  path: "/ai-visa-mock-interview",
  image: "/media/screenshots/visaprep-interview-room.webp",
  imageAlt:
    "Comparison of VisaPrepAI live two-way AI voice visa mock interviews versus human coaching and static PDFs",
});

interface ComparisonRow {
  criterion: string;
  visaprepAi: string;
  humanCoach: string;
  staticPdfs: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: "Typical Cost",
    visaprepAi: "1 Free 3-Min Diagnostic • $5 (2 Credits) • $15 (10 Credits) • Starter $19/mo • Pro $49/mo",
    humanCoach: "$300 – $450+ USD for a single 30-to-45 minute video call",
    staticPdfs: "$0 free blogs, Telegram PDFs & passive YouTube videos",
  },
  {
    criterion: "Spoken Pressure & Follow-Ups",
    visaprepAi: "Real-time two-way voice AI probes vague answers & interrupts rambling automatically",
    humanCoach: "Realistic 1-on-1 pressure, but limited to 1 scheduled call unless you pay $300+ again",
    staticPdfs: "Zero spoken pressure—silent reading encourages stiff memorized monologues",
  },
  {
    criterion: "Availability & Repeat Iterations",
    visaprepAi: "Instant 24/7 on laptop or mobile browser—re-test weak answers 10 times before sleeping",
    humanCoach: "3 to 10 day calendar wait; difficult to rebook 48 hours before an emergency slot",
    staticPdfs: "Available anytime, but gives zero feedback on how your own story sounds out loud",
  },
  {
    criterion: "Practice Languages Supported",
    visaprepAi: "11 live voice languages (English, Urdu, Hindi, Punjabi, Bengali, Arabic, Spanish & more)",
    humanCoach: "Almost exclusively English-only coaches",
    staticPdfs: "Scattered translated blogs with no interactive listening or voice check",
  },
  {
    criterion: "Scoring & Transcript Feedback",
    visaprepAi: "Instant full transcript + 4-pillar rubric (Clarity, Consistency, Home Ties, Financial Credibility)",
    humanCoach: "Verbal notes at the end of the call (rarely line-by-line across repeat attempts)",
    staticPdfs: "None—impossible to spot your own filler words or DS-160 contradictions",
  },
  {
    criterion: "Country & Visa Specialization",
    visaprepAi: "US (B1/B2, F-1, J-1, H-1B, 214b), UK Pre-CAS, Australia GS, Canada & Schengen",
    humanCoach: "Usually specialized in U.S. visas only",
    staticPdfs: "Outdated generic lists mixing different visa rules together",
  },
];

const RUBRIC_PILLARS = [
  {
    number: "Pillar 01",
    name: "Clarity & Consular Pacing",
    summary:
      "Most embassy interviews last 90 seconds to 3.5 minutes. Our rubric measures whether you answer the exact question in sentence one and finish cleanly in 12–20 seconds instead of rambling.",
  },
  {
    number: "Pillar 02",
    name: "Consistency (DS-160 / I-20 / CAS)",
    summary:
      "Cross-examines your spoken dates, monthly income, university modules, U.S. relatives, and prior travel against your preparation profile so accidental contradictions never reach the window.",
  },
  {
    number: "Pillar 03",
    name: "Home Ties & Return Logic",
    summary:
      "Evaluates whether your employment, registered business, family obligations, or post-graduation home-country career ROI overcome non-immigrant skepticism.",
  },
  {
    number: "Pillar 04",
    name: "Financial Credibility",
    summary:
      "Tests effortless spoken command of net tuition after scholarships, sanctioned education loans, sponsor annual tax income, or self-funded trip budgets.",
  },
];

const BUYER_GUIDE_FAQS = [
  {
    q: "How is VisaPrepAI different from asking a generic text chatbot visa questions?",
    a: "Typing answers into a text chatbot lets you edit sentences for three minutes—which never happens at a live embassy booth. VisaPrepAI uses real-time two-way voice consular roleplay tuned to 90-second embassy pacing, interrupts vague phrasing with skeptical follow-ups, and grades your spoken transcript across our 4-pillar readiness rubric.",
  },
  {
    q: "When is a $300–$450+ human consultant or immigration lawyer still worth hiring?",
    a: "If your case involves complex legal inadmissibility waivers, criminal/immigration violations, employment petition RFE drafting, or formal legal advice, you should always consult a licensed immigration attorney. For spoken communication practice, nerves, DS-160 recall, and daily repetition across 5–10 mock rounds, VisaPrepAI delivers instant 24/7 rehearsal at a fraction of the cost.",
  },
  {
    q: "Can I test VisaPrepAI for free before buying a credit pack or plan?",
    a: "Yes. Every new account receives 1 Free 3-Minute Diagnostic session immediately upon passwordless sign-in (Continue with Google or 6-digit email code), plus you can explore our interactive public demo (/demo).",
  },
  {
    q: "Which VisaPrepAI pack or subscription should I choose?",
    a: "Most individual visa applicants with an appointment in the next 1 to 3 weeks choose a one-time credit pack—either the $5 1-Interview Trial Pack (2 Credits) or the $15 10-Credit Pack (10 Credits), or $39 (30 Credits) for families—with no recurring billing. Ongoing learners can pick Starter ($19/mo) or Pro ($49/mo), and agencies can use Business ($199/mo for +250 credits/mo).",
  },
  {
    q: "Does VisaPrepAI guarantee that I will pass my visa interview?",
    a: "No—and you should distrust any human coach or AI tool that claims a 'guaranteed visa'. VisaPrepAI is an independent educational communication simulator unaffiliated with any government embassy. Official visa decisions belong exclusively to government consular officers.",
  },
];

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "AI Visa Mock Interview Buyer's Guide",
      item: `${SITE_URL}/ai-visa-mock-interview`,
    },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: BUYER_GUIDE_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "VisaPrepAI Real-Time Two-Way AI Voice Visa Mock Interview Simulator",
  description:
    "24/7 adaptive voice consular roleplay simulator with 4-pillar readiness scoring across Clarity, Consistency, Home Ties, and Financial Credibility.",
  serviceType: "AI Visa Mock Interview Software",
  url: `${SITE_URL}/ai-visa-mock-interview`,
  provider: {
    "@type": "Organization",
    name: "VisaPrepAI",
    url: SITE_URL,
  },
};

export default function AiVisaMockInterviewComparisonPage() {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }}
      />

      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pt-24 pb-14 sm:pt-28 sm:pb-20">
          <HeroBackgroundBackdrop />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#64748B]"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#2563EB] hover:underline">
                Home
              </Link>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#0F172A]">AI Visa Mock Interview Guide</span>
            </nav>

            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-2xs">
                  <Scale className="h-3.5 w-3.5 text-[#0D9488]" />
                  <span>2027 Visa Interview Prep Buyer&apos;s Guide &amp; Comparison</span>
                </div>

                <h1 className="mt-4 text-3xl font-extrabold leading-[1.13] tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.9rem]">
                  Real-Time AI Voice Visa Mock Interviews vs. $300–$450+ Human Coaching &amp; Static PDFs
                </h1>

                <p className="mt-4 max-w-2xl text-[15.5px] leading-7 text-[#475569] sm:text-[17px]">
                  Silent blog reading cannot cure voice hesitation at a busy embassy window—and a
                  single $350 ex-officer Zoom call leaves no room to re-test your improved answers
                  five days later. See how <strong>24/7 two-way AI consular voice roleplay</strong>{" "}
                  compares, how our 4-pillar rubric works, and how to test your baseline free in 3
                  minutes.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa"
                    rel="nofollow"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-8px_rgba(37,99,235,0.55)] transition hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                  >
                    <Mic className="h-4 w-4" />
                    <span>Start 1 Free 3-Min Voice Diagnostic</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/demo"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-3.5 text-sm font-semibold text-[#0F172A] shadow-2xs transition hover:border-[#2563EB]/40 hover:bg-[#F8FAFC]"
                  >
                    <span>Watch Live Simulator Demo</span>
                  </Link>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-[#0F172A]">
                  {[
                    "1 Free 3-Minute Diagnostic",
                    "$5 Trial Pack (2 Credits) • $15 Pack (10 Credits)",
                    "Starter $19/mo • Pro $49/mo",
                    "11 Spoken Languages (English, Urdu, Hindi & more)",
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 shadow-2xs"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" />
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[28px] border border-[#E2E8F0] bg-[#071D45] p-3.5 text-white shadow-[0_24px_60px_-18px_rgba(7,29,69,0.45)]">
                  <div className="overflow-hidden rounded-[18px] border border-white/15 bg-slate-900">
                    <img
                      src="/media/screenshots/visaprep-interview-room.webp"
                      alt="VisaPrepAI live two-way voice consular mock interview workspace"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-3.5 rounded-[18px] border border-white/15 bg-white/8 p-4">
                    <div className="flex items-center justify-between text-xs font-bold text-sky-300">
                      <span>Why Repetition Wins</span>
                      <span className="inline-flex items-center gap-1 text-emerald-300">
                        <Sparkles className="h-3.5 w-3.5" /> 10 Rounds = $15
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-6 text-slate-200 sm:text-sm">
                      Confidence comes from hearing yourself fix weak phrasing across 4 to 10 live
                      spoken iterations—not from a single high-stress call or memorizing static PDFs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Side-by-Side Comparison Matrix */}
        <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <Scale className="h-4 w-4" />
                <span>Side-by-Side Comparison</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                How AI Voice Consular Roleplay Compares to Traditional Options
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-base">
                Evaluate cost, spoken realism, follow-up adaptability, and multilingual support side
                by side:
              </p>
            </div>

            <div className="mt-8 overflow-x-auto rounded-3xl border border-[#E2E8F0] bg-white shadow-2xs">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#071D45] text-white">
                    <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-sky-200">
                      Evaluation Factor
                    </th>
                    <th className="bg-[#1D4ED8] px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-white">
                      VisaPrepAI (Live Voice AI)
                    </th>
                    <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-slate-200">
                      Human Mock Coach ($300–$450+)
                    </th>
                    <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-slate-200">
                      Static PDFs &amp; YouTube Lists
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.criterion} className="align-top">
                      <td className="px-6 py-4 font-extrabold text-[#0F172A]">{row.criterion}</td>
                      <td className="bg-[#EFF6FF]/45 px-6 py-4 font-medium text-[#0F172A]">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                          <span>{row.visaprepAi}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[#475569]">{row.humanCoach}</td>
                      <td className="px-6 py-4 text-[#64748B]">
                        <div className="flex items-start gap-2">
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                          <span>{row.staticPdfs}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* The 4-Pillar Scoring Rubric */}
        <section className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                  <BarChart3 className="h-4 w-4" />
                  <span>Inside the 4-Pillar Rubric</span>
                </div>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                  Objective Scoring Built Around Real Consular Verification
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#475569]">
                  Generic chat tools praise every answer. VisaPrepAI grades every completed session
                  against four strict consular communication pillars—pinpointing the exact sentence
                  where you hesitated, over-explained, or left a funding gap.
                </p>
                <div className="mt-6 overflow-hidden rounded-3xl border border-[#E2E8F0] shadow-sm">
                  <img
                    src="/media/screenshots/visaprep-report.webp"
                    alt="VisaPrepAI 4-pillar readiness rubric report screen"
                    className="w-full object-cover"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                {RUBRIC_PILLARS.map((p) => (
                  <article
                    key={p.name}
                    className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
                  >
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
                      {p.number}
                    </span>
                    <h3 className="mt-2 text-lg font-extrabold text-[#0F172A]">{p.name}</h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#475569]">{p.summary}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Transparent Pricing Summary Banner */}
        <section className="border-b border-[#E2E8F0] bg-[#071D45] py-14 text-white sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold text-sky-200">
                Start With 1 Free 3-Minute Diagnostic
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                Pay Only for the Practice You Need—From $5
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-200 sm:text-base">
                Test your live microphone and receive a baseline diagnostic free. Then pick a
                one-time credit pack (<strong>$5 Trial [2 Credits]</strong>,{" "}
                <strong>$15 Intensive [10 Credits]</strong>, or <strong>$39 Complete [30 Credits]</strong>)
                or a monthly plan (<strong>Starter $19/mo</strong>, <strong>Pro $49/mo</strong>,{" "}
                <strong>Business $199/mo</strong>).
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa"
                  rel="nofollow"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-extrabold text-[#0F172A] transition hover:bg-sky-50 sm:w-auto"
                >
                  <span>Start Free 3-Min Diagnostic</span>
                  <ArrowRight className="h-4 w-4 text-[#2563EB]" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20 sm:w-auto"
                >
                  Compare All Credit Packs &amp; Plans
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <LandingFaqSection
          config={{
            eyebrow: "Buyer's Guide FAQs",
            heading: "AI Visa Mock Interview vs. Human Coaching FAQs",
            subtitle:
              "Honest answers on how voice AI works, when to hire legal counsel, and how packs are priced.",
            items: BUYER_GUIDE_FAQS,
          }}
        />

        {/* Related Hubs & Disclaimer */}
        <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 lg:col-span-7">
                <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0F172A]">
                  <Compass className="h-4 w-4 text-[#2563EB]" />
                  <span>Jump Straight Into Your Visa Track</span>
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <Link
                    href="/f1-visa"
                    className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                  >
                    <div className="text-sm font-bold text-[#0F172A]">US F-1 Student</div>
                    <p className="mt-1 text-xs text-[#64748B]">Form I-20 math &amp; university fit</p>
                  </Link>
                  <Link
                    href="/b1-b2-visa"
                    className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                  >
                    <div className="text-sm font-bold text-[#0F172A]">US B1/B2 Visitor</div>
                    <p className="mt-1 text-xs text-[#64748B]">Tourism, family &amp; business</p>
                  </Link>
                  <Link
                    href="/visa-interview"
                    className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                  >
                    <div className="text-sm font-bold text-[#0F172A]">All Country Tracks</div>
                    <p className="mt-1 text-xs text-[#64748B]">USA, UK, Canada, Australia &amp; Schengen</p>
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 lg:col-span-5">
                <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0F172A]">
                  <BookOpen className="h-4 w-4 text-[#0D9488]" />
                  <span>Explore Regional &amp; Partner Hubs</span>
                </h2>
                <ul className="mt-4 divide-y divide-slate-100 text-sm font-semibold text-[#1E293B]">
                  <li className="py-2.5 first:pt-0">
                    <Link
                      href="/us-visa-interview-preparation-pakistan"
                      className="flex items-center justify-between gap-2 hover:text-[#2563EB]"
                    >
                      <span>US Visa Interview Prep Pakistan (Islamabad &amp; Karachi)</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                    </Link>
                  </li>
                  <li className="py-2.5">
                    <Link
                      href="/us-visa-interview-preparation-india"
                      className="flex items-center justify-between gap-2 hover:text-[#2563EB]"
                    >
                      <span>US Visa Interview Practice India (All 5 Consulates)</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                    </Link>
                  </li>
                  <li className="py-2.5 last:pb-0">
                    <Link
                      href="/for-consultants"
                      className="flex items-center justify-between gap-2 hover:text-[#2563EB]"
                    >
                      <span>For Study-Abroad &amp; Visa Consultants (10 Free Pilot Credits)</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 p-5 text-xs leading-6 text-amber-950">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <strong>Independent Educational Disclaimer:</strong> VisaPrepAI is an independent AI
                communication simulator and is not affiliated with any U.S., UK, Canadian,
                Australian, or Schengen government authority. We never provide legal advice or
                guarantee visa issuance.
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
