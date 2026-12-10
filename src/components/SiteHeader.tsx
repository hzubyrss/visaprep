"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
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
        href: "/visa-interview/schengen",
        label: "Schengen & Australia",
        desc: "Type C short-stay & genuine stay prep",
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
  { label: "Blog", href: "/blog" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="sticky top-0 z-40">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <header className="mx-auto max-w-7xl px-3 pt-3 sm:px-6 lg:px-8">
        <div className="flex h-15 items-center justify-between gap-3 rounded-full border border-[#DBEAFE] bg-white/95 px-4 shadow-[0_10px_30px_-12px_rgba(37,99,235,0.16)] backdrop-blur-md sm:px-5">
          <VisaPrepLogo />

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary navigation">
            {NAV_GROUPS.map((group) => {
              const isActive =
                pathname === group.href ||
                (group.href !== "/" && pathname?.startsWith(`${group.href}/`));

              return group.items ? (
                <div key={group.href} className="group relative">
                  <Link
                    href={group.href}
                    className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#EFF6FF] text-[#2563EB]"
                        : "text-slate-600 hover:bg-[#EFF6FF]/70 hover:text-[#0F172A]"
                    }`}
                  >
                    {group.label}
                    <ChevronDown className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:rotate-180 group-hover:text-[#2563EB]" />
                  </Link>
                  <div className="pointer-events-none invisible absolute left-0 top-full z-50 w-72 pt-2.5 opacity-0 transition-all duration-150 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100">
                    <div className="rounded-2xl border border-[#DBEAFE] bg-white p-2 shadow-xl ring-1 ring-slate-900/5">
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block rounded-xl px-3.5 py-2.5 transition hover:bg-[#EFF6FF]/60"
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
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#EFF6FF] text-[#2563EB]"
                      : "text-slate-600 hover:bg-[#EFF6FF]/70 hover:text-[#0F172A]"
                  }`}
                >
                  {group.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/login"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-full px-4 text-sm font-semibold text-[#0F172A] transition hover:bg-[#EFF6FF]"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-5 text-sm font-bold text-white shadow-sm transition hover:from-[#1D4ED8] hover:to-[#1E3A8A]"
            >
              Start Free
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DBEAFE] text-slate-700 transition hover:bg-[#EFF6FF] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="mt-2 rounded-3xl border border-[#DBEAFE] bg-white p-4 shadow-xl lg:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_GROUPS.map((group) => (
                <div key={group.href} className="border-b border-slate-100 py-1.5 last:border-b-0">
                  <Link
                    href={group.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-2 text-sm font-semibold text-[#0F172A] hover:bg-[#EFF6FF]"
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
                          className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-[#F8FAFC] hover:text-[#2563EB]"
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
                  className="rounded-full border border-[#DBEAFE] px-4 py-2.5 text-center text-sm font-semibold text-[#0F172A]"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-[#2563EB] px-4 py-2.5 text-center text-sm font-bold text-white"
                >
                  Start Free
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}
