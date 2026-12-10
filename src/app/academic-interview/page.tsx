import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2 } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Academic & University Admission Interview Practice",
  description:
    "Prepare for university admissions, scholarship panels, F-1/Student Route credibility interviews, and graduate thesis discussions with VisaPrep AI voice coaching.",
  alternates: { canonical: "/academic-interview" },
};

const ACADEMIC_TOPICS = [
  {
    title: "University Admissions Interviews",
    desc: "Explain academic interests, coursework choices, faculty fit, and extracurricular leadership clearly.",
    href: "/dashboard/start?category=academic",
  },
  {
    title: "Scholarship & Fellowship Panels",
    desc: "Articulate measurable research impact, financial stewardship, and home-country contribution plans.",
    href: "/dashboard/start?category=academic",
  },
  {
    title: "Student Visa Credibility (F-1 & UK Route)",
    desc: "Connect your academic program directly to university rationale, tuition funding, and post-study career goals.",
    href: "/visa-interview/usa/f1",
  },
  {
    title: "Graduate & Thesis Defense Q&A",
    desc: "Defend research methodology, literature gaps, and practical limitations under polite academic probing.",
    href: "/dashboard/start?category=academic",
  },
];

const SAMPLE_QUESTIONS = [
  "Why does this specific department curriculum fit your research or professional objectives better than local programs?",
  "Tell us about an independent academic project or thesis where initial assumptions turned out wrong.",
  "If awarded this scholarship or admission, what skills do you aim to bring back to your field within five years?",
  "How do your quantitative or analytical courses prepare you for the workload of this degree?",
];

const FAQS = [
  {
    q: "How is an academic panel simulation different from a visa interview?",
    a: "Academic panels ask deeper questions about intellectual curiosity, coursework projects, research interests, and leadership impact rather than travel itinerary or short-term border screening.",
  },
  {
    q: "Can graduate and PhD applicants practice thesis defenses here?",
    a: "Yes. Choose Academic & University Panels or paste your abstract into the Custom Interview Builder for tailored methodology follow-ups.",
  },
  {
    q: "Should I practice both admissions and F-1 student visa tracks?",
    a: "Yes, especially if you already hold an admission letter (I-20 or CAS) and now want to rehearse crisp visa officer answers alongside scholarship interviews.",
  },
];

export default function AcademicInterviewPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Academic Interviews",
        item: `${SITE_URL}/academic-interview`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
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
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Academic Interviews" }]}
          badge="University & Scholarship Panel Prep"
          title="Academic, Scholarship & Student Panel Interviews"
          description="Rehearse admissions committee conversations, graduate faculty interviews, scholarship defense panels, and student visa credibility sessions with structured follow-ups tailored to your degree plan."
          primaryCta={{
            label: "Start Academic Practice",
            href: "/dashboard/start?category=academic",
          }}
          secondaryCta={{ label: "Try Free Demo", href: "/demo" }}
          imageSrc="/hero/practice-f1-student.jpg"
          imageAlt="Graduate student preparing university admissions and scholarship panel answers online"
          imageBadge="Admissions & Fellowship Panels"
          highlights={["Undergraduate & Grad", "Scholarships", "Thesis Methodology"]}
        />

        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {ACADEMIC_TOPICS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] p-7 transition hover:border-[#2563EB]/35 hover:shadow-sm"
              >
                <div>
                  <h2 className="text-lg font-bold text-[#0F172A]">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
                </div>
                <Link
                  href={item.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  Start Academic Practice <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          <section className="mt-12">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-[#0F172A]">
              <FileCheck2 className="h-5 w-5 text-[#2563EB]" />
              Common Academic &amp; Scholarship Panel Questions
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {SAMPLE_QUESTIONS.map((q) => (
                <div
                  key={q}
                  className="flex items-start gap-2.5 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span>&ldquo;{q}&rdquo;</span>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-12 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-8">
            <h2 className="text-xl font-bold text-[#0F172A]">Evaluated Academic Readiness Signals</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                "Program & university rationale specificity",
                "Funding & sponsorship transparency",
                "Concise methodology & subject explanation",
                "Clear post-graduation academic or career goals",
              ].map((point) => (
                <div key={point} className="flex items-center gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" />
                  {point}
                </div>
              ))}
            </div>
            <div className="mt-6 border-t border-slate-200 pt-4">
              <Link
                href="/blog/university-admissions-scholarship-interview-guide"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
              >
                Read the University &amp; Scholarship Preparation Guide <ArrowRight className="h-4 w-4" />
              </Link>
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
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
