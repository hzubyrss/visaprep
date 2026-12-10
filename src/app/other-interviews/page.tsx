import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageSquare, Sparkles } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "General & Custom AI Voice Interview Panels",
  description:
    "Practice general communication evaluations, relocation screenings, media/stakeholder briefings, executive presentations, or build your own custom interview panel on VisaPrep.",
  alternates: { canonical: "/other-interviews" },
};

const GENERAL_PANELS = [
  {
    title: "General Communication & Confidence Practice",
    desc: "Open-ended voice interviews evaluating structured speaking, clarity under follow-ups, and calm pacing.",
    href: "/dashboard/start?category=general",
    cta: "Launch General Practice",
  },
  {
    title: "Custom Scenario & Prompt Builder",
    desc: "Define any panel role, audience seniority, topic rubric, or pasted brief and practice immediately.",
    href: "/dashboard/custom",
    cta: "Open Custom Builder",
  },
];

const CUSTOM_USE_CASES = [
  {
    title: "Relocation & Expatriate Screenings",
    desc: "Rehearse HR mobility calls covering cross-cultural readiness, assignment duration, and role expectations.",
  },
  {
    title: "Executive Stakeholder & Board Briefings",
    desc: "Practice defending annual budgets, product roadmaps, or quarterly turnarounds against pointed Q&A.",
  },
  {
    title: "Client Discovery & Consulting Pitches",
    desc: "Sharpen spoken scope discovery, objection handling, and concise proposal summaries under pressure.",
  },
  {
    title: "Spoken English Fluency Check-ins",
    desc: "Build everyday conversational ease and structured phrasing in realistic Q&A sessions.",
  },
  {
    title: "Grant & Nonprofit Committee Panels",
    desc: "Articulate community impact metrics, governance safeguards, and program budgets cleanly.",
  },
  {
    title: "Media & Podcast Guest Preparation",
    desc: "Stay on-message when answering unexpected follow-ups calmly without rambling.",
  },
];

const FAQS = [
  {
    q: "How does the Custom Scenario Builder work?",
    a: "Enter your interviewer persona (for example, 'VP of Product' or 'Scholarship Chair'), paste your notes or brief, pick your preferred language and difficulty, and launch a live voice session in seconds.",
  },
  {
    q: "Do custom sessions include full transcripts and feedback?",
    a: "Yes. Like Visa and Job tracks, every custom session produces an evidence-backed evaluation report, dimension scores, and a searchable transcript.",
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
      name: "General & Custom Panels",
      item: `${SITE_URL}/other-interviews`,
    },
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

export default function OtherInterviewsPage() {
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
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "General & Custom Panels" }]}
          badge="General & Bespoke Voice Panels"
          title="General & Custom AI Voice Interviews"
          description="Beyond embassy visas and structured career tracks, VisaPrep supports general speaking assessments, relocation briefings, client discovery rehearsals, and fully customized interview scenarios."
          primaryCta={{ label: "Open Custom Builder", href: "/dashboard/custom" }}
          secondaryCta={{ label: "General Speaking Track", href: "/dashboard/start?category=general" }}
          imageSrc="/hero/practice-canada-visa.jpg"
          imageAlt="Applicant preparing custom communication scenario out loud on laptop"
          imageBadge="Custom Scenario Mode"
          highlights={["Any Topic or Brief", "Configurable Persona", "11 Verified Languages"]}
        />

        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {GENERAL_PANELS.map((p) => (
              <div
                key={p.title}
                className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] p-7 transition hover:border-[#2563EB]/35 hover:shadow-sm"
              >
                <div>
                  <MessageSquare className="h-6 w-6 text-[#0D9488]" />
                  <h2 className="mt-3 text-xl font-bold text-[#0F172A]">{p.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{p.desc}</p>
                </div>
                <Link
                  href={p.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  {p.cta} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          <section className="mt-14">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
              <Sparkles className="h-3.5 w-3.5" />
              Popular Custom Use Cases
            </div>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#0F172A]">
              Six Real Scenarios Built in Under a Minute
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CUSTOM_USE_CASES.map((item) => (
                <div key={item.title} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                    <h3 className="text-sm font-bold text-[#0F172A]">{item.title}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12 space-y-4">
            <h2 className="text-xl font-bold text-[#0F172A]">Frequently Asked Questions</h2>
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border border-[#E2E8F0] p-6">
                <h3 className="font-semibold text-[#0F172A]">{f.q}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{f.a}</p>
              </div>
            ))}
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
