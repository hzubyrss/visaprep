import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, GraduationCap } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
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
    desc: "Articulate measurable research impact, financial need stewardship, and home-country contribution plans.",
    href: "/dashboard/start?category=academic",
  },
  {
    title: "Student Visa Credibility (F-1 & UK Route)",
    desc: "Connect your academic program directly to university rationale, tuition funding, and post-study career goals.",
    href: "/visa-interview/usa/f1",
  },
  {
    title: "Graduate & Thesis Defense Q&A",
    desc: "Defend methodology, literature gaps, and practical limitations under polite academic probing.",
    href: "/dashboard/start?category=academic",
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

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <SiteHeader />
      <main className="mx-auto max-w-6xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#0F766E]/10 px-3 py-1 text-xs font-semibold text-[#0F766E]">
            <GraduationCap className="h-3.5 w-3.5" />
            Academic &amp; University Preparation
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#0F172A]">
            Academic, Scholarship &amp; Student Panel Interviews
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Rehearse admissions committee conversations, graduate faculty interviews, and student
            visa credibility sessions with structured follow-ups tailored to your degree plan.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {ACADEMIC_TOPICS.map((item) => (
            <div key={item.title} className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] p-7">
              <div>
                <h2 className="text-lg font-bold text-[#0F172A]">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
              </div>
              <Link
                href={item.href}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] hover:underline"
              >
                Start Academic Practice <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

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
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F766E]" />
                {point}
              </div>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
