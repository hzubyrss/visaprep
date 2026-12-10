import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, FileCheck2 } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site";

const CURATED_ROLES: Record<
  string,
  {
    title: string;
    field: string;
    summary: string;
    competencies: string[];
    sampleQuestions: string[];
    faqs: { q: string; a: string }[];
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
      "How do you handle schema migrations or backward compatibility on an active production API?",
      "Describe a disagreement with a senior engineer or product manager and how you aligned on data.",
    ],
    faqs: [
      {
        q: "Are technical follow-up questions calibrated to seniority?",
        a: "Yes. You can configure Beginner, Realistic, or Advanced difficulty to practice either foundational engineering explanations or deeper distributed-system trade-offs.",
      },
      {
        q: "Can I use my real stack or job description instead?",
        a: "Yes—launch the Custom Interview Builder from your dashboard to paste your exact stack, target company requirements, and role description.",
      },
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
      "How have you escalated a subtle change in a patient's vital signs before an emergency occurred?",
      "Walk me through how you catch medication or handoff errors during busy ward transitions.",
    ],
    faqs: [
      {
        q: "Does VisaPrep test communication tone as well as clinical sequence?",
        a: "Yes. Your readiness feedback reviews clarity, calm pacing, structured reasoning, and clear empathy alongside clinical prioritization.",
      },
      {
        q: "Can international nursing candidates rehearse here?",
        a: "Yes—practice calmly in spoken English across ward handoff, patient escalation, and behavioral hospital interview prompts.",
      },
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
      "How do you defend organic content investments to executives who prefer immediate paid ad attribution?",
      "Walk through how you prioritize crawl budget, canonical tags, and Core Web Vitals fixes with engineers.",
    ],
    faqs: [
      {
        q: "Does this cover both technical SEO and growth metrics?",
        a: "Yes. Follow-ups probe how you audit indexing/canonicals, structure landing pages, and report conversions using real analytics data.",
      },
      {
        q: "Can I tailor sessions for paid media or B2B marketing?",
        a: "Yes—use the Custom JD Interview Builder to paste any Growth Marketing, Performance Ads, or SEO Lead role description.",
      },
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
      "How would an operational change in inventory days flow across the income statement, balance sheet, and cash flow?",
      "Walk through how you present an uncomfortable forecast downward revision to business unit leads.",
      "Which revenue and cost assumptions do you stress-test first before an annual budget sign-off?",
    ],
    faqs: [
      {
        q: "Does the simulator challenge vague answers about financial metrics?",
        a: "Yes. If you skip explaining unit economics, variance drivers, or risk sensitivity, the interviewer asks targeted follow-ups.",
      },
      {
        q: "Can I customize it for corporate FP&A vs investment analysis?",
        a: "Yes—paste any target JD in your dashboard to align prompts strictly to corporate finance, treasury, or equity research.",
      },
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

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: role.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        <PageHeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Job Interviews", href: "/job-interview" },
            { label: role.field },
          ]}
          badge={role.field}
          title={role.title}
          description={role.summary}
          primaryCta={{
            label: `Start ${role.title.replace(" Interview Practice", "")} Practice`,
            href: `/dashboard/start?category=job&role=${slug}`,
          }}
          secondaryCta={{ label: "Paste Custom JD", href: "/dashboard/custom" }}
          imageSrc="/hero/practice-job-interview.jpg"
          imageAlt={`${role.title} mock voice session`}
          imageBadge="Role-Calibrated Voice Panel"
          highlights={["STAR Storytelling", "Adaptive Follow-ups", "Rubric Report"]}
        />

        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <section className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-8">
            <h2 className="text-xl font-bold text-[#0F172A]">Evaluated Competencies</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {role.competencies.map((c) => (
                <div key={c} className="flex items-center gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" />
                  {c}
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-[#0F172A]">
              <FileCheck2 className="h-5 w-5 text-[#2563EB]" />
              Sample Role-Specific Interview Prompts
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {role.sampleQuestions.map((q) => (
                <div
                  key={q}
                  className="flex items-start gap-2.5 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span>&ldquo;{q}&rdquo;</span>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-6">
            <div>
              <div className="text-sm font-bold text-[#0F172A]">
                Want stronger quantified answers?
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Read our STAR Method Guide showing before-and-after spoken examples.
              </p>
            </div>
            <Link
              href="/blog/star-method-job-interview-answers-with-examples"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
            >
              Read STAR Guide <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <section className="mt-12 space-y-4">
            <h2 className="text-xl font-bold text-[#0F172A]">Frequently Asked Questions</h2>
            {role.faqs.map((f) => (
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
