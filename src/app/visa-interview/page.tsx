import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe, ShieldAlert } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Visa Interview Practice — US B1/B2, F-1 & International Visas",
  description:
    "Practice realistic visa interviews by voice with an adaptive AI interviewer. Launch with US B1/B2 and F-1, plus UK, Canada, Australia, and Schengen preparation.",
  alternates: { canonical: "/visa-interview" },
};

const DESTINATIONS = [
  {
    country: "United States",
    href: "/visa-interview/usa",
    badge: "Launch Focus",
    format: "Consular Oral Interview",
    visas: ["B1/B2 Visitor Visa", "F-1 Student Visa", "J-1 Exchange", "H-1B / L-1 Employment", "Immigrant Visa"],
  },
  {
    country: "United Kingdom",
    href: "/visa-interview/uk",
    badge: "Active",
    format: "Credibility & Document Preparation",
    visas: ["Standard Visitor Eligibility", "Student Route Credibility Interview"],
  },
  {
    country: "Canada",
    href: "/visa-interview/canada",
    badge: "Active",
    format: "Eligibility & Port-of-Entry Prep",
    visas: ["Visitor Visa (TRV)", "Study Permit Eligibility"],
  },
  {
    country: "Australia & Schengen",
    href: "/visa-interview/schengen",
    badge: "Active",
    format: "Genuine Stay & Embassy Prep",
    visas: ["Australia Subclass 600 Visitor", "Schengen Type C Short-Stay"],
  },
];

export default function VisaInterviewHubPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="mx-auto max-w-6xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <Globe className="h-3.5 w-3.5" />
            Category A — Visa Interview Preparation
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
            Realistic AI Visa Interview Practice
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Every destination conducts visa assessment differently — from brief in-person U.S.
            consular questioning to UK credibility interviews and Canadian eligibility reviews.
            VisaPrep adapts questionnaires, question banks, and rubrics per country.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {DESTINATIONS.map((d) => (
            <div key={d.country} className="rounded-2xl border border-slate-200 p-7">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">{d.country}</h2>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                  {d.badge}
                </span>
              </div>
              <div className="mt-1 text-xs font-semibold text-blue-600">{d.format}</div>
              <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
                {d.visas.map((v) => (
                  <li key={v}>&bull; {v}</li>
                ))}
              </ul>
              <Link
                href={d.href}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline"
              >
                Explore {d.country} practice
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10 flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-xs leading-5 text-slate-600">
          <ShieldAlert className="h-5 w-5 shrink-0 text-slate-500" />
          <p>
            VisaPrep is an independent educational simulation platform. It is not affiliated with
            any government embassy or consulate, does not offer immigration legal advice, and never
            predicts official visa approval chances.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
