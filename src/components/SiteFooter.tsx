import Link from "next/link";
import { VisaPrepLogo } from "@/components/VisaPrepLogo";
import { SITE_DOMAIN } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <VisaPrepLogo size="sm" />
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Dedicated AI voice simulator for international visa interviews, career hiring panels,
              and university admissions readiness at {SITE_DOMAIN}.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              Visa Practice
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li><Link href="/visa-interview" className="hover:text-[#1E3A8A]">All Destination Visas</Link></li>
              <li><Link href="/visa-interview/usa/b1-b2" className="hover:text-[#1E3A8A]">US B1/B2 Visitor Visa</Link></li>
              <li><Link href="/visa-interview/usa/f1" className="hover:text-[#1E3A8A]">US F-1 Student Visa</Link></li>
              <li><Link href="/visa-interview/uk" className="hover:text-[#1E3A8A]">UK Visa Preparation</Link></li>
              <li><Link href="/visa-interview/canada" className="hover:text-[#1E3A8A]">Canada Visa Preparation</Link></li>
              <li><Link href="/visa-interview/schengen" className="hover:text-[#1E3A8A]">Schengen &amp; Australia Prep</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              Career &amp; Academic
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li><Link href="/job-interview" className="hover:text-[#1E3A8A]">Job Interview Tracks</Link></li>
              <li><Link href="/academic-interview" className="hover:text-[#1E3A8A]">Academic &amp; University</Link></li>
              <li><Link href="/other-interviews" className="hover:text-[#1E3A8A]">General &amp; Custom Panels</Link></li>
              <li><Link href="/blog" className="hover:text-[#1E3A8A]">VisaPrep Blog</Link></li>
              <li><Link href="/guides" className="hover:text-[#1E3A8A]">Preparation Guides</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              Platform &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li><Link href="/pricing" className="hover:text-[#1E3A8A]">Pricing &amp; Credits</Link></li>
              <li><Link href="/downloads" className="hover:text-[#1E3A8A]">Android App (APK)</Link></li>
              <li><Link href="/faqs" className="hover:text-[#1E3A8A]">FAQs</Link></li>
              <li><Link href="/contact" className="hover:text-[#1E3A8A]">Contact</Link></li>
              <li><Link href="/legal/privacy" className="hover:text-[#1E3A8A]">Privacy Policy</Link></li>
              <li><Link href="/legal/terms" className="hover:text-[#1E3A8A]">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#E2E8F0] pt-6 text-xs leading-5 text-slate-500">
          <p>
            <strong>Educational Simulation Disclaimer:</strong> VisaPrep is an independent AI
            interview preparation platform. It is not affiliated with any government embassy or
            consulate, does not provide legal immigration advice, and never predicts or guarantees
            visa approval or hiring outcomes.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <p>&copy; {new Date().getFullYear()} VisaPrep ({SITE_DOMAIN}). All rights reserved.</p>
            <p className="text-slate-500">
              AI Visa, Career &amp; Academic Interview Preparation
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
