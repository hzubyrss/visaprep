"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { CurrencyDropdown } from "@/components/CurrencyDropdown";
import { VisaPrepLogo } from "@/components/VisaPrepLogo";
import { SITE_DOMAIN, SUPPORT_EMAIL } from "@/lib/site";

export function SiteFooter() {
  const [showStickyTop, setShowStickyTop] = useState(false);

  useEffect(() => {
    const updateScrollVisibility = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      setShowStickyTop(scrollable > 0 && window.scrollY / scrollable >= 0.6);
    };

    updateScrollVisibility();
    window.addEventListener("scroll", updateScrollVisibility, { passive: true });
    window.addEventListener("resize", updateScrollVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollVisibility);
      window.removeEventListener("resize", updateScrollVisibility);
    };
  }, []);

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <footer className="relative mt-auto overflow-hidden bg-[#071D45] text-slate-200">
      {/* Subtle World Map Dots Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-center bg-no-repeat opacity-[0.14]"
        style={{
          backgroundImage: "url('/marketing/decor/footer_world_dots.svg')",
          backgroundSize: "cover",
        }}
      />

      <div className="relative mx-auto max-w-[1240px] px-4 pt-20 pb-10 sm:px-6 lg:px-8 lg:pt-24">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <VisaPrepLogo size="sm" inverted />
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">
              AI-powered voice interview preparation for international visa applicants, students,
              and professionals across {SITE_DOMAIN}. Build clarity before interview day.
            </p>
            <p className="mt-4 text-xs font-medium text-slate-400">
              Support:{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-sky-300 hover:underline">
                {SUPPORT_EMAIL}
              </a>
            </p>
          </div>

          {/* Visa Preparation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Visa Preparation
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li><Link href="/visa-interview/usa" className="hover:text-white">US Visa Hub</Link></li>
              <li><Link href="/visa-interview/usa/b1-b2" className="hover:text-white">US Visa (B1/B2)</Link></li>
              <li><Link href="/visa-interview/usa/f1" className="hover:text-white">US F-1 Student</Link></li>
              <li><Link href="/visa-interview/canada" className="hover:text-white">Canada Visa</Link></li>
              <li><Link href="/visa-interview/uk" className="hover:text-white">UK Visa</Link></li>
              <li><Link href="/visa-interview/australia" className="hover:text-white">Australia Visa</Link></li>
              <li><Link href="/visa-interview/schengen" className="hover:text-white">Schengen Visa</Link></li>
              <li><Link href="/visa-interview" className="hover:text-white">All Visa Tracks</Link></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Resources &amp; Practice
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li><Link href="/how-it-works" className="hover:text-white">How It Works</Link></li>
              <li><Link href="/demo" className="hover:text-white">Interactive Demo</Link></li>
              <li><Link href="/blog" className="hover:text-white">Visa &amp; Career Blog</Link></li>
              <li><Link href="/job-interview" className="hover:text-white">Job &amp; Custom Interviews</Link></li>
              <li><Link href="/academic-interview" className="hover:text-white">Academic Panels</Link></li>
              <li><Link href="/editorial-policy" className="hover:text-white">Editorial Policy</Link></li>
            </ul>
          </div>

          {/* Legal & Access Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Company &amp; Support
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li><Link href="/pricing" className="hover:text-white">Pricing &amp; Plans</Link></li>
              <li><Link href="/faqs" className="hover:text-white">Frequently Asked Questions</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact Support</Link></li>
              <li><Link href="/legal/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/legal/terms" className="hover:text-white">Terms &amp; Cancellation</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Divider, Disclaimer & Currency Selector */}
        <div className="mt-12 border-t border-white/15 pt-7">
          <p className="text-xs leading-6 text-slate-300">
            <strong className="text-white">Independent Practice Disclaimer:</strong> VisaPrepAI is
            an independent interview-practice service, not affiliated with any government or
            embassy. Visa decisions are made solely by the relevant authorities.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-4">
              <span>&copy; {new Date().getFullYear()} VisaPrepAI ({SITE_DOMAIN}). All rights reserved.</span>
              <Link href="/legal/privacy" className="hover:text-white">Privacy</Link>
              <Link href="/legal/terms" className="hover:text-white">Terms</Link>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <CurrencyDropdown variant="footer" />

              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Go to Top
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Go to top"
        aria-hidden={!showStickyTop}
        tabIndex={showStickyTop ? 0 : -1}
        className={`fixed right-4 bottom-5 z-40 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#2563EB] px-4 py-2.5 text-xs font-bold text-white shadow-[0_14px_32px_-8px_rgba(37,99,235,0.55)] ring-2 ring-white/85 transition-all duration-200 hover:bg-[#1D4ED8] sm:right-6 sm:bottom-6 ${
          showStickyTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <span>Go Top</span>
        <ArrowUp className="h-4 w-4" />
      </button>
    </>
  );
}
