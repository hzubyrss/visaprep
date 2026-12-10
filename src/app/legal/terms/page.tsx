import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_DOMAIN, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "VisaPrep terms of service covering educational simulation scope, credit ledger billing, automatic failure refunds, acceptable use, and fair usage limits.",
  alternates: { canonical: "/legal/terms" },
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Terms of Service",
      item: `${SITE_URL}/legal/terms`,
    },
  ],
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <SiteHeader />
      <main id="main-content" className="mx-auto max-w-3xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
          Legal &amp; Platform Rules
        </div>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-xs text-slate-500">
          Governing use of VisaPrep ({SITE_DOMAIN}) web and mobile interview simulators.
        </p>

        <div className="mt-8 space-y-6 text-sm leading-7 text-slate-600">
          <section>
            <h2 className="text-base font-bold text-slate-900">
              1. Educational Practice Scope Only
            </h2>
            <p className="mt-1">
              VisaPrep is an independent AI-powered communication simulator. It is not affiliated
              with any government agency, embassy, consulate, university, or employer, does not
              provide legal immigration counsel, and does not predict or guarantee visa approval or
              hiring outcomes.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900">
              2. Credits, Subscriptions &amp; Automatic Refunds
            </h2>
            <p className="mt-1">
              Interview credits are tracked in an immutable account ledger and reserved when an
              interview begins. Sessions that terminate due to verified provider failure before
              live conversation starts are refunded automatically. You may manage or cancel active
              subscriptions at any time inside{" "}
              <Link href="/dashboard/billing" className="font-semibold text-[#2563EB] hover:underline">
                Billing Settings
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900">
              3. Acceptable &amp; Fair Usage Limits
            </h2>
            <p className="mt-1">
              Session length caps, concurrency protections, and fair-use rate limits apply according
              to your selected plan tier. Users agree not to automate bulk scraping, probe backend
              credentials, or submit unlawful or sensitive government document numbers.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900">4. Support Contact</h2>
            <p className="mt-1">
              Questions regarding billing or account terms may be directed to{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-[#2563EB] hover:underline">
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
