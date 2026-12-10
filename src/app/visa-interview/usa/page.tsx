import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "US Visa Interview Preparation — B1/B2, F-1, J-1 & Employment",
  description:
    "Prepare for your U.S. Embassy consular interview with realistic two-way AI voice simulations, profile consistency checks, and clear structured feedback.",
  alternates: { canonical: "/visa-interview/usa" },
};

const US_VISAS = [
  {
    code: "B1/B2",
    title: "US B1/B2 Visitor Visa Interview",
    desc: "Business meetings, conferences, tourism, and family visits. Focuses on concise travel purpose, itinerary specificity, funding clarity, and home-country ties.",
    href: "/visa-interview/usa/b1-b2",
  },
  {
    code: "F-1",
    title: "US F-1 Student Visa Interview",
    desc: "University admissions, academic plan coherence, tuition funding, and post-graduation home-market career goals.",
    href: "/visa-interview/usa/f1",
  },
  {
    code: "J-1",
    title: "US J-1 Exchange Visitor Visa",
    desc: "Cultural and educational exchange objectives, program sponsor clarity, and return obligations.",
    href: "/dashboard/start?category=visa",
  },
  {
    code: "H-1B / L-1",
    title: "US Employment & Immigrant Visas",
    desc: "Specialty occupation duties, employer details, credentials, and factual alignment with petitions.",
    href: "/dashboard/start?category=visa",
  },
];

export default function UsaVisaPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="mx-auto max-w-5xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-xs font-semibold uppercase tracking-wider text-blue-600">
          United States Consular Practice
        </div>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          US Visa Interview Preparation
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          U.S. consular interviews are typically concise, direct, and focused on clarity and
          consistency. Practice answering out loud so you stay calm, truthful, and specific.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {US_VISAS.map((v) => (
            <div key={v.code} className="rounded-2xl border border-slate-200 p-6">
              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                {v.code}
              </span>
              <h2 className="mt-3 text-lg font-bold text-slate-900">{v.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{v.desc}</p>
              <Link
                href={v.href}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline"
              >
                Start preparation <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
