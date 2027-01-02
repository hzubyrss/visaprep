import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, CheckCircle2, MessageSquare, Sparkles } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Job & Custom Interview Practice",
  description:
    "Practice role-specific STAR behavioral, technical, and custom job-description voice interviews across 10+ career fields with instant rubric feedback.",
  path: "/job-interview",
  image: "/hero/practice-job-interview.jpg",
  imageAlt: "Job candidate practicing career hiring interview answers out loud on laptop",
});

const FIELDS = [
  {
    name: "Software Development & IT",
    sampleRoles: "Full-Stack Engineer, React Developer, Backend API, DevOps & SRE",
    desc: "Rehearse distributed system trade-offs, production incident root-cause stories, API reliability metrics, and cross-functional engineering ownership.",
    slug: "software-engineer",
  },
  {
    name: "Healthcare & Nursing",
    sampleRoles: "Registered Nurse (RN), ICU/ER Nurse, Clinical Pharmacist",
    desc: "Practice patient-safety escalation scenarios, SBAR clinical handoffs, high-acuity triage prioritization, and compassionate family communication.",
    slug: "nurse",
  },
  {
    name: "Sales & Digital Marketing",
    sampleRoles: "SEO & Growth Specialist, Performance Marketer, B2B Account Executive",
    desc: "Explain organic acquisition experiments, CAC/ROAS attribution trade-offs, pipeline qualification, and revenue-backed campaign outcomes.",
    slug: "digital-marketing",
  },
  {
    name: "Banking & Corporate Finance",
    sampleRoles: "Financial Analyst (FP&A), Credit Risk, Audit & Compliance",
    desc: "Walk smoothly through three-statement variance drivers, forecast sensitivity assumptions, capital allocation memos, and executive stakeholder pushback.",
    slug: "financial-analyst",
  },
  {
    name: "Civil, Mechanical & Industrial Engineering",
    sampleRoles: "Project Engineer, Manufacturing QA, MEP & Site Operations",
    desc: "Articulate safety compliance, vendor schedule recovery, tolerance troubleshooting, and cost-reduction engineering changes clearly.",
    slug: null,
  },
  {
    name: "Customer Success & Technical Support",
    sampleRoles: "Customer Success Manager, Tier-2 Support, Implementation Lead",
    desc: "Demonstrate calm de-escalation during enterprise outages, renewal retention playbooks, and clear non-technical explanations.",
    slug: null,
  },
  {
    name: "People Operations & HR",
    sampleRoles: "HR Business Partner, Technical Recruiter, Talent Development",
    desc: "Rehearse sensitive employee-relations coaching, structured hiring calibration, and measurable retention initiatives.",
    slug: null,
  },
  {
    name: "Hospitality & Operations",
    sampleRoles: "Hotel Operations Lead, Airline & Guest Experience Supervisor",
    desc: "Practice service-recovery judgement, peak-shift team coordination, and international guest communication.",
    slug: null,
  },
  {
    name: "Education & Academic Advising",
    sampleRoles: "Subject Teacher, University Advisor, Curriculum Coordinator",
    desc: "Cover differentiated classroom instruction, student outcome tracking, and parent or faculty collaboration.",
    slug: null,
  },
  {
    name: "Graduate & Early-Career Rotational Tracks",
    sampleRoles: "Management Trainee, Junior Analyst, Internship Final Round",
    desc: "Turn capstone projects, internships, and society leadership into crisp, quantified STAR examples without rambling.",
    slug: null,
  },
];

const STAR_STEPS = [
  {
    code: "S / T",
    title: "Situation & Task (20%)",
    desc: "Set brief business or clinical context in 1–2 crisp sentences without drifting into generic company history.",
  },
  {
    code: "A",
    title: "Personal Actions (60%)",
    desc: "Speak in first person ('I profiled', 'I escalated') to highlight your own judgment, trade-offs, and ownership.",
  },
  {
    code: "R",
    title: "Measurable Result (20%)",
    desc: "Close with concrete outcomes—latency cut, error reduction, revenue impact, or safety milestone achieved.",
  },
];

const CUSTOM_SCENARIOS = [
  "International relocation & employer visa-sponsorship screening calls",
  "Pasted company job descriptions for niche product, data, or consulting roles",
  "Executive board, client pitch, or cross-functional stakeholder Q&A rehearsals",
  "Internal promotion panels and annual leadership readiness reviews",
];

const FAQS = [
  {
    q: "Can I paste an exact job description from LinkedIn or a company career page?",
    a: "Yes. Inside the Custom Interview Studio in your dashboard, enter your target role title, seniority, interviewer persona, and full job description so the AI hiring manager probes those exact competencies.",
  },
  {
    q: "Does VisaPrepAI conduct both behavioral STAR and technical follow-up questions?",
    a: "Yes. Sessions combine behavioral ownership prompts with adaptive follow-up questions on system design, clinical safety, financial assumptions, or growth attribution depending on your track.",
  },
  {
    q: "Do job interview tracks use the same account credits as visa interview practice?",
    a: "Yes. One account unlocks both our primary visa interview tracks and all career/custom interview modes using your shared One-Time Credit Pack ($5–$39), Starter ($19/mo), or Pro ($49/mo) balance.",
  },
];

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Job Interviews", item: `${SITE_URL}/job-interview` },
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

export default function JobInterviewHubPage() {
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
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Job & Custom Interviews" }]}
          badge="Career & Custom Hiring Simulator"
          title="Practice Role-Specific & Custom Job Interviews by Voice"
          description="Alongside our flagship visa preparation tracks, rehearse international hiring panels, relocation sponsorship screens, and pasted job descriptions with an adaptive AI hiring manager."
          primaryCta={{ label: "Create Free Account", href: "/register" }}
          secondaryCta={{ label: "Custom Interview Studio", href: "#custom-studio" }}
          imageSrc="/hero/practice-job-interview.jpg"
          imageAlt="Job candidate practicing career hiring interview answers out loud on laptop"
          imageBadge="STAR & Custom JD Panels"
          highlights={["10+ Career Fields", "Custom JD Studio", "Quantified STAR Rubric"]}
        />

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <Briefcase className="h-3.5 w-3.5" />
                Industry Tracks
              </div>
              <h2 className="mt-1.5 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Choose Your Career Field or Dedicated Role Guide
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Select a specialized role playbook below to review sample weak-vs-strong answers and
                rubric criteria, or jump directly into a voice simulation in your dashboard.
              </p>
            </div>
            <Link
              href="/blog/star-method-job-interview-answers-with-examples"
              className="text-sm font-semibold text-[#2563EB] hover:underline"
            >
              Read STAR Answer Examples &rarr;
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FIELDS.map((f) => (
              <div
                key={f.name}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 transition hover:border-[#2563EB]/35 hover:shadow-sm"
              >
                <div>
                  <h3 className="text-base font-bold text-[#0F172A]">{f.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-[#1D4ED8]">{f.sampleRoles}</p>
                  <p className="mt-2.5 text-xs leading-5 text-slate-600">{f.desc}</p>
                </div>
                <Link
                  href={f.slug ? `/job-interview/${f.slug}` : "/register?next=%2Fdashboard%2Fjobs"}
                  rel={f.slug ? undefined : "nofollow"}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  {f.slug ? `Explore ${f.name.split(" ")[0]} Guide` : "Practice this field"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                <Sparkles className="h-3.5 w-3.5" />
                Structured Communication
              </div>
              <h2 className="mt-1.5 text-2xl font-extrabold text-[#0F172A]">
                How VisaPrepAI Coaches Natural STAR Storytelling
              </h2>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {STAR_STEPS.map((s) => (
                <div key={s.code} className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                  <span className="inline-flex rounded-lg bg-[#EFF6FF] px-2.5 py-1 text-xs font-extrabold text-[#2563EB]">
                    {s.code}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#0F172A]">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{s.desc}</p>
                </div>
              ))}
            </div>

            {/* Consolidated Custom AI Interview Studio (absorbs /other-interviews) */}
            <div
              id="custom-studio"
              className="mt-10 grid scroll-mt-24 items-center gap-8 rounded-3xl border border-[#DBEAFE] bg-white p-7 shadow-2xs lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
                  <MessageSquare className="h-3.5 w-3.5" />
                  Custom AI Interview Studio
                </span>
                <h2 className="mt-3 text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                  Paste Any Job Description or Custom Scenario Brief
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Preparing for a specialized role, overseas employer sponsorship call, or executive
                  panel not listed above? Paste any job posting, interviewer persona, and seniority
                  level to launch a tailored live voice simulation in under a minute.
                </p>
                <ul className="mt-4 space-y-2 text-xs leading-5 text-slate-700">
                  {CUSTOM_SCENARIOS.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/register?next=%2Fdashboard%2Fcustom"
                    rel="nofollow"
                    className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                  >
                    Open Custom Studio <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/visa-interview"
                    className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
                  >
                    Looking for Visa Tracks?
                  </Link>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] lg:col-span-5">
                <img
                  src="/media/screenshots/visaprep-setup.webp"
                  alt="VisaPrepAI setup wizard configuring career roles and custom job descriptions"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#0F172A]">Frequently Asked Questions</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border border-[#E2E8F0] p-6">
                <h3 className="text-sm font-bold text-[#0F172A]">{f.q}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
