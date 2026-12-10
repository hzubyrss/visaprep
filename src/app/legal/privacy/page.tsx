import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_DOMAIN, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how VisaPrep protects preparation questionnaires, voice audio consent, encrypted transcripts, data retention controls, and account deletion rights.",
  alternates: { canonical: "/legal/privacy" },
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Privacy Policy",
      item: `${SITE_URL}/legal/privacy`,
    },
  ],
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <SiteHeader />
      <main id="main-content" className="mx-auto max-w-3xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
          Legal &amp; Data Protection
        </div>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">Privacy Policy</h1>
        <p className="mt-2 text-xs text-slate-500">
          Applies to VisaPrep Web ({SITE_DOMAIN}) and VisaPrep Android mobile application.
        </p>

        <div className="mt-8 space-y-6 text-sm leading-7 text-slate-600">
          <section>
            <h2 className="text-base font-bold text-slate-900">
              1. Data Minimization &amp; Encryption at Rest
            </h2>
            <p className="mt-1">
              VisaPrep requests only the high-level preparation context needed to simulate
              interviews. Never enter passport numbers, national IDs, tax numbers, or financial
              account credentials. All preparation profiles and interview transcripts are encrypted at
              rest and isolated per authenticated user.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900">
              2. Explicit Microphone &amp; Recording Consent
            </h2>
            <p className="mt-1">
              Live microphone permission is requested explicitly before audio capture begins. Any
              optional recording storage is strictly opt-in, private, never published, and governed
              by your configurable account retention window.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900">
              3. No Unauthorized Model Training
            </h2>
            <p className="mt-1">
              Your interview conversations and personal preparation details are never used to train
              custom external AI models without separate, explicit opt-in consent.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900">
              4. Account Export, Retention &amp; Deletion Rights
            </h2>
            <p className="mt-1">
              You can adjust transcript retention windows, export your account data as JSON, or
              permanently delete your account and interview records anytime inside{" "}
              <Link href="/dashboard/settings" className="font-semibold text-[#2563EB] hover:underline">
                Account Settings
              </Link>
              , or contact{" "}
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
