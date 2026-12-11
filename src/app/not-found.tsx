import Link from "next/link";
import { ArrowRight, Compass, FileText, Globe } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <SiteHeader />

      <main
        id="main-content"
        className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
          <Compass className="h-3.5 w-3.5" />
          Error 404
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
          This page could not be found
        </h1>
        <p className="mt-3 max-w-xl text-base leading-7 text-[#64748B]">
          The link you followed may have moved or no longer exists. Choose one of our active visa
          interview preparation tracks or editorial guides below.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#2563EB] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1D4ED8]"
          >
            Back to Homepage
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/visa-interview"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-6 py-2.5 text-sm font-bold text-[#0F172A] transition hover:bg-slate-50"
          >
            <Globe className="h-4 w-4 text-[#2563EB]" />
            All Visa Tracks
          </Link>
          <Link
            href="/blog"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-6 py-2.5 text-sm font-bold text-[#0F172A] transition hover:bg-slate-50"
          >
            <FileText className="h-4 w-4 text-[#0D9488]" />
            Preparation Blog
          </Link>
        </div>

        <div className="mt-10 grid w-full max-w-2xl gap-3 text-left sm:grid-cols-2">
          {[
            { href: "/visa-interview/usa/b1-b2", label: "US B1/B2 Visitor Visa Prep" },
            { href: "/visa-interview/usa/f1", label: "US F-1 Student Visa Prep" },
            { href: "/visa-interview/uk", label: "UK Student & Visitor Visa Prep" },
            { href: "/visa-interview/canada", label: "Canada Study Permit & TRV Prep" },
            { href: "/visa-interview/australia", label: "Australia Subclass 500 & 600 Prep" },
            { href: "/pricing", label: "Pricing & Credit Packs" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3.5 text-sm font-semibold text-[#0F172A] transition hover:border-[#2563EB]/50 hover:text-[#2563EB]"
            >
              <span>{item.label}</span>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
            </Link>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
