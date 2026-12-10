import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, CheckCircle2, Sparkles } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Job Interview Practice Across 10+ Career Fields",
  description:
    "Practice role-specific behavioral STAR and technical voice interviews across Software Development, Healthcare, Finance, Sales, Engineering, and custom job descriptions.",
  alternates: { canonical: "/job-interview" },
};

const FIELDS = [
  { name: "Software Development & IT", sampleRoles: "React Developer, Full-Stack Software Engineer, Backend API, DevOps", slug: "software-engineer" },
  { name: "Engineering", sampleRoles: "Mechanical Engineer, Civil Project Engineer", slug: null },
  { name: "Healthcare & Nursing", sampleRoles: "Registered Nurse, Clinical Pharmacist", slug: "nurse" },
  { name: "Sales & Marketing", sampleRoles: "SEO Specialist, B2B Account Executive", slug: "digital-marketing" },
  { name: "Banking & Finance", sampleRoles: "Financial Analyst (FP&A), Risk & Compliance", slug: "financial-analyst" },
  { name: "Customer Support", sampleRoles: "Customer Success Manager, Technical Support", slug: null },
  { name: "Administration & HR", sampleRoles: "HR Business Partner, Talent Acquisition", slug: null },
  { name: "Hospitality", sampleRoles: "Hotel Operations Manager, Guest Experience", slug: null },
  { name: "Education", sampleRoles: "Secondary School Teacher, Academic Advisor", slug: null },
  { name: "General Entry-Level", sampleRoles: "Graduate Management Trainee, Early Career", slug: null },
];

const STAR_STEPS = [
  { code: "S / T", title: "Situation & Task (20%)", desc: "Set brief business context in 1–2 crisp sentences without drifting into company background." },
  { code: "A", title: "Personal Actions (60%)", desc: "Speak in first person ('I designed', 'I debugged') to highlight technical judgment and ownership." },
  { code: "R", title: "Measurable Result (20%)", desc: "Close with tangible metrics—latency drop, cost savings, risk avoided, or delivery milestone." },
];

const FAQS = [
  {
    q: "Can I practice for a specific job description I am applying to?",
    a: "Yes. Inside the Custom Job Builder, paste your exact job title, target seniority, and full job description so the AI hiring interviewer quizzes you specifically on those competencies.",
  },
  {
    q: "Does VisaPrep conduct both behavioral and technical interviews?",
    a: "Yes. Sessions adapt across STAR leadership/conflict storytelling as well as architecture, clinical safety, financial modeling, and channel attribution follow-ups.",
  },
  {
    q: "What feedback do I receive after a mock job interview?",
    a: "Every session outputs dimension scores, strengths, weak answer upgrades grounded in your exact spoken words, full transcript, and one-click retry drills.",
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
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Job Interviews" }]}
          badge="Career & Hiring Panel Simulator"
          title="Practice Role-Specific Job Interviews by Voice"
          description="Converse with an adaptive AI hiring manager tailored to your industry, role, and seniority level. Strengthen STAR storytelling, technical trade-off explanations, and executive clarity."
          primaryCta={{ label: "Start Free Job Practice", href: "/register" }}
          secondaryCta={{ label: "Custom JD Builder", href: "/dashboard/custom" }}
          imageSrc="/hero/practice-job-interview.jpg"
          imageAlt="Job candidate practicing career hiring interview answers out loud on laptop"
          imageBadge="STAR & Technical Panels"
          highlights={["10+ Career Fields", "Custom JD Input", "Competency Scoring"]}
        />

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <Briefcase className="h-3.5 w-3.5" />
                Industry Tracks
              </div>
              <h2 className="mt-1.5 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Choose Your Career Field or Role
              </h2>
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
                  <p className="mt-2 text-sm text-slate-600">{f.sampleRoles}</p>
                </div>
                <Link
                  href={f.slug ? `/job-interview/${f.slug}` : "/dashboard/jobs"}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  Practice {f.slug ? "this role" : "this field"} <ArrowRight className="h-4 w-4" />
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
                How VisaPrep Coaches Your STAR Storytelling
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

            <div className="mt-8 grid items-center gap-8 rounded-3xl border border-[#E2E8F0] bg-white p-7 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="text-xl font-bold text-[#0F172A]">
                  Targeting a Specific Role? Paste Any Job Posting
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Our custom interview builder analyzes your role title, seniority, key skills, and
                  pasted job description to ask realistic panel questions tailored to your actual
                  target company.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {["Tailored Follow-ups", "Rubric Alignment", "11 Languages"].map((pill) => (
                    <span key={pill} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" /> {pill}
                    </span>
                  ))}
                </div>
                <div className="mt-6">
                  <Link
                    href="/dashboard/custom"
                    className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                  >
                    Open Custom JD Builder <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] lg:col-span-5">
                <img
                  src="/media/screenshots/visaprep-setup.webp"
                  alt="VisaPrep setup screen configuring job tracks and custom interviews"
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
