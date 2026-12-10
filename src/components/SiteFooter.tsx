"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { VisaPrepLogo } from "@/components/VisaPrepLogo";
import { SITE_DOMAIN } from "@/lib/site";

export function SiteFooter() {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="mt-auto border-t border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <VisaPrepLogo size="sm" />
            <p className="mt-3 text-sm leading-6 text-[#64748B]">
              Dedicated AI voice simulator for international visa interviews, career hiring panels,
              and university admissions readiness at {SITE_DOMAIN}.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              Visa Practice
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#64748B]">
              <li><Link href="/visa-interview" className="hover:text-[#2563EB]">All Destination Visas</Link></li>
              <li><Link href="/visa-interview/usa/b1-b2" className="hover:text-[#2563EB]">US B1/B2 Visitor Visa</Link></li>
              <li><Link href="/visa-interview/usa/f1" className="hover:text-[#2563EB]">US F-1 Student Visa</Link></li>
              <li><Link href="/visa-interview/uk" className="hover:text-[#2563EB]">UK Visa Preparation</Link></li>
              <li><Link href="/visa-interview/canada" className="hover:text-[#2563EB]">Canada Visa Preparation</Link></li>
              <li><Link href="/visa-interview/schengen" className="hover:text-[#2563EB]">Schengen &amp; Australia Prep</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              Career &amp; Academic
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#64748B]">
              <li><Link href="/job-interview" className="hover:text-[#2563EB]">Job Interview Tracks</Link></li>
              <li><Link href="/academic-interview" className="hover:text-[#2563EB]">Academic &amp; University</Link></li>
              <li><Link href="/other-interviews" className="hover:text-[#2563EB]">General &amp; Custom Panels</Link></li>
              <li><Link href="/blog" className="hover:text-[#2563EB]">VisaPrep Blog</Link></li>
              <li><Link href="/guides" className="hover:text-[#2563EB]">Preparation Guides</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              Platform &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#64748B]">
              <li><Link href="/pricing" className="hover:text-[#2563EB]">Pricing &amp; Credits</Link></li>
              <li><Link href="/downloads" className="hover:text-[#2563EB]">Android App (APK)</Link></li>
              <li><Link href="/faqs" className="hover:text-[#2563EB]">FAQs</Link></li>
              <li><Link href="/contact" className="hover:text-[#2563EB]">Contact</Link></li>
              <li><Link href="/legal/privacy" className="hover:text-[#2563EB]">Privacy Policy</Link></li>
              <li><Link href="/legal/terms" className="hover:text-[#2563EB]">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#E2E8F0] pt-6 text-xs leading-5 text-[#64748B]">
          <p>
            <strong>Educational Simulation Disclaimer:</strong> VisaPrep is an independent AI
            interview preparation platform. It is not affiliated with any government embassy or
            consulate, does not provide legal immigration advice, and never predicts or guarantees
            visa approval or hiring outcomes.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p>&copy; {new Date().getFullYear()} VisaPrep ({SITE_DOMAIN}). All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span className="hidden text-[#64748B] sm:inline">
                AI Visa, Career &amp; Academic Interview Preparation
              </span>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-2xs transition hover:border-[#2563EB]/40 hover:text-[#2563EB]"
              >
                Go to Top
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
