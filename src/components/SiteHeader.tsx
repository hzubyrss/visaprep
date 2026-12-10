"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Globe, Menu, ShieldCheck, X } from "lucide-react";
import { CountryFlag } from "@/components/CountryFlag";
import { VisaPrepLogo } from "@/components/VisaPrepLogo";
import { type SupportedCurrency, useCurrency } from "@/lib/currency-context";

interface NavDropdownItem {
  href: string;
  label: string;
  desc: string;
}

const VISA_PREP_ITEMS: NavDropdownItem[] = [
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
    desc: "Study Permit & Visitor (TRV) eligibility",
  },
  {
    href: "/visa-interview/schengen",
    label: "Schengen & Australia",
    desc: "Type C short-stay & genuine stay prep",
  },
  {
    href: "/visa-interview",
    label: "All Visa Guides",
    desc: "Browse every supported destination track",
  },
];

const RESOURCES_ITEMS: NavDropdownItem[] = [
  {
    href: "/how-it-works",
    label: "How VisaPrep Works",
    desc: "3 simple steps from profile setup to rubric feedback",
  },
  {
    href: "/demo",
    label: "Interactive Demo & Videos",
    desc: "Preview sample AI visa questions & responses",
  },
  {
    href: "/blog",
    label: "Visa Preparation Blog",
    desc: "Practical consular tips, funding & F-1 guides",
  },
  {
    href: "/guides",
    label: "Preparation Guides",
    desc: "Step-by-step checklists for visa, job & panel interviews",
  },
  {
    href: "/faqs",
    label: "FAQs",
    desc: "Answers on credits, privacy & Email OTP sign-in",
  },
  {
    href: "/contact",
    label: "Contact & Support",
    desc: "Get help with credits, accounts & partnerships",
  },
  {
    href: "/downloads",
    label: "Android Mobile App",
    desc: "Download VisaPrep APK & sync your web credits",
  },
];

const CURRENCY_OPTIONS: { code: SupportedCurrency; label: string; flag: "us" | "pk" | "in" }[] = [
  { code: "USD", label: "USD ($)", flag: "us" },
  { code: "PKR", label: "PKR (₨)", flag: "pk" },
  { code: "INR", label: "INR (₹)", flag: "in" },
];

export function SiteHeader({ overlayHero = false }: { overlayHero?: boolean }) {
  const pathname = usePathname();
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
    pathname === "/guides" ||
    pathname === "/faqs" ||
    pathname === "/contact" ||
    pathname === "/demo" ||
    pathname === "/downloads" ||
    pathname === "/blog" ||
    pathname?.startsWith("/blog/");

  const activeCurrencyObj = CURRENCY_OPTIONS.find((c) => c.code === currency) ?? CURRENCY_OPTIONS[0];

  return (
    <div className={overlayHero ? "sticky top-0 z-40 -mb-[76px]" : "sticky top-0 z-40"}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <header className="mx-auto max-w-[1240px] px-4 pt-3 sm:px-6 lg:px-8">
        <div className="flex min-h-[60px] items-center justify-between gap-2 rounded-full border border-[#DBEAFE] bg-white/95 px-3.5 py-1.5 shadow-[0_10px_30px_-12px_rgba(37,99,235,0.16)] backdrop-blur-md sm:px-5">
          <VisaPrepLogo />

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-0.5 xl:gap-1 lg:flex" aria-label="Primary navigation">
            <Link
              href="/"
              className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition ${
                isHome
                  ? "bg-slate-100 text-[#0F172A]"
                  : "text-slate-600 hover:bg-slate-100/80 hover:text-[#0F172A]"
              }`}
            >
              Home
            </Link>

            <div className="group relative">
              <Link
                href="/visa-interview"
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-bold transition ${
                  isVisaActive
                    ? "bg-[#2563EB] text-white shadow-sm"
                    : "border border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8] hover:border-[#93C5FD] hover:bg-[#DBEAFE]/70"
                }`}
              >
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>Visa Preparation</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 group-hover:rotate-180 ${
                    isVisaActive ? "text-blue-100" : "text-[#2563EB]"
                  }`}
                />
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
              className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition ${
                isPricing
                  ? "bg-[#EFF6FF] text-[#2563EB]"
                  : "text-slate-600 hover:bg-slate-100/80 hover:text-[#0F172A]"
              }`}
            >
              Pricing
            </Link>

            <Link
              href="/#stories"
              className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100/80 hover:text-[#0F172A]"
            >
              Success Stories
            </Link>

            <div className="group relative">
              <Link
                href="/faqs"
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition ${
                  isResourceActive
                    ? "bg-[#EFF6FF] text-[#2563EB]"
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

          {/* Desktop Currency & Auth CTAs */}
          <div className="hidden items-center gap-2 lg:flex">
            <div className="relative inline-flex h-10 items-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 text-xs font-semibold text-[#0F172A] transition hover:border-[#BFDBFE]">
              <CountryFlag country={activeCurrencyObj.flag} className="mr-1.5 h-3.5 w-5" />
              <label htmlFor="header-currency-select" className="sr-only">
                Display Currency
              </label>
              <select
                id="header-currency-select"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as SupportedCurrency)}
                aria-label="Display currency"
                className="cursor-pointer bg-transparent pr-1 text-xs font-bold text-[#0F172A] focus:outline-none"
              >
                {CURRENCY_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.code}
                  </option>
                ))}
              </select>
            </div>

            <Link
              href="/login"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-full px-3.5 text-sm font-semibold text-[#0F172A] transition hover:bg-slate-100"
            >
              Log In
            </Link>
            <Link
              href="/register"
              className="inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#2563EB] px-4.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1D4ED8]"
            >
              Get Started Free
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DBEAFE] text-[#0F172A] transition hover:bg-[#EFF6FF] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="mt-2 rounded-3xl border border-[#DBEAFE] bg-white p-4 shadow-xl lg:hidden">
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
                  {VISA_PREP_ITEMS.slice(0, 5).map((item) => (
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
              <div className="flex items-center justify-between border-t border-slate-100 px-3 pt-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                  <Globe className="h-3.5 w-3.5 text-[#2563EB]" />
                  Display Currency
                </span>
                <div className="inline-flex rounded-full border border-[#E2E8F0] bg-[#F8FAFC] p-0.5">
                  {CURRENCY_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setCurrency(opt.code)}
                      className={`min-h-[36px] rounded-full px-3 text-xs font-bold transition ${
                        currency === opt.code
                          ? "bg-[#2563EB] text-white"
                          : "text-slate-600 hover:text-[#0F172A]"
                      }`}
                    >
                      {opt.code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#CBD5E1] px-4 py-2 text-center text-sm font-semibold text-[#0F172A]"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#2563EB] px-4 py-2 text-center text-sm font-bold text-white"
                >
                  Get Started Free
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}
