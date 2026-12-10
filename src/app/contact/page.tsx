import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Mail, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { INSTITUTION_EMAIL, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact VisaPrep",
  description:
    "Reach VisaPrep support for OTP account access, billing inquiries, privacy requests, or institutional partnerships.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">Support</span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Contact VisaPrep
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          Questions about individual practice plans, university partnerships, or privacy compliance?
          Reach our team below (typical response within 1 business day).
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
            <div>
              <Mail className="h-6 w-6 text-[#1E3A8A]" />
              <h2 className="mt-3 text-base font-bold text-slate-900">Support &amp; Privacy</h2>
              <p className="mt-1 text-sm">
                <a
                  href={`mailto:${SUPPORT_EMAIL}?subject=VisaPrep%20Support%20Request`}
                  className="font-semibold text-[#1E3A8A] hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
              </p>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                Account data export/deletion requests, billing credits, and technical help.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=VisaPrep%20Support%20Request`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E3A8A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#172E6E]"
              >
                Email Support <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <CopyEmailButton email={SUPPORT_EMAIL} />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
            <div>
              <Building2 className="h-6 w-6 text-[#0F766E]" />
              <h2 className="mt-3 text-base font-bold text-slate-900">
                Universities &amp; Institutions
              </h2>
              <p className="mt-1 text-sm">
                <a
                  href={`mailto:${INSTITUTION_EMAIL}?subject=VisaPrep%20Institutional%20Inquiry`}
                  className="font-semibold text-[#0F766E] hover:underline"
                >
                  {INSTITUTION_EMAIL}
                </a>
              </p>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                Career centers, university student advising, and custom interview rubrics.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={`mailto:${INSTITUTION_EMAIL}?subject=VisaPrep%20Institutional%20Inquiry`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0D5F58]"
              >
                Email Partnerships <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <CopyEmailButton email={INSTITUTION_EMAIL} />
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#0F766E]" />
            <span>
              Want to export or erase your preparation profile immediately? Manage privacy directly
              in your account settings.
            </span>
          </div>
          <Link
            href="/login?next=/dashboard/settings"
            className="font-semibold text-[#1E3A8A] hover:underline"
          >
            Open Privacy &amp; Settings &rarr;
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
