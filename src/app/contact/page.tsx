import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, HelpCircle, Mail, ShieldCheck, Smartphone } from "lucide-react";
import { HeroBackgroundBackdrop } from "@/components/HeroBackgroundBackdrop";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { buildPageMetadata } from "@/lib/seo";
import { INSTITUTION_EMAIL, SITE_DOMAIN, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact VisaPrepAI Support & Partnerships",
  description:
    "Contact VisaPrepAI support for Email OTP access, practice credits, privacy data requests, or university advising partnerships.",
  path: "/contact",
});

const CONTACT_BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/contact` },
  ],
};

const CONTACT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact VisaPrep",
  url: `${SITE_URL}/contact`,
  description:
    "Support and partnership channels for VisaPrep AI interview preparation.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_BREADCRUMB_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_PAGE_SCHEMA) }}
      />
      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pt-24 pb-12 sm:pt-28 sm:pb-14">
          <HeroBackgroundBackdrop />
          <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <nav className="mb-4 flex items-center gap-1.5 text-xs text-[#64748B]" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#2563EB] hover:underline">Home</Link>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#0F172A]">Contact</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-white/95 px-3 py-1 text-xs font-semibold text-[#1E3A8A] shadow-2xs">
              Direct Support &amp; Partnerships
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Contact VisaPrep
            </h1>
            <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600">
              Questions about Email OTP sign-in, practice credits, privacy data requests, or
              university partnerships? Reach the right channel below (typical response within 1
              business day).
            </p>
          </div>
        </section>

        <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-1">
            <div className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-7">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <Mail className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-[#0F172A]">Account Support &amp; Privacy</h2>
                <p className="mt-1 text-sm">
                  <a
                    href={`mailto:${SUPPORT_EMAIL}?subject=VisaPrep%20Support%20Request`}
                    className="font-semibold text-[#2563EB] hover:underline"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </p>
                <p className="mt-2 text-xs leading-5 text-slate-600">
                  Account data export or permanent deletion requests, Email OTP delivery help,
                  billing credit inquiries, affiliate payout questions, and failed-connection checks.
                  Support coverage: Monday–Saturday, 09:00–18:00 UTC (typical reply under 24 hours).
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${SUPPORT_EMAIL}?subject=VisaPrep%20Support%20Request`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  Email Support <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <CopyEmailButton email={SUPPORT_EMAIL} />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-7">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0D9488]">
                  <Building2 className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-[#0F172A]">
                  Universities &amp; Study Advising Teams
                </h2>
                <p className="mt-1 text-sm">
                  <a
                    href={`mailto:${INSTITUTION_EMAIL}?subject=VisaPrep%20Institutional%20Inquiry`}
                    className="font-semibold text-[#0D9488] hover:underline"
                  >
                    {INSTITUTION_EMAIL}
                  </a>
                </p>
                <p className="mt-2 text-xs leading-5 text-slate-600">
                  International student offices, university career centers, and scholarship cohorts
                  interested in structured interview readiness packs.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${INSTITUTION_EMAIL}?subject=VisaPrep%20Institutional%20Inquiry`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0F766E]"
                >
                  Email Partnerships <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <CopyEmailButton email={INSTITUTION_EMAIL} />
              </div>
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xs">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                <HelpCircle className="h-4 w-4 text-[#2563EB]" />
                Quick Self-Service
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                Most common questions about credits, languages, and Android sync are answered
                immediately on our public help resources:
              </p>
              <ul className="mt-4 space-y-2.5 text-xs font-semibold">
                <li>
                  <Link href="/faqs" className="text-[#2563EB] hover:underline">
                    Browse Frequently Asked Questions &rarr;
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-[#2563EB] hover:underline">
                    View Practice Plans &amp; Credits &rarr;
                  </Link>
                </li>
                <li>
                  <Link href="/editorial-policy" className="text-[#2563EB] hover:underline">
                    Read Editorial &amp; Research Policy &rarr;
                  </Link>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
                Data Export &amp; Deletion Steps
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                VisaPrepAI ({SITE_DOMAIN}) never asks for passport numbers or bank account details.
                To export your JSON data or permanently delete your account immediately, sign in and
                open Privacy &amp; Settings—or email {SUPPORT_EMAIL} from your registered address.
              </p>
              <Link
                href="/login?next=/dashboard/settings"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488] hover:underline"
              >
                Open Privacy &amp; Settings &rarr;
              </Link>
            </div>

            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                <Smartphone className="h-4 w-4 text-[#2563EB]" />
                Cross-Platform Access
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                Sign in with one Email OTP code across desktop Chrome, Edge, Safari, and Android.
              </p>
            </div>
          </aside>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
