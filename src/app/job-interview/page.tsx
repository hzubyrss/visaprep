import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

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

export default function JobInterviewHubPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="mx-auto max-w-6xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
              <Briefcase className="h-3.5 w-3.5" />
              Category B — Job Interview Preparation
            </div>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
              Practice Role-Specific Job Interviews by Voice
            </h1>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Converse with an AI hiring manager tailored to your field, role, and seniority level.
              Receive competency scores across STAR storytelling, technical depth, problem-solving,
              and job-description alignment.
            </p>
          </div>
          <Link
            href="/dashboard/custom"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Sparkles className="h-4 w-4" />
            Build Custom JD Interview
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FIELDS.map((f) => (
            <div key={f.name} className="flex flex-col justify-between rounded-2xl border border-slate-200 p-6">
              <div>
                <h2 className="text-base font-bold text-slate-900">{f.name}</h2>
                <p className="mt-2 text-sm text-slate-600">{f.sampleRoles}</p>
              </div>
              <Link
                href={f.slug ? `/job-interview/${f.slug}` : "/dashboard/jobs"}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline"
              >
                Practice now <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
