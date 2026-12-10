"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { VisaPrepLogo } from "@/components/VisaPrepLogo";

interface NavDropdownItem {
  href: string;
  label: string;
  desc: string;
}

interface NavGroup {
  label: string;
  href: string;
  items?: NavDropdownItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: "Visa Practice",
    href: "/visa-interview",
    items: [
      {
        href: "/visa-interview/usa/b1-b2",
        label: "US B1/B2 Visitor Visa",
        desc: "Tourism, family visit & business travel prep",
      },
      {
        href: "/visa-interview/usa/f1",
        label: "US F-1 Student Visa",
        desc: "University plan, funding & return ties",
      },
      {
        href: "/visa-interview/uk",
        label: "UK Visa Interview",
        desc: "Student Route credibility & Standard Visitor",
      },
      {
        href: "/visa-interview/canada",
        label: "Canada Visa Interview",
        desc: "Study Permit & Visitor (TRV) eligibility",
      },
      {
        href: "/visa-interview",
        label: "All Destination Visas",
        desc: "US, UK, Canada, Australia & Schengen hub",
      },
    ],
  },
  {
    label: "Job Interviews",
    href: "/job-interview",
    items: [
      {
        href: "/job-interview",
        label: "All 10+ Career Fields",
        desc: "STAR behavioral & technical mock panels",
      },
      {
        href: "/job-interview/software-engineer",
        label: "Software Engineering",
        desc: "Architecture, debugging & product trade-offs",
      },
      {
        href: "/job-interview/nurse",
        label: "Healthcare & Nursing",
        desc: "Clinical judgment & patient communication",
      },
      {
        href: "/job-interview/financial-analyst",
        label: "Banking & Finance",
        desc: "Valuation, FP&A & structured analysis",
      },
    ],
  },
  {
    label: "Academic",
    href: "/academic-interview",
    items: [
      {
        href: "/academic-interview",
        label: "University Admissions",
        desc: "Undergraduate, graduate & scholarship panels",
      },
      {
        href: "/visa-interview/usa/f1",
        label: "F-1 Academic Credibility",
        desc: "Program selection & academic readiness",
      },
      {
        href: "/other-interviews",
        label: "Custom & Thesis Defense",
        desc: "Build bespoke interview prompts in seconds",
      },
    ],
  },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Mobile App", href: "/downloads" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <VisaPrepLogo />

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {NAV_GROUPS.map((group) =>
            group.items ? (
              <div key={group.href} className="group relative">
                <Link
                  href={group.href}
                  className="inline-flex items-center gap-1 py-2 text-sm font-medium text-slate-700 transition hover:text-[#2563EB]"
                >
                  {group.label}
                  <ChevronDown className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:rotate-180 group-hover:text-[#2563EB]" />
                </Link>
                <div className="pointer-events-none invisible absolute left-0 top-full z-50 w-72 pt-2 opacity-0 transition-all duration-150 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100">
                  <div className="rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-xl ring-1 ring-slate-900/5">
                    {group.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block rounded-xl px-3.5 py-2.5 transition hover:bg-[#F8FAFC]"
                      >
                        <div className="text-sm font-semibold text-[#0F172A]">{item.label}</div>
                        <div className="mt-0.5 text-xs text-slate-500">{item.desc}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={group.href}
                href={group.href}
                className="text-sm font-medium text-slate-700 transition hover:text-[#2563EB]"
              >
                {group.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/login"
            className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] transition hover:bg-[#F8FAFC]"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="rounded-xl bg-[#2563EB] px-4.5 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1D4ED8]"
          >
            Start Free
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] text-slate-700 hover:bg-[#F8FAFC] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E2E8F0] bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_GROUPS.map((group) => (
              <div key={group.href} className="border-b border-slate-100 py-1.5 last:border-b-0">
                <Link
                  href={group.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-2 text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
                >
                  {group.label}
                </Link>
                {group.items && (
                  <div className="mt-1 grid gap-1 pl-3">
                    {group.items.slice(0, 4).map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="rounded-lg px-2 py-1.5 text-xs font-medium text-slate-600 hover:bg-[#F8FAFC] hover:text-[#2563EB]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-center text-sm font-semibold text-[#0F172A]"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                onClick={() => setOpen(false)}
                className="rounded-xl bg-[#2563EB] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Start Free
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
