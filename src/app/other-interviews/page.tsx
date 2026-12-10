import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageSquare, Sparkles } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Custom AI Interview Studio — Tailored Role & Scenario Practice",
  description:
    "Create custom voice interview simulations from any job description, scholarship brief, executive presentation, or relocation panel on VisaPrep.",
  alternates: { canonical: "/other-interviews" },
};

const CUSTOM_PANELS = [
  {
    title: "Custom Scenario & Job Brief Builder",
    desc: "Paste any target role title, interviewer persona, seniority level, or interview brief and start a realistic adaptive voice simulation.",
    href: "/dashboard/custom",
    cta: "Open Custom Builder",
  },
  {
    title: "Relocation, Executive & Stakeholder Panels",
    desc: "Configure tailored rubrics for board updates, grant committees, client discovery calls, or relocation screenings with full transcript review.",
    href: "/dashboard/custom",
    cta: "Configure Panel Track",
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
        name: "Custom AI Interview Studio",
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
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Custom Studio" }]}
          badge="Bespoke Voice Scenarios"
          title="Custom AI Interview Studio"
          description="Beyond dedicated visa, career, and university tracks, VisaPrep lets you paste any role brief, interviewer persona, or scenario outline to practice adaptive voice interviews on demand."
          primaryCta={{ label: "Open Custom Builder", href: "/dashboard/custom" }}
          secondaryCta={{ label: "Browse Visa Tracks", href: "/visa-interview" }}
          imageSrc="/hero/practice-canada-visa.jpg"
          imageAlt="Applicant preparing custom interview scenario out loud on laptop"
          imageBadge="Custom Scenario Mode"
          highlights={["Any Brief or Role", "Configurable Persona", "11 Verified Languages"]}
        />

        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {CUSTOM_PANELS.map((p) => (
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
