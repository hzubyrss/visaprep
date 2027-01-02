import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Languages, Mic, ShieldAlert } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { PlatformPreviewGallery } from "@/components/PlatformPreviewGallery";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "How AI Visa Interview Practice Works",
  description:
    "See how VisaPrepAI runs realistic spoken visa interviews in 3 steps: guided profile setup, live adaptive AI voice follow-ups, and rubric feedback.",
  path: "/how-it-works",
  image: "/hero/practice-uk-visa.jpg",
  imageAlt: "Applicant rehearsing realistic consular interview questions on laptop",
});

const STEPS = [
  {
    num: "01",
    title: "Select Your Visa Track & Save Your Profile Once",
    desc: "Pick your home country and destination track—US B1/B2, US F-1, UK Student Route, Canada Study Permit/TRV, Australia Subclass 500/600, Schengen Type C, or Career Panels. Tap through a concise questionnaire covering travel purpose, dates, sponsor, and work/study ties. On repeat sessions, VisaPrepAI loads your saved profile automatically and simply asks you to confirm any updates.",
  },
  {
    num: "02",
    title: "Speak Naturally With an Adaptive AI Interviewer",
    desc: "Choose your preferred male or female interviewer persona, confirm your practice language (from 11 supported voice languages), test your microphone, and converse over low-latency two-way audio. The interviewer greets you appropriately for your local time of day, listens to your exact words, cross-checks your profile, and asks realistic consular follow-ups.",
  },
  {
    num: "03",
    title: "Review Evidence-Backed Readiness Rubrics",
    desc: "Immediately after your call ends, inspect a structured readiness report citing your spoken transcript line by line: dimension scores, consistency warnings where numbers or dates drifted, concise 2-to-3 sentence answer upgrades, and targeted retry prompts for weak questions.",
  },
];

const RUBRIC_PILLARS = [
  {
    dimension: "Profile & Form Consistency",
    whatItChecks:
      "Detects contradictions between your spoken answers and your saved questionnaire (trip length, university/employer name, tuition figures, or sponsor relationship).",
    whyItMatters:
      "At real embassy windows, mismatches against your submitted DS-160, CAS, Form I-20, or LOA trigger immediate credibility doubts.",
  },
  {
    dimension: "Directness & Consular Pacing",
    whatItChecks:
      "Measures whether you answer the exact question asked in the first sentence (10–25 seconds) rather than reciting 60-second memorized paragraphs.",
    whyItMatters:
      "U.S. consular interviews often last under 3 minutes; leading with clear facts helps officers verify intent quickly.",
  },
  {
    dimension: "Funding & Sponsor Clarity",
    whatItChecks:
      "Evaluates how specifically you explain who pays, their occupation/annual income, tuition deposits or savings, and realistic travel budgets.",
    whyItMatters:
      "Vague funding claims ('my uncle will manage everything') are among the most common avoidable weaknesses across visitor and student tracks.",
  },
  {
    dimension: "Home Ties & Composure",
    whatItChecks:
      "Reviews how calmly you articulate ongoing employment, approved leave, academic progression, or family commitments under rapid follow-up probing.",
    whyItMatters:
      "Demonstrates genuine temporary or student intent without sounding defensive or rehearsed.",
  },
];

const FAQS = [
  {
    q: "Do I need special hardware or app downloads to start?",
    a: "No. Any modern desktop or mobile browser (Chrome, Safari, Edge) with microphone access works out of the box, and your account syncs automatically across devices via Email OTP.",
  },
  {
    q: "Do I have to re-type my travel and sponsor details before every mock interview?",
    a: "No. Because visa applicants typically repeat the same visa track multiple times before embassy day, VisaPrepAI remembers your saved preparation profile and asks for a quick one-tap confirmation—or lets you edit individual fields—before selecting your session language.",
  },
  {
    q: "Can I switch languages during a live interview if I get stuck?",
    a: "Yes. You choose your starting language (such as English, Urdu, Hindi, Arabic, Punjabi, Bengali, Spanish, or French) right before the call begins, and you can ask the interviewer to switch languages mid-session without the interviewer going off track.",
  },
  {
    q: "Is creating an account free, and how do interview credits work?",
    a: "Creating your Free Account ($0) via Google or Email OTP includes 1 Free 3-Minute Diagnostic Voice Round, a saved visa profile, all destination guides, and our interactive /demo preview. Full live two-way AI voice sessions use credits from a One-Time Credit Pack ($5, $15, or $39) or a monthly Starter ($19/month) or Pro ($49/month) plan—and any session that fails to connect before speaking begins refunds its credit automatically.",
  },
  {
    q: "What are the limitations of AI visa interview practice?",
    a: "VisaPrepAI coaches spoken clarity, conciseness, and consistency with your own truthful facts. It cannot verify legal document admissibility, predict how an individual consular officer will rule, or substitute for official embassy instructions.",
  },
];

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "How It Works", item: `${SITE_URL}/how-it-works` },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HowItWorksPage() {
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
      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        <PageHeroBanner
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "How It Works" }]}
          badge="Platform Workflow"
          title="How VisaPrepAI Prepares You for Real Spoken Interviews"
          description="Built around a low-latency live voice simulator, reusable country-specific applicant profiles, and transparent four-pillar readiness rubrics."
          primaryCta={{ label: "Create Free Account", href: "/register" }}
          secondaryCta={{ label: "Watch Demo & Transcripts", href: "/demo" }}
          imageSrc="/hero/practice-uk-visa.jpg"
          imageAlt="Applicant rehearsing realistic consular interview questions on laptop"
          imageBadge="3-Step Voice Workflow"
          highlights={["Reusable Saved Profile", "Encrypted at Rest", "11 Voice Languages"]}
        />

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          {/* 3 Steps */}
          <div className="grid gap-6 lg:grid-cols-3">
            {STEPS.map((s) => (
              <div
                key={s.num}
                className="flex flex-col rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-2xs"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EFF6FF] text-sm font-extrabold text-[#2563EB]">
                  {s.num}
                </div>
                <h2 className="mt-4 text-lg font-bold text-[#0F172A]">{s.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* Interactive Product Screenshots */}
          <div className="mt-12">
            <div className="mb-2 text-center">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                Click Any Screen to Inspect Full Resolution
              </div>
            </div>
            <PlatformPreviewGallery />
          </div>

          {/* Sample Question -> AI Follow-up -> Rubric Breakdown */}
          <section className="mt-14 rounded-3xl border border-[#DBEAFE] bg-[#F8FBFF] p-7 sm:p-9">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <Mic className="h-3.5 w-3.5" />
                Inside a Live Turn
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold text-[#0F172A]">
                Example: From Spoken Answer to Actionable Rubric Feedback
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Unlike static flashcard lists, the AI interviewer reacts to what you actually say
                out loud and explains how to tighten rambling or ambiguous phrasing.
              </p>
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-3">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                <div className="text-xs font-bold uppercase text-slate-500">
                  1. Consular Prompt (US F-1)
                </div>
                <p className="mt-2 text-sm font-semibold text-[#0F172A]">
                  &ldquo;Good morning. Why did you choose this university over the other admits on
                  your shortlist, and how is your first year funded?&rdquo;
                </p>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5">
                <div className="text-xs font-bold uppercase text-amber-800">
                  2. Common Unfocused Reply
                </div>
                <p className="mt-2 text-sm text-slate-700">
                  &ldquo;It is a very famous university in the USA with great rankings and campus
                  life. My family has business savings so they will pay for everything.&rdquo;
                </p>
                <p className="mt-2 text-xs font-medium text-amber-900">
                  Flagged: Generic praise + missing Form I-20 dollar figure &amp; sponsor role.
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
                <div className="text-xs font-bold uppercase text-emerald-800">
                  3. Upgraded 2-Sentence Structure
                </div>
                <p className="mt-2 text-sm text-slate-800">
                  &ldquo;I chose Arizona State&apos;s MS in Robotics because its Embedded Control
                  lab directly extends my mechanical engineering capstone. My $54,000 first-year
                  I-20 cost is covered by a $12,000 department scholarship and my father&apos;s
                  verified textile export income.&rdquo;
                </p>
              </div>
            </div>
          </section>

          {/* 4-Pillar Scoring Rubric */}
          <section className="mt-14">
            <h2 className="text-2xl font-extrabold text-[#0F172A]">
              How Your Readiness Report Is Scored
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
              Every completed interview generates a transcript-grounded breakdown across four core
              communication dimensions tailored to your selected visa or career track:
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {RUBRIC_PILLARS.map((p) => (
                <div
                  key={p.dimension}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xs"
                >
                  <h3 className="text-base font-bold text-[#0F172A]">{p.dimension}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{p.whatItChecks}</p>
                  <p className="mt-2.5 text-xs font-medium text-[#1D4ED8]">
                    Why it matters: {p.whyItMatters}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Multilingual + Safeguards */}
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                <Languages className="h-4 w-4" />
                11 Live Voice Languages
              </div>
              <h2 className="mt-2 text-xl font-bold text-[#0F172A]">
                Practice in English or Clarify in Your Native Language
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Rehearse in English, Urdu, Hindi, Arabic, Punjabi, Bengali, Spanish, French, German,
                Portuguese, or Mandarin Chinese. If you want to test your underlying reasoning in
                Urdu or Hindi first—or switch back to crisp English mid-call—the AI interviewer
                transitions professionally while staying strictly on your visa interview track.
              </p>
            </div>

            <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <ShieldAlert className="h-4 w-4" />
                Built-In Privacy &amp; Honest Scope
              </div>
              <h2 className="mt-2 text-xl font-bold text-[#0F172A]">
                Safeguards &amp; Important Boundaries
              </h2>
              <div className="mt-3 space-y-2">
                {[
                  "Never asks for passport numbers, DS-160 barcodes, or bank account numbers",
                  "Encrypted preparation profiles with self-service JSON export & deletion",
                  "Automatic credit refund if a call drops before live conversation starts",
                  "Independent practice simulator—never guarantees visa issuance or legal outcomes",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 text-xs leading-5 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FAQs */}
          <section className="mt-14 space-y-4">
            <h2 className="text-2xl font-extrabold text-[#0F172A]">Frequently Asked Questions</h2>
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border border-[#E2E8F0] p-6">
                <h3 className="font-semibold text-[#0F172A]">{f.q}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{f.a}</p>
              </div>
            ))}
          </section>

          {/* Honest CTA */}
          <div className="mt-12 rounded-3xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-8 text-center">
            <h2 className="text-xl font-bold text-[#0F172A]">
              Preview a Sample Walkthrough or Set Up Your Profile
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
              Watch subtitled US B1/B2 and job interview recordings on our demo page, or create your
              free Email OTP account to save your visa profile and choose a practice plan when
              ready.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/demo"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Watch Sample Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                className="rounded-full border border-[#CBD5E1] bg-white px-6 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                View Plans &amp; Credit Packs
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
