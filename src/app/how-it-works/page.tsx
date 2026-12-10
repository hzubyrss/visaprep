import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "How It Works — Real-Time AI Voice Interview Simulation",
  description:
    "Learn how VisaPrep conducts realistic voice interviews with adaptive follow-up questions, encrypted preparation profiles, and structured rubric assessments.",
  alternates: { canonical: "/how-it-works" },
};

const STEPS = [
  {
    num: "01",
    title: "Select Your Track & Complete Your Profile",
    desc: "Choose Visa Interview Preparation (US B1/B2, US F-1, UK, Canada, Schengen) or Job Interview Preparation across 10 career fields — or paste any custom job description. Complete a concise preparation questionnaire encrypted at rest.",
    img: "/media/screenshots/visaprep-setup.webp",
    alt: "VisaPrep 6-step interview setup wizard screen",
  },
  {
    num: "02",
    title: "Converse Naturally with Adaptive AI Voice",
    desc: "Test your microphone and speakers, pick difficulty and duration, and speak naturally over low-latency bidirectional audio. The AI listens, cross-checks your profile, handles natural interruption, and asks relevant follow-ups.",
    img: "/media/screenshots/visaprep-interview-room.webp",
    alt: "VisaPrep live AI voice interview room",
  },
  {
    num: "03",
    title: "Review Evidence-Backed Readiness Reports",
    desc: "Receive a structured report tailored to your category rubric: dimension breakdown scores, strengths, weak-answer flags citing your spoken reply, upgraded example phrasing, and one-click retry drills.",
    img: "/media/screenshots/visaprep-report.webp",
    alt: "VisaPrep structured readiness assessment report",
  },
];

const FAQS = [
  {
    q: "Do I need any special hardware or software to practice?",
    a: "Just a modern browser (Chrome, Edge, Safari) with a microphone—or the VisaPrep Android app—plus a stable internet connection.",
  },
  {
    q: "What happens if I pause or want to refine an answer mid-session?",
    a: "Natural voice turn-taking supports conversational interruptions and gentle pacing so you stay focused on clarity rather than artificial timers.",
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
          title="How VisaPrep Prepares You for Real Spoken Interviews"
          description="Built around one universal live voice engine with strict privacy guardrails, country-first questionnaires, and transparent category-specific rubrics across web and Android."
          primaryCta={{ label: "Start Free Practice", href: "/register" }}
          secondaryCta={{ label: "Try Interactive Demo", href: "/demo" }}
          imageSrc="/media/screenshots/visaprep-interview-room.webp"
          imageAlt="Live VisaPrep voice interview interface with AI interviewer and mic check"
          imageBadge="Real Working Platform UI"
          highlights={["4 Free Starter Credits", "Encrypted at Rest", "11 Verified Languages"]}
        />

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {STEPS.map((s) => (
              <div
                key={s.num}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xs"
              >
                <div className="border-b border-slate-100 bg-slate-50">
                  <img
                    src={s.img}
                    alt={s.alt}
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <div className="text-xs font-extrabold tracking-wider text-[#2563EB]">
                    STEP {s.num}
                  </div>
                  <h2 className="mt-1.5 text-lg font-bold text-[#0F172A]">{s.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-8">
            <h2 className="text-xl font-bold text-[#0F172A]">Built-In Safeguards &amp; Sync</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Never stores passport or bank numbers",
                "Optional opt-in transcript & recording retention",
                "Immutable credit ledger with automatic failure refunds",
                "Shared OTP account & credits across Web and Android",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-xs leading-5 text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <section className="mt-12 space-y-4">
            <h2 className="text-xl font-bold text-[#0F172A]">Frequently Asked Questions</h2>
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border border-[#E2E8F0] p-6">
                <h3 className="font-semibold text-[#0F172A]">{f.q}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{f.a}</p>
              </div>
            ))}
          </section>

          <div className="mt-12 rounded-3xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-8 text-center">
            <h2 className="text-xl font-bold text-[#0F172A]">Experience it in 60 seconds</h2>
            <p className="mt-2 text-sm text-slate-600">
              Try our interactive browser preview or create a free account with 4 complimentary
              practice credits.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/demo"
                className="rounded-full bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Try Interactive Demo
              </Link>
              <Link
                href="/register"
                className="rounded-full border border-[#CBD5E1] bg-white px-6 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                Create Free Account
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
