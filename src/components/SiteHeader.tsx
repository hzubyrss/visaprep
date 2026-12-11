"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Globe, Menu, ShieldCheck, X } from "lucide-react";
import { CountryFlag } from "@/components/CountryFlag";
import { CURRENCY_META, CurrencyDropdown } from "@/components/CurrencyDropdown";
import { VisaPrepLogo } from "@/components/VisaPrepLogo";
import { useAuth } from "@/lib/auth-context";
import { useCurrency } from "@/lib/currency-context";

interface NavDropdownItem {
  href: string;
  label: string;
  desc: string;
}

const VISA_PREP_ITEMS: NavDropdownItem[] = [
  {
    href: "/visa-interview/usa",
    label: "US Visa Hub (All Tracks)",
    desc: "Overview of B1/B2, F-1, J-1 & H-1B interviews",
  },
  {
    href: "/visa-interview/usa/b1-b2",
    label: "US B1/B2 Visitor Visa",
    desc: "Tourism, family visit & business travel prep",
  },
  {
    href: "/visa-interview/usa/f1",
    label: "US F-1 Student Visa",
    desc: "University plan, I-20 funding & return ties",
  },
  {
    href: "/visa-interview/uk",
    label: "UK Visa Interview",
    desc: "Student Route credibility & Standard Visitor",
  },
  {
    href: "/visa-interview/canada",
    label: "Canada Visa Interview",
    desc: "Study Permit, Visitor (TRV) & CBSA border",
  },
  {
    href: "/visa-interview/australia",
    label: "Australia Visa Interview",
    desc: "Subclass 500 Genuine Student & Subclass 600",
  },
  {
    href: "/visa-interview/schengen",
    label: "Schengen Visa Interview",
    desc: "Type C short-stay itinerary & embassy calls",
  },
  {
    href: "/visa-interview",
    label: "Compare All Visa Tracks",
    desc: "Browse every supported destination side by side",
  },
];

const RESOURCES_ITEMS: NavDropdownItem[] = [
  {
    href: "/how-it-works",
    label: "How VisaPrepAI Works",
    desc: "3 simple steps from profile setup to rubric feedback",
  },
  {
    href: "/demo",
    label: "Interactive Demo & Videos",
    desc: "Watch subtitled walkthroughs & transcripts",
  },
  {
    href: "/blog",
    label: "Visa Preparation Blog",
    desc: "Consular guides, checklists & sample answers",
  },
  {
    href: "/faqs",
    label: "FAQs",
    desc: "Answers on credits, privacy & Email OTP sign-in",
  },
  {
    href: "/editorial-policy",
    label: "Editorial & Review Policy",
    desc: "How our visa & interview guides are researched",
  },
  {
    href: "/contact",
    label: "Contact & Support",
    desc: "Get help with credits, accounts & partnerships",
  },
];

export function SiteHeader({ overlayHero = false }: { overlayHero?: boolean }) {
  const pathname = usePathname();
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currency, setCurrency } = useCurrency();

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isHome = pathname === "/";
  const isVisaActive = pathname === "/visa-interview" || pathname?.startsWith("/visa-interview/");
  const isPricing = pathname === "/pricing";
  const isResourceActive =
    pathname === "/how-it-works" ||
    pathname === "/faqs" ||
    pathname === "/contact" ||
    pathname === "/demo" ||
    pathname === "/editorial-policy" ||
    pathname === "/blog" ||
    pathname?.startsWith("/blog/");

  return (
    <div
      className={`${
        overlayHero ? "sticky top-0 z-40 -mb-[68px]" : "sticky top-0 z-40"
      } border-b border-[#DBEAFE]/75 bg-white/90 backdrop-blur-md`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <header className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-[67px] items-center justify-between gap-3">
          <VisaPrepLogo showSubtitle={false} />

          {/* Desktop Navigation matching Mockup */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            <Link
              href="/"
              className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                isHome
                  ? "bg-[#E0EDFF] text-[#1D4ED8]"
                  : "text-slate-600 hover:bg-slate-100/80 hover:text-[#0F172A]"
              }`}
            >
              Home
            </Link>

            <div className="group relative">
              <Link
                href="/visa-interview"
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  isVisaActive
                    ? "bg-[#E0EDFF] text-[#1D4ED8]"
                    : "text-slate-700 hover:bg-slate-100/80 hover:text-[#0F172A]"
                }`}
              >
                <span>Visa Preparation</span>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400 transition-transform duration-150 group-hover:rotate-180 group-hover:text-[#2563EB]" />
              </Link>
              <div className="pointer-events-none invisible absolute left-0 top-full z-50 w-80 pt-2.5 opacity-0 transition-all duration-150 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100">
                <div className="rounded-2xl border border-[#DBEAFE] bg-white p-2 shadow-xl ring-1 ring-slate-900/5">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                    Consular &amp; Embassy Tracks
                  </div>
                  {VISA_PREP_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-xl px-3 py-2 transition hover:bg-[#EFF6FF]"
                    >
                      <div className="text-sm font-semibold text-[#0F172A]">{item.label}</div>
                      <div className="mt-0.5 text-xs text-[#64748B]">{item.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/pricing"
              className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                isPricing
                  ? "bg-[#E0EDFF] text-[#1D4ED8]"
                  : "text-slate-600 hover:bg-slate-100/80 hover:text-[#0F172A]"
              }`}
            >
              Pricing
            </Link>

            <Link
              href="/#stories"
              className="whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100/80 hover:text-[#0F172A]"
            >
              Success Stories
            </Link>

            <div className="group relative">
              <Link
                href="/faqs"
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  isResourceActive
                    ? "bg-[#E0EDFF] text-[#1D4ED8]"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-[#0F172A]"
                }`}
              >
                <span>Resources</span>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400 transition-transform duration-150 group-hover:rotate-180 group-hover:text-[#2563EB]" />
              </Link>
              <div className="pointer-events-none invisible absolute right-0 top-full z-50 w-76 pt-2.5 opacity-0 transition-all duration-150 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100">
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-xl ring-1 ring-slate-900/5">
                  {RESOURCES_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-xl px-3 py-2 transition hover:bg-[#F8FAFC]"
                    >
                      <div className="text-sm font-semibold text-[#0F172A]">{item.label}</div>
                      <div className="mt-0.5 text-xs text-[#64748B]">{item.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Desktop Currency Pill & Auth Pill Buttons */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <CurrencyDropdown variant="header" />

            <Link
              href={user ? "/dashboard" : "/login"}
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-full border border-[#CBD5E1] bg-white px-4.5 text-sm font-semibold text-[#0F172A] transition hover:bg-slate-50"
            >
              {user ? "My Account" : "Log In"}
            </Link>
            <Link
              href={user ? "/dashboard/start?category=visa" : "/register"}
              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#2563EB] px-5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1D4ED8]"
            >
              {user ? "Interview Now" : "Get Started Free"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Quick CTA + Hamburger Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href={user ? "/dashboard" : "/register"}
              className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full bg-[#2563EB] px-3.5 text-xs font-bold text-white shadow-2xs transition hover:bg-[#1D4ED8]"
            >
              {user ? "Dashboard" : "Start Free"}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DBEAFE] bg-white text-[#0F172A] transition hover:bg-[#EFF6FF]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="mb-3 max-h-[calc(100dvh-78px)] overflow-y-auto overscroll-contain rounded-2xl border border-[#DBEAFE] bg-white p-4 shadow-xl lg:hidden">
            <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                Home
              </Link>

              <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/60 p-3">
                <Link
                  href="/visa-interview"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1D4ED8]"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Visa Preparation
                </Link>
                <div className="mt-2 grid grid-cols-1 gap-1 pl-1">
                  {VISA_PREP_ITEMS.slice(0, 7).map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-2.5 py-2 text-xs font-medium text-[#0F172A] hover:bg-white hover:text-[#2563EB]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href="/pricing"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                Pricing
              </Link>
              <Link
                href="/#stories"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                Success Stories
              </Link>

              <div className="border-t border-slate-100 pt-2">
                <div className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  Resources
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {RESOURCES_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-[#2563EB]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Mobile Currency Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-2 pt-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                  <Globe className="h-3.5 w-3.5 text-[#2563EB]" />
                  Display Currency
                </span>
                <div className="inline-flex rounded-full border border-[#E2E8F0] bg-[#F8FAFC] p-0.5">
                  {CURRENCY_META.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setCurrency(opt.code)}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 text-xs font-bold transition ${
                        currency === opt.code
                          ? "bg-[#2563EB] text-white"
                          : "text-slate-600 hover:text-[#0F172A]"
                      }`}
                    >
                      <CountryFlag country={opt.flag} circular className="h-3.5 w-3.5" />
                      <span>{opt.code}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3">
                <Link
                  href={user ? "/dashboard" : "/login"}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#CBD5E1] px-4 py-2 text-center text-sm font-semibold text-[#0F172A]"
                >
                  {user ? "My Account" : "Log In"}
                </Link>
                <Link
                  href={user ? "/dashboard/start?category=visa" : "/register"}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#2563EB] px-4 py-2 text-center text-sm font-bold text-white"
                >
                  {user ? "Interview Now" : "Get Started Free"}
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}
