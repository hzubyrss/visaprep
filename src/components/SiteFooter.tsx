"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUp, ExternalLink, Users } from "lucide-react";
import { CurrencyDropdown } from "@/components/CurrencyDropdown";
import { VisaPrepLogo } from "@/components/VisaPrepLogo";
import { getActiveSocialLinks, type SocialChannelConfig } from "@/config/socials";
import { SITE_DOMAIN } from "@/lib/site";

const COPYRIGHT_YEAR = 2027;

function SocialChannelIcon({ id }: { id: SocialChannelConfig["id"] }) {
  if (id === "youtube") {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
      </svg>
    );
  }
  if (id === "tiktok") {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.34V9.05a8.16 8.16 0 0 0 4.77 1.52V7.12c-.29 0-.58-.14-.86-.43z" />
      </svg>
    );
  }
  if (id === "facebook_page") {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
      </svg>
    );
  }
  if (id === "facebook_group") {
    return <Users className="h-4 w-4 shrink-0" />;
  }
  return <ExternalLink className="h-3.5 w-3.5 shrink-0" />;
}

export function SiteFooter() {
  const [showStickyTop, setShowStickyTop] = useState(false);
  const activeSocials = getActiveSocialLinks();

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

        <div className="relative mx-auto max-w-[1240px] px-4 pt-12 pb-8 sm:px-6 sm:pt-18 sm:pb-10 lg:px-8 lg:pt-24">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
            {/* Brand Summary */}
            <div className="col-span-2 lg:col-span-4">
              <VisaPrepLogo size="md" inverted />
              <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">
                AI-powered voice interview preparation for international visa applicants, students,
                and professionals across {SITE_DOMAIN}. Build clarity before interview day.
              </p>
              <p className="mt-4 text-xs font-medium text-slate-400">
                Need assistance?{" "}
                <Link href="/contact" className="font-semibold text-sky-300 hover:underline">
                  Submit a Support Request &rarr;
                </Link>
              </p>

              {activeSocials.length > 0 && (
                <div className="mt-6">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-sky-200">
                    Follow &amp; Join Our Visa Prep Community
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    {activeSocials.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-slate-100 transition hover:border-sky-300/60 hover:bg-white/20 hover:text-white"
                      >
                        <SocialChannelIcon id={social.id} />
                        <span>{social.shortLabel}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Visa Preparation Column */}
            <div className="col-span-1 lg:col-span-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Visa Preparation
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li><Link href="/visa-interview/usa" className="hover:text-white">US Visa Hub</Link></li>
                <li><Link href="/f1-visa" className="hover:text-white">F-1 Student Visa AI</Link></li>
                <li><Link href="/b1-b2-visa" className="hover:text-white">B1/B2 Visitor Visa AI</Link></li>
                <li><Link href="/h1b-visa" className="hover:text-white">H-1B Work Visa AI</Link></li>
                <li><Link href="/visa-interview/canada" className="hover:text-white">Canada Visa</Link></li>
                <li><Link href="/visa-interview/uk" className="hover:text-white">UK Visa</Link></li>
                <li><Link href="/visa-interview/australia" className="hover:text-white">Australia Visa</Link></li>
                <li><Link href="/visa-interview/schengen" className="hover:text-white">Schengen Visa</Link></li>
                <li><Link href="/visa-interview" className="hover:text-white">All Visa Tracks</Link></li>
              </ul>
            </div>

            {/* Resources Column */}
            <div className="col-span-1 lg:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Resources &amp; Practice
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li><Link href="/how-it-works" className="hover:text-white">How It Works</Link></li>
                <li><Link href="/demo" className="hover:text-white">Interactive Demo</Link></li>
                <li><Link href="/f1-visa-interview-questions" className="hover:text-white">25 F-1 Questions &amp; Rubric</Link></li>
                <li><Link href="/blog" className="hover:text-white">Visa &amp; Career Blog</Link></li>
                <li><Link href="/job-interview" className="hover:text-white">Job &amp; Custom Interviews</Link></li>
                <li><Link href="/academic-interview" className="hover:text-white">Academic Panels</Link></li>
                <li><Link href="/editorial-policy" className="hover:text-white">Editorial Policy</Link></li>
              </ul>
            </div>

            {/* Legal & Access Column */}
            <div className="col-span-2 sm:col-span-1 lg:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Company &amp; Support
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li><Link href="/pricing" className="hover:text-white">Pricing &amp; Plans</Link></li>
                <li><Link href="/affiliate" className="font-semibold text-emerald-300 hover:text-white">Affiliate &amp; Partner Program (20%)</Link></li>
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
                <span>&copy; {COPYRIGHT_YEAR} VisaPrepAI ({SITE_DOMAIN}). All rights reserved.</span>
                <Link href="/legal/privacy" className="hover:text-white">Privacy</Link>
                <Link href="/legal/terms" className="hover:text-white">Terms</Link>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <CurrencyDropdown variant="footer" />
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
