import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileCheck2,
  Sparkles,
} from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CURATED_JOB_ROLES, getCuratedJobRole } from "@/lib/job-roles";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return Object.keys(CURATED_JOB_ROLES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const role = getCuratedJobRole(slug);
  if (!role) return { title: "Job Interview Practice" };
  return {
    title: role.title,
    description: role.summary,
    alternates: { canonical: `/job-interview/${slug}` },
    openGraph: {
      title: role.title,
      description: role.summary,
      url: `${SITE_URL}/job-interview/${slug}`,
      images: [
        {
          url: `${SITE_URL}${role.heroImage}`,
          width: 1280,
          height: 720,
          alt: `${role.title} voice preparation session`,
        },
      ],
    },
  };
}

export default async function JobRoleLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = getCuratedJobRole(slug);
  if (!role) notFound();

  const roleShortName = role.title.replace(" Interview Practice", "");
  const siblingRoles = Object.entries(CURATED_JOB_ROLES)
    .filter(([key]) => key !== slug)
    .map(([key, val]) => ({ slug: key, title: val.title, field: val.field }));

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

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: role.title,
    provider: {
      "@type": "Organization",
      name: "VisaPrep",
      url: SITE_URL,
    },
    serviceType: "AI Job Interview Simulation",
    description: role.summary,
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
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
            label: `Start ${roleShortName} Practice`,
            href: `/register?next=${encodeURIComponent(`/dashboard/start?category=job&role=${slug}`)}`,
          }}
          secondaryCta={{
            label: "Paste Custom JD",
            href: "/register?next=%2Fdashboard%2Fcustom",
          }}
          imageSrc={role.heroImage}
          imageAlt={`${role.title} voice preparation session`}
          imageBadge="Role-Calibrated Voice Panel"
          highlights={["STAR Storytelling", "Adaptive Follow-ups", "Rubric Report"]}
        />

        <div className="mx-auto max-w-5xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
          {/* Quick Direct AEO Answer */}
          <section className="rounded-3xl border border-[#DBEAFE] bg-[#F8FAFC] p-7 sm:p-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              <Sparkles className="h-3.5 w-3.5" />
              What Hiring Panels Evaluate
            </div>
            <h2 className="mt-2 text-xl font-bold text-[#0F172A]">
              How Strong {roleShortName} Candidates Stand Out Out Loud
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-700">{role.aeoDirectAnswer}</p>
          </section>

          {/* Evaluated Competencies */}
          <section className="rounded-3xl border border-[#E2E8F0] bg-white p-7 sm:p-8">
            <h2 className="text-xl font-bold text-[#0F172A]">Core Evaluated Competencies</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {role.competencies.map((c) => (
                <div key={c} className="flex items-center gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Weak vs Strong Comparisons */}
          <section>
            <div className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
              Spoken Examples
            </div>
            <h2 className="mt-1.5 text-2xl font-bold text-[#0F172A]">
              Weak vs. Strong {roleShortName} Spoken Responses
            </h2>
            <div className="mt-6 space-y-6">
              {role.answerComparisons.map((item) => (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white"
                >
                  <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4 text-sm font-bold text-[#0F172A]">
                    &ldquo;{item.question}&rdquo;
                  </div>
                  <div className="grid gap-4 p-6 md:grid-cols-2">
                    <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-5">
                      <div className="text-xs font-bold uppercase tracking-wider text-rose-700">
                        Vague / Weak Reply
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-800">
                        &ldquo;{item.weakExample}&rdquo;
                      </p>
                    </div>
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
                      <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                        Clear, Quantified Reply
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-800">
                        &ldquo;{item.strongApproach}&rdquo;
                      </p>
                      <p className="mt-2.5 text-xs font-medium text-emerald-800">
                        Why it works: {item.whyItWorks}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Rubric Breakdown */}
          <section>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              <BarChart3 className="h-3.5 w-3.5" />
              Structured Feedback Rubric
            </div>
            <h2 className="mt-1.5 text-2xl font-bold text-[#0F172A]">
              Four Scored Readiness Dimensions
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {role.rubricDimensions.map((dim) => (
                <div
                  key={dim.name}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#0F172A]">{dim.name}</h3>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB] ring-1 ring-[#DBEAFE]">
                      {dim.weightNote}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-slate-600">{dim.focus}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Sample Prompts + Common Mistakes */}
          <div className="grid gap-8 lg:grid-cols-12">
            <section className="lg:col-span-7">
              <h2 className="flex items-center gap-2 text-xl font-bold text-[#0F172A]">
                <FileCheck2 className="h-5 w-5 text-[#2563EB]" />
                Sample Role-Specific Interview Prompts
              </h2>
              <div className="mt-4 space-y-3">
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

            <section className="rounded-3xl border border-amber-200 bg-amber-50/50 p-6 lg:col-span-5">
              <h2 className="flex items-center gap-2 text-base font-bold text-[#0F172A]">
                <AlertTriangle className="h-4.5 w-4.5 text-amber-600" />
                Common Mistakes to Avoid
              </h2>
              <ul className="mt-4 space-y-3 text-xs leading-5 text-slate-700">
                {role.commonMistakes.map((m) => (
                  <li key={m} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Guide Banner + Related Roles */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-6">
            <div>
              <div className="text-sm font-bold text-[#0F172A]">
                Want sharper STAR pacing and quantified phrasing?
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Read our STAR Method Guide with before-and-after spoken examples and follow-up drills.
              </p>
            </div>
            <Link
              href="/blog/star-method-job-interview-answers-with-examples"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
            >
              Read STAR Guide <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <section>
            <h2 className="text-base font-bold text-[#0F172A]">Explore Other Career Tracks</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {siblingRoles.map((item) => (
                <Link
                  key={item.slug}
                  href={`/job-interview/${item.slug}`}
                  className="rounded-2xl border border-[#E2E8F0] p-4 transition hover:border-[#2563EB]/40"
                >
                  <div className="text-[11px] font-semibold text-[#0D9488]">{item.field}</div>
                  <div className="mt-1 text-sm font-bold text-[#0F172A]">{item.title}</div>
                </Link>
              ))}
            </div>
          </section>

          <section className="space-y-4">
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
