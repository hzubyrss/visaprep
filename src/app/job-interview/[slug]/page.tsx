import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_URL } from "@/lib/site";

const CURATED_ROLES: Record<
  string,
  {
    title: string;
    field: string;
    summary: string;
    competencies: string[];
    sampleQuestions: string[];
  }
> = {
  "software-engineer": {
    title: "Software Engineer Interview Practice",
    field: "Software Development and IT",
    summary:
      "Rehearse system design trade-offs, production debugging walkthroughs, API architecture, and STAR behavioral engineering stories with an adaptive AI hiring manager.",
    competencies: [
      "System Design & Scalability Trade-offs",
      "Debugging & Root-Cause Investigation",
      "API & Database Reliability",
      "Cross-Functional Technical Alignment (STAR)",
    ],
    sampleQuestions: [
      "Walk me through a complex system or feature you designed end-to-end. What trade-offs did you make?",
      "Tell me about a high-impact production incident you helped diagnose and permanently prevent.",
    ],
  },
  nurse: {
    title: "Registered Nurse Interview Practice",
    field: "Healthcare and Nursing",
    summary:
      "Prepare for clinical triage scenarios, patient-safety protocols, empathetic family communication, and interdisciplinary hospital team interviews.",
    competencies: [
      "Clinical Triage & Prioritization Under Pressure",
      "Patient Safety & Escalation Protocols",
      "Compassionate Patient & Family Communication",
      "Multidisciplinary Teamwork",
    ],
    sampleQuestions: [
      "Describe a shift where multiple patients needed urgent care simultaneously. How did you prioritize safely?",
      "Tell me about a time you comforted an anxious patient or family member and built trust.",
    ],
  },
  "digital-marketing": {
    title: "Digital Marketing & SEO Specialist Interview Practice",
    field: "Sales and Marketing",
    summary:
      "Practice technical SEO root-cause audits, search intent strategy, content attribution, and proving marketing ROI to stakeholders.",
    competencies: [
      "Technical SEO & Crawl Diagnostics",
      "Search Intent & Content Architecture",
      "Analytics, Attribution & Pipeline ROI",
      "Engineering & Content Stakeholder Alignment",
    ],
    sampleQuestions: [
      "How do you diagnose a sudden 30% drop in non-branded organic traffic for a SaaS website?",
      "Share an SEO initiative you led from keyword strategy through measurable pipeline impact.",
    ],
  },
  "financial-analyst": {
    title: "Financial Analyst (FP&A) Interview Practice",
    field: "Banking and Finance",
    summary:
      "Practice variance analysis explanations, three-statement modeling discussions, sensitivity assumptions, and executive storytelling.",
    competencies: [
      "Three-Statement Financial Modeling",
      "Margin & Budget Variance Analysis",
      "Forecasting & Sensitivity Testing",
      "Executive Decision Support",
    ],
    sampleQuestions: [
      "Tell me about a time your financial model uncovered an unexpected margin variance or business risk.",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(CURATED_ROLES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const role = CURATED_ROLES[slug];
  if (!role) return { title: "Job Interview Practice" };
  return {
    title: role.title,
    description: role.summary,
    alternates: { canonical: `/job-interview/${slug}` },
  };
}

export default async function JobRoleLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = CURATED_ROLES[slug];
  if (!role) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Job Interviews", item: `${SITE_URL}/job-interview` },
      { "@type": "ListItem", position: 3, name: role.title, item: `${SITE_URL}/job-interview/${slug}` },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <SiteHeader />
      <main className="mx-auto max-w-5xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <nav className="text-xs text-slate-500">
          <Link href="/job-interview" className="hover:underline">Job Interviews</Link> /{" "}
          <span className="text-slate-900">{role.field}</span>
        </nav>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
          {role.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          {role.summary}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href={`/dashboard/start?category=job&role=${slug}`}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Start {role.title.replace(" Interview Practice", "")} Practice
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/dashboard/custom"
            className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Paste Your Own Job Description
          </Link>
        </div>

        <section className="mt-12 rounded-2xl border border-slate-200 p-7">
          <h2 className="text-lg font-bold text-slate-900">Evaluated Competencies</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {role.competencies.map((c) => (
              <div key={c} className="flex items-center gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-blue-600" />
                {c}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-7">
          <h2 className="text-lg font-bold text-slate-900">Sample Interview Prompts</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            {role.sampleQuestions.map((q) => (
              <li key={q} className="rounded-xl border border-slate-200 bg-white p-4">
                &ldquo;{q}&rdquo;
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
