import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service & Billing Policy",
  description:
    "VisaPrepAI terms governing educational AI mock interviews, Starter, Pro, and Business & Institutions subscriptions, one-time credit packs, cancellation, refunds, and affiliate payouts.",
  path: "/legal/terms",
});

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

      <main id="main-content" className="mx-auto max-w-3xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <nav className="mb-4 flex items-center gap-1.5 text-xs text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#2563EB] hover:underline">Home</Link>
          <span className="text-slate-300">/</span>
          <span className="font-semibold text-[#0F172A]">Terms of Service</span>
        </nav>

        <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
          Legal &amp; Platform Rules
        </div>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-xs text-slate-500">
          Effective Date: December 11, 2026 &bull; Governing use of VisaPrepAI ({SITE_DOMAIN}) web
          and mobile interview simulators.
        </p>

        <div className="mt-8 space-y-8 text-sm leading-7 text-slate-700">
          <section>
            <h2 className="text-lg font-bold text-slate-900">
              1. Independent Educational Practice Scope (No Government Affiliation)
            </h2>
            <p className="mt-2">
              VisaPrepAI is an independent AI-powered communication and interview-readiness
              simulator. We are <strong>not affiliated with, endorsed by, or connected to</strong>{" "}
              the U.S. Department of State, U.S. Embassies or Consulates, UK Visas and Immigration
              (UKVI), Immigration, Refugees and Citizenship Canada (IRCC), the Canada Border Services
              Agency (CBSA), the Australian Department of Home Affairs, any Schengen member-state
              embassy, VFS Global, TLScontact, or any university or employer.
            </p>
            <p className="mt-2">
              All simulated interviewers, readiness rubric scores, and sample answer upgrades are for
              educational speaking practice only. Nothing on {SITE_DOMAIN} constitutes legal
              immigration advice, and practicing on VisaPrepAI does not predict, influence, or
              guarantee visa issuance, admission, or employment.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              2. Eligibility (18+) &amp; Email OTP Account Security
            </h2>
            <p className="mt-2">
              You must be at least 18 years old to register an account or purchase credits. Accounts
              are authenticated via passwordless 6-digit Email OTP sent to your verified email
              address. Accounts are strictly for individual applicant use (unless provisioned under a
              Business &amp; Institutions plan) and may not be shared, resold, or accessed via
              automated scripts.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              3. Plans, Credits, Subscriptions &amp; Currency Display
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong>Free Account Registration:</strong> Creating a VisaPrepAI account via Google
                or Email OTP is free ($0) and includes 1 Free 3-Minute Diagnostic Voice Round, a
                saved preparation profile, written guides, and sample walkthroughs. Full live AI
                voice interview sessions require a One-Time Credit Pack ($5, $15, or $39) or an
                active paid subscription (Starter $19/month, Pro $49/month, or Business &amp;
                Institutions $199/month).
              </li>
              <li>
                <strong>Checkout Currency:</strong> All web checkouts are priced and billed in United
                States Dollars (<strong>USD</strong>) via Stripe, unless processed in local currency
                through Google Play Billing on Android. Reference display toggles in PKR or INR on{" "}
                <Link href="/pricing" className="font-semibold text-[#2563EB] hover:underline">
                  Pricing
                </Link>{" "}
                are approximate estimates for convenience only.
              </li>
              <li>
                <strong>Recurring Renewal &amp; Cancellation:</strong> Monthly subscriptions renew
                automatically at the end of each billing cycle unless cancelled beforehand. You can
                cancel recurring renewal at any time in{" "}
                <Link
                  href="/dashboard/billing"
                  rel="nofollow"
                  className="font-semibold text-[#2563EB] hover:underline"
                >
                  Dashboard &rarr; Subscriptions &amp; Credits
                </Link>{" "}
                (or inside Google Play Subscriptions for mobile purchases) and retain access to your
                remaining period allowance through the end of the paid billing cycle.
              </li>
              <li>
                <strong>Promotional &amp; Discount Codes:</strong> Admin-issued promo codes apply
                only to eligible plans during valid dates, may not be combined or redeemed for cash,
                and are subject to per-user redemption limits.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              4. Credit Ledger, Connection Safeguards &amp; Refund Policy
            </h2>
            <p className="mt-2">
              Interview credits are recorded in an auditable account ledger and reserved when a live
              AI session starts. If a live voice connection drops or fails due to a verified system
              or provider error before spoken interview interaction begins, the reserved credit is
              automatically restored to your balance.
            </p>
            <p className="mt-2">
              If you experience a billing error or duplicate charge, submit a billing inquiry via our{" "}
              <Link
                href="/contact?topic=billing_credits"
                className="font-semibold text-[#2563EB] hover:underline"
              >
                online Contact Form
              </Link>{" "}
              within 7 days of the transaction using your account email. Refunds on unused first-time
              web purchases are evaluated in good faith; digital credits already consumed in
              completed AI voice sessions are non-refundable.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              5. Affiliate &amp; Referral Commission Program
            </h2>
            <p className="mt-2">
              When the VisaPrepAI referral program is active, registered members receive a personal
              referral code and link. Referrers earn the configured percentage commission (default{" "}
              <strong>10%</strong> in USD) on a referred new user&apos;s first verified paid purchase
              completed after Email OTP registration, subject to program fairness caps and anti-fraud
              checks:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                Self-referrals, duplicate accounts, misleading advertising, or impersonating official
                embassy/government websites strictly forfeit commissions.
              </li>
              <li>
                To protect applicant privacy, referred users&apos; names and email addresses remain
                permanently hidden from referrers.
              </li>
              <li>
                Verified available commissions can be requested for payout once your balance reaches
                the configured minimum payout threshold (default <strong>$100.00 USD</strong>).
                Commissions from refunded, charged-back, or fraudulent transactions are automatically
                reversed.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              6. Acceptable Use &amp; Truthful Preparation
            </h2>
            <p className="mt-2">
              VisaPrepAI is designed to help applicants articulate their <strong>truthful</strong>{" "}
              personal, academic, professional, and financial facts clearly and concisely. You agree
              not to use the platform to fabricate fraudulent immigration claims, enter sensitive
              government ID or banking numbers, probe or disrupt API endpoints, or reverse-engineer
              voice models.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              7. Disclaimer of Warranties &amp; Limitation of Liability
            </h2>
            <p className="mt-2">
              THE SERVICE IS PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; WITHOUT
              WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. TO THE MAXIMUM EXTENT PERMITTED BY
              APPLICABLE LAW, VISAPREPAI SHALL NOT BE LIABLE FOR ANY VISA REFUSAL, ADMINISTRATIVE
              PROCESSING DELAY, TRAVEL LOSS, ADMISSION DECISION, OR INDIRECT DAMAGES ARISING FROM USE
              OF THE SIMULATOR, AND OUR AGGREGATE LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID TO
              VISAPREPAI IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">8. Contact &amp; Related Policies</h2>
            <p className="mt-2">
              Questions about these Terms or billing can be submitted anytime through our{" "}
              <Link href="/contact" className="font-semibold text-[#2563EB] hover:underline">
                Contact Us Form
              </Link>
              . Please also review our{" "}
              <Link href="/legal/privacy" className="font-semibold text-[#2563EB] hover:underline">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/editorial-policy"
                className="font-semibold text-[#2563EB] hover:underline"
              >
                Editorial Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
