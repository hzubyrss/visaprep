import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildPageMetadata } from "@/lib/seo";
import { INSTITUTION_EMAIL, SITE_DOMAIN, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy & Data Protection",
  description:
    "Read how VisaPrepAI collects, encrypts, retains, and deletes Email OTP accounts, visa preparation profiles, live voice audio, and payment metadata.",
  path: "/legal/privacy",
});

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

      <main id="main-content" className="mx-auto max-w-3xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <nav className="mb-4 flex items-center gap-1.5 text-xs text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#2563EB] hover:underline">Home</Link>
          <span className="text-slate-300">/</span>
          <span className="font-semibold text-[#0F172A]">Privacy Policy</span>
        </nav>

        <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
          Legal &amp; Data Protection
        </div>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-slate-500">
          Effective Date: December 11, 2026 &bull; Applies to VisaPrepAI Web ({SITE_DOMAIN}) and the
          VisaPrep AI Interview mobile application (<code>com.visaprep.interview</code>).
        </p>

        <div className="mt-8 space-y-8 text-sm leading-7 text-slate-700">
          <section>
            <h2 className="text-lg font-bold text-slate-900">
              1. Data Controller &amp; Contact Information
            </h2>
            <p className="mt-2">
              VisaPrepAI (&ldquo;VisaPrepAI,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or
              &ldquo;us&rdquo;) operates the independent AI interview-practice platform at{" "}
              <strong>{SITE_DOMAIN}</strong> and the associated VisaPrep AI Interview mobile
              application. For any privacy inquiry, subject-access request, data export, or deletion
              request, contact our privacy and support team directly at{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-semibold text-[#2563EB] hover:underline"
              >
                {SUPPORT_EMAIL}
              </a>{" "}
              (or{" "}
              <a
                href={`mailto:${INSTITUTION_EMAIL}`}
                className="font-semibold text-[#2563EB] hover:underline"
              >
                {INSTITUTION_EMAIL}
              </a>{" "}
              for institutional advising agreements).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              2. Information We Collect &amp; Strict Data Minimization
            </h2>
            <p className="mt-2">
              We practice strict data minimization and collect only the information required to
              authenticate your account, tailor realistic mock interview questions, score your
              practice sessions, and process billing:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>Account &amp; Authentication Data:</strong> Your email address (used for
                passwordless 6-digit Email OTP verification), optional display name, account
                timestamps, and active consent records.
              </li>
              <li>
                <strong>Preparation Profile Inputs:</strong> High-level interview context you select
                in our guided setup wizard—such as home country, target visa destination, visa
                category, general travel purpose, academic major or job role, funding category, and
                preferred practice language.{" "}
                <strong>
                  Do not enter passport numbers, national ID numbers, DS-160 confirmation barcodes,
                  SEVIS IDs, bank account numbers, or tax identifiers.
                </strong>
              </li>
              <li>
                <strong>Voice Audio &amp; Session Transcripts:</strong> When you start a live mock
                interview and grant explicit browser or OS microphone permission, your spoken voice
                stream is transmitted over encrypted TLS/WebSocket connections to generate real-time
                interviewer responses, session transcripts, and readiness rubric feedback.
              </li>
              <li>
                <strong>Billing &amp; Referral Metadata:</strong> Plan tier, credit ledger entries,
                discount codes, transaction identifiers, and anonymized referral attribution status.
                Payment card numbers are collected and processed directly by Stripe; VisaPrepAI never
                stores full payment card details on our servers.
              </li>
              <li>
                <strong>Technical, Diagnostic &amp; Analytics Data:</strong> IP address hashes (for
                OTP rate-limiting and referral fraud prevention), browser/device type, session
                duration, and aggregated usage events via Google Tag Manager to diagnose connection
                errors and improve site reliability.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              3. How We Use Your Information &amp; Legal Bases
            </h2>
            <p className="mt-2">We process personal data solely for the following purposes:</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>Service Delivery (Contractual Necessity):</strong> Sending Email OTP sign-in
                codes, saving your reusable applicant profile so you do not have to re-enter context
                before repeat practice sessions, conducting live AI voice simulations, and generating
                structured readiness reports.
              </li>
              <li>
                <strong>Billing, Credit Ledger &amp; Automatic Failure Refunds:</strong> Tracking
                purchased credits across web and Android, restoring credits automatically if a live
                voice session fails to connect before conversation begins, and calculating eligible
                affiliate referral commissions without exposing referred users&apos; names or email
                addresses to referrers.
              </li>
              <li>
                <strong>Security &amp; Abuse Prevention (Legitimate Interests):</strong> Enforcing
                OTP rate limits, preventing unauthorized account access, and auditing payment
                webhooks.
              </li>
              <li>
                <strong>Explicit Consent Controls:</strong> Accessing your device microphone during
                active sessions and honoring optional transcript/recording retention preferences.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              4. Voice Audio Handling &amp; AI Model Training Policy
            </h2>
            <p className="mt-2">
              Microphone capture is active only while you are inside an active practice room and can
              be muted or ended at any moment. Your personal preparation profiles, voice streams, and
              session transcripts are isolated to your account, encrypted in transit (TLS 1.2+) and
              at rest, and are <strong>never</strong> sold, published publicly, or used by VisaPrepAI
              to train public or third-party foundation AI models.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              5. Service Providers &amp; Sub-Processors
            </h2>
            <p className="mt-2">
              We share limited operational data only with trusted infrastructure providers bound by
              confidentiality and data-processing obligations:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>AI Speech &amp; Evaluation Provider (Google Gemini API):</strong> Processes
                live session audio and prompt context to generate interviewer speech and structured
                readiness assessments.
              </li>
              <li>
                <strong>Payment Processor (Stripe, Inc. &amp; Google Play Billing):</strong>{" "}
                Processes subscription checkouts, one-time credit packs, and billing portal actions.
              </li>
              <li>
                <strong>Transactional Email Provider (SMTP):</strong> Delivers one-time verification
                codes and essential billing receipts.
              </li>
              <li>
                <strong>Cloud Hosting &amp; Analytics:</strong> Secure web/API hosting infrastructure
                and Google Tag Manager for aggregated site performance measurement.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              6. Data Retention, Export &amp; Permanent Account Deletion
            </h2>
            <p className="mt-2">
              Preparation profiles and session transcripts are retained according to the configurable
              retention window in your account settings so you can track progress across practice
              attempts. You have full self-service control at any time inside{" "}
              <Link
                href="/dashboard/settings"
                className="font-semibold text-[#2563EB] hover:underline"
              >
                Dashboard &rarr; Privacy &amp; Settings
              </Link>{" "}
              to:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>Download a portable JSON export of your profile, transcripts, and credit ledger.</li>
              <li>Clear saved preparation questionnaire answers or past interview reports.</li>
              <li>
                <strong>Permanently delete your VisaPrepAI account</strong> and associated profile
                and interview records (applicable both to web users and Google Play mobile users).
              </li>
            </ul>
            <p className="mt-2">
              If you cannot sign in, email{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-semibold text-[#2563EB] hover:underline"
              >
                {SUPPORT_EMAIL}
              </a>{" "}
              from your registered email address to request deletion; verified deletion requests are
              completed within 7 business days, subject only to mandatory tax/accounting transaction
              logs required by law.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              7. Cookies, Age Eligibility (18+) &amp; International Transfers
            </h2>
            <p className="mt-2">
              VisaPrepAI uses essential authentication cookies/storage to maintain your signed-in
              session and currency preference (`USD`, `PKR`, `INR`), alongside Google Tag Manager to
              measure aggregate page traffic. VisaPrepAI is designed for adult visa, university, and
              career applicants aged <strong>18 and older</strong>; we do not knowingly collect data
              from children under 18. Because our cloud servers and AI processors operate globally
              (including in the United States and Europe), your data may be processed outside your
              home country under encrypted transport and contractual safeguards.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">8. Updates to This Policy</h2>
            <p className="mt-2">
              When we make material updates to our data practices, we revise the Effective Date at
              the top of this page and notify active account holders where required. Review our{" "}
              <Link href="/legal/terms" className="font-semibold text-[#2563EB] hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/editorial-policy"
                className="font-semibold text-[#2563EB] hover:underline"
              >
                Editorial Policy
              </Link>{" "}
              for additional platform disclosures.
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
