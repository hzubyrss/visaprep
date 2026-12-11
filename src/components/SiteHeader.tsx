"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  CreditCard,
  Globe,
  Home,
  Menu,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { CountryFlag, type SupportedFlagSlug } from "@/components/CountryFlag";
import { CURRENCY_META, CurrencyDropdown } from "@/components/CurrencyDropdown";
import { VisaPrepLogo } from "@/components/VisaPrepLogo";
import { useAuth } from "@/lib/auth-context";
import { useCurrency } from "@/lib/currency-context";

interface NavDropdownItem {
  href: string;
  label: string;
  desc: string;
  flag?: SupportedFlagSlug;
}

const VISA_PREP_ITEMS: NavDropdownItem[] = [
  {
    href: "/visa-interview/usa",
    label: "US Visa Hub (All Tracks)",
    desc: "Overview of B1/B2, F-1, J-1 & H-1B interviews",
    flag: "us",
  },
  {
    href: "/visa-interview/usa/b1-b2",
    label: "US B1/B2 Visitor Visa",
    desc: "Tourism, family visit & business travel prep",
    flag: "us",
  },
  {
    href: "/visa-interview/usa/f1",
    label: "US F-1 Student Visa",
    desc: "University plan, I-20 funding & return ties",
    flag: "us",
  },
  {
    href: "/visa-interview/uk",
    label: "UK Visa Interview",
    desc: "Student Route credibility & Standard Visitor",
    flag: "uk",
  },
  {
    href: "/visa-interview/canada",
    label: "Canada Visa Interview",
    desc: "Study Permit, Visitor (TRV) & CBSA border",
    flag: "canada",
  },
  {
    href: "/visa-interview/australia",
    label: "Australia Visa Interview",
    desc: "Subclass 500 Genuine Student & Subclass 600",
    flag: "au",
  },
  {
    href: "/visa-interview/schengen",
    label: "Schengen Visa Interview",
    desc: "Type C short-stay itinerary & embassy calls",
    flag: "eu",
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
  const [visaExpanded, setVisaExpanded] = useState(true);
  const [resourcesExpanded, setResourcesExpanded] = useState(false);
  const { currency, setCurrency } = useCurrency();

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

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isResourceActive) {
      setResourcesExpanded(true);
    }
  }, [isResourceActive]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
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

            {/* Desktop Navigation */}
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
                        className="flex items-start gap-2.5 rounded-xl px-3 py-2 transition hover:bg-[#EFF6FF]"
                      >
                        {item.flag ? (
                          <CountryFlag
                            country={item.flag}
                            circular
                            className="mt-0.5 h-4.5 w-4.5 shrink-0"
                          />
                        ) : (
                          <Globe className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#2563EB]" />
                        )}
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#0F172A]">{item.label}</div>
                          <div className="mt-0.5 text-xs text-[#64748B]">{item.desc}</div>
                        </div>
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

            {/* Mobile Quick CTA + Left Drawer Trigger */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href={user ? "/dashboard" : "/register"}
                className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full bg-[#2563EB] px-3.5 text-xs font-bold text-white shadow-2xs transition hover:bg-[#1D4ED8]"
              >
                {user ? "Dashboard" : "Start Free"}
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#DBEAFE] bg-white text-[#0F172A] transition hover:bg-[#EFF6FF]"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Left-Sliding Mobile Sidebar Drawer (Rendered outside backdrop-blur wrapper so fixed covers 100dvh) */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Dimmed Frosted Backdrop */}
        <div
          onClick={() => setMobileOpen(false)}
          className={`fixed inset-0 bg-slate-900/45 backdrop-blur-[2px] transition-opacity duration-300 ease-out ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Left Sidebar Panel */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className={`fixed inset-y-0 left-0 flex w-[86vw] max-w-[330px] flex-col border-r border-[#DCE8F8] bg-white shadow-[0_24px_60px_rgba(15,23,42,0.25)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Drawer Top Header */}
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-100 px-4">
            <VisaPrepLogo size="sm" showSubtitle={false} />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-slate-50/70 text-slate-600 transition hover:bg-slate-100 hover:text-[#0F172A]"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Scrollable Navigation Links */}
          <nav
            className="flex-1 space-y-1.5 overflow-y-auto overscroll-contain px-3.5 py-4"
            aria-label="Mobile navigation"
          >
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${
                isHome
                  ? "bg-[#EFF6FF] text-[#1D4ED8] ring-1 ring-[#BFDBFE]/80"
                  : "text-[#0F172A] hover:bg-slate-50"
              }`}
            >
              <Home className={`h-4 w-4 shrink-0 ${isHome ? "text-[#2563EB]" : "text-slate-500"}`} />
              <span>Home</span>
            </Link>

            {/* Collapsible Highlighted Visa Preparation Group */}
            <div className="rounded-2xl border border-[#BFDBFE] bg-gradient-to-b from-[#EFF6FF]/75 to-[#F8FBFF] p-1.5">
              <button
                type="button"
                onClick={() => setVisaExpanded((v) => !v)}
                aria-expanded={visaExpanded}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left text-sm font-extrabold text-[#1D4ED8]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <ShieldCheck className="h-4.5 w-4.5 shrink-0 text-[#2563EB]" />
                  <span>Visa Preparation</span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[#2563EB] transition-transform duration-200 ${
                    visaExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>

              {visaExpanded && (
                <div className="mt-1 space-y-0.5 border-t border-[#DBEAFE]/80 pt-1.5">
                  {VISA_PREP_ITEMS.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                          active
                            ? "bg-white font-bold text-[#1D4ED8] shadow-2xs ring-1 ring-[#BFDBFE]"
                            : "text-[#0F172A] hover:bg-white/90 hover:text-[#2563EB]"
                        }`}
                      >
                        {item.flag ? (
                          <CountryFlag
                            country={item.flag}
                            circular
                            className="h-4 w-4 shrink-0"
                          />
                        ) : (
                          <Globe className="h-4 w-4 shrink-0 text-[#2563EB]" />
                        )}
                        <span className="truncate">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/pricing"
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${
                isPricing
                  ? "bg-[#EFF6FF] text-[#1D4ED8] ring-1 ring-[#BFDBFE]/80"
                  : "text-[#0F172A] hover:bg-slate-50"
              }`}
            >
              <CreditCard
                className={`h-4 w-4 shrink-0 ${isPricing ? "text-[#2563EB]" : "text-slate-500"}`}
              />
              <span>Pricing</span>
            </Link>

            <Link
              href="/#stories"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#0F172A] transition hover:bg-slate-50"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-slate-500" />
              <span>Success Stories</span>
            </Link>

            {/* Collapsible Resources Section (Clean & Uncluttered) */}
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-1">
              <button
                type="button"
                onClick={() => setResourcesExpanded((v) => !v)}
                aria-expanded={resourcesExpanded}
                className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm font-bold text-[#0F172A]"
              >
                <span className="inline-flex items-center gap-3">
                  <BookOpen
                    className={`h-4 w-4 shrink-0 ${
                      isResourceActive ? "text-[#2563EB]" : "text-slate-500"
                    }`}
                  />
                  <span>Resources &amp; Help</span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                    resourcesExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>

              {resourcesExpanded && (
                <div className="mt-1 space-y-0.5 border-t border-slate-200/70 pt-1.5">
                  {RESOURCES_ITEMS.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block rounded-lg px-3 py-2 text-xs font-semibold transition ${
                          active
                            ? "bg-white font-bold text-[#1D4ED8] shadow-2xs"
                            : "text-slate-600 hover:bg-white hover:text-[#2563EB]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Compact Display Currency Segmented Switcher */}
            <div className="mt-3 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-3">
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <Globe className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>Display Currency</span>
              </div>
              <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1">
                {CURRENCY_META.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setCurrency(opt.code)}
                    className={`inline-flex min-h-[34px] cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-bold transition ${
                      currency === opt.code
                        ? "bg-[#2563EB] text-white shadow-2xs"
                        : "text-slate-600 hover:bg-slate-50 hover:text-[#0F172A]"
                    }`}
                  >
                    <CountryFlag country={opt.flag} circular className="h-3.5 w-3.5" />
                    <span>{opt.code}</span>
                  </button>
                ))}
              </div>
            </div>
          </nav>

          {/* Pinned Drawer Footer CTAs */}
          <div className="shrink-0 space-y-2 border-t border-slate-100 bg-[#F8FBFF] px-4 pt-3 pb-[calc(env(safe-area-inset-bottom,0px)+14px)]">
            <Link
              href={user ? "/dashboard/start?category=visa" : "/register"}
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-5 text-sm font-extrabold text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.5)] transition hover:brightness-105"
            >
              <span>{user ? "Interview Now" : "Get Started Free"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={user ? "/dashboard" : "/login"}
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-4 text-xs font-bold text-[#0F172A] transition hover:bg-slate-50"
            >
              <User className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>{user ? "My Account" : "Log In"}</span>
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
