import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "VisaPrep terms of service covering educational simulation scope, credit ledger billing, automatic failure refunds, and fair usage limits.",
  alternates: { canonical: "/legal/terms" },
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="mx-auto max-w-3xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-900">Terms of Service</h1>
        <div className="mt-6 space-y-5 text-sm leading-7 text-slate-600">
          <p>
            <strong>Educational Practice Only:</strong> VisaPrep is an AI-powered interview
            preparation simulator. It is not affiliated with any government agency, embassy, or
            employer, does not provide legal immigration counsel, and does not predict or guarantee
            visa approval or employment outcomes.
          </p>
          <p>
            <strong>Credits & Billing:</strong> Interview credits are tracked in an immutable ledger
            and reserved when a session starts. Sessions terminated due to provider failure prior to
            conversation start are refunded automatically.
          </p>
          <p>
            <strong>Fair Use:</strong> Session duration caps and rate limits apply according to your
            selected subscription tier or credit pack.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
