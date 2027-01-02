"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  DollarSign,
  Globe,
  Link2,
  Lock,
  QrCode,
  ShieldCheck,
  Sparkles,
  Tag,
  Wallet,
} from "lucide-react";
import { affiliateClient } from "@/lib/affiliate-client";
import type { AffiliateBrandTheme, AffiliateProgramInfo } from "@/lib/affiliate-types";
import { AffiliatePortalFooter, AffiliatePortalHeader } from "./AffiliatePortalChrome";

export function AffiliateLandingView({ theme }: { theme: AffiliateBrandTheme }) {
  const [program, setProgram] = useState<AffiliateProgramInfo | null>(null);
  const [referralsPerMonth, setReferralsPerMonth] = useState<number>(25);
  const [avgPlanPrice, setAvgPlanPrice] = useState<number>(19);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showTermsModal, setShowTermsModal] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    async function loadProgram() {
      try {
        const info = await affiliateClient.getProgram();
        if (active) setProgram(info);
      } catch {
        // Fallback defaults render smoothly
      }
    }
    void loadProgram();
    return () => {
      active = false;
    };
  }, []);

  const defaultRate = program?.default_commission_percent ?? 20;
  const cookieDays = program?.cookie_window_days ?? 30;
  const holdDays = program?.hold_period_days ?? 30;
  const minPayoutUsd = program?.min_payout_usd ?? 50;
  const registrationEnabled = program?.registration_enabled ?? true;
  const estimatedMonthlyCommission = Math.round(
    referralsPerMonth * avgPlanPrice * (defaultRate / 100),
  );

  const faqs = [
    {
      q: `How much commission do ${theme.brandName} affiliates earn?`,
      a: `Our default partner commission rate is ${defaultRate}% on verified eligible net customer payments (after promotional discounts and excluding taxes). Depending on your approved affiliate agreement, our partnerships team may assign one-time, reduced-renewal, limited-duration, or lifetime recurring commission plans.`,
    },
    {
      q: "How are referrals and promotional coupons tracked?",
      a: `Every approved partner receives a unique referral identifier (such as ?ref=${theme.codeExample}), deep links to approved landing pages, campaign UTM tags, downloadable QR codes, and optional branded coupon codes (such as ${theme.couponExample}). Referrals are tracked server-side for ${cookieDays} days and permanently linked to the customer once they register.`,
    },
    {
      q: "Are applications approved automatically?",
      a: "No. To protect brand integrity and ensure high-quality partnerships, every application is manually reviewed by our partnerships team. Pending applicants can sign in to view their application status, while referral links and coupons activate immediately upon approval.",
    },
    {
      q: "When and how are commissions paid out?",
      a: `Commissions are generated only after a verified customer payment succeeds. Earned commissions enter a ${holdDays}-day holding period to cover refunds or payment disputes, after which they move into your Available Balance. Once your Available Balance reaches $${minPayoutUsd} USD, you can request a payout via configured methods such as Bank Transfer, PayPal, or Payoneer.`,
    },
    {
      q: "Does an affiliate account include a paid customer subscription or mobile app access?",
      a: `No. The ${theme.brandName} Affiliate Portal is a dedicated web-only partner management platform with strict security boundaries. Partner accounts do not grant customer subscriptions and never expose private customer emails, phone numbers, or payment details.`,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <AffiliatePortalHeader
        theme={theme}
        rightSlot={
          <div className="flex items-center gap-2.5">
            <Link
              href="/affiliate/login"
              rel="nofollow"
              className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 sm:px-4 sm:text-sm"
            >
              Affiliate Login
            </Link>
            {registrationEnabled ? (
              <Link
                href="/affiliate/register"
                rel="nofollow"
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-sm transition sm:text-sm ${theme.primaryBgClass} ${theme.primaryHoverClass}`}
              >
                <span>Join Affiliate Program</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <span className="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-500">
                Applications Closed
              </span>
            )}
          </div>
        }
      />

      {/* Hero Section */}
      <section className={`relative overflow-hidden py-16 text-white sm:py-24 ${theme.darkHeroBgClass}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold">
                <Sparkles className="h-3.5 w-3.5 text-[#FACC15]" />
                <span>Official {theme.brandName} Partner Program • Web Portal</span>
              </div>

              <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Partner with {theme.brandName} &amp; Earn{" "}
                <span style={{ color: theme.secondaryHex }}>{defaultRate}% Commission</span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Recommend {theme.tagline} to your students, audience, or community. Track every
                click, campaign, coupon redemption, and commission in real time from your dedicated
                partner dashboard.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {registrationEnabled ? (
                  <Link
                    href="/affiliate/register"
                    rel="nofollow"
                    className={`inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold shadow-lg transition hover:opacity-95 ${theme.accentPillClass}`}
                  >
                    <span>Join Affiliate Program</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <div className="rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-amber-200">
                    New partner applications are temporarily paused by the administrator.
                  </div>
                )}

                <Link
                  href="/affiliate/login"
                  rel="nofollow"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
                >
                  <span>Affiliate Login</span>
                </Link>
              </div>

              <p className="text-xs leading-relaxed text-slate-300">
                * Default partner commission is {defaultRate}% on eligible net payments (after
                customer discounts, excluding tax). Actual commission rates and renewal eligibility
                depend on your approved affiliate agreement.
              </p>
            </div>

            {/* Interactive Earnings Estimator Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white p-6 text-[#0F172A] shadow-2xl sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Partner Earnings Simulator
                    </p>
                    <h2 className="text-lg font-extrabold text-[#0F172A]">
                      Estimate Your Commission
                    </h2>
                  </div>
                  <span
                    className={`rounded-xl border px-3 py-1 text-xs font-extrabold ${theme.badgeClass}`}
                  >
                    {defaultRate}% Default Rate
                  </span>
                </div>

                <div className="mt-5 space-y-5">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>Referred Paying Customers / Month</span>
                      <span className={theme.primaryTextClass}>{referralsPerMonth} customers</span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={250}
                      step={5}
                      value={referralsPerMonth}
                      onChange={(e) => setReferralsPerMonth(Number(e.target.value))}
                      className="mt-2 w-full accent-[#0F172A]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>Average Eligible Package Payment</span>
                      <span className={theme.primaryTextClass}>${avgPlanPrice}.00 USD</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={99}
                      step={1}
                      value={avgPlanPrice}
                      onChange={(e) => setAvgPlanPrice(Number(e.target.value))}
                      className="mt-2 w-full accent-[#0F172A]"
                    />
                  </div>

                  <div className={`rounded-xl p-4 ${theme.accentBgClass}`}>
                    <div className="text-xs font-semibold text-slate-600">
                      Estimated Commission at {defaultRate}% Baseline
                    </div>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-3xl font-black text-[#0F172A]">
                        ${estimatedMonthlyCommission.toLocaleString()}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">USD</span>
                    </div>
                    <p className="mt-1.5 text-[11px] text-slate-500">
                      High-volume educators &amp; creators may qualify for recurring renewal or
                      tiered VIP schedules upon approval.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="rounded-lg border border-slate-100 bg-slate-50 p-2.5">
                      <div className="font-extrabold text-[#0F172A]">{cookieDays} Days</div>
                      <div className="text-[11px] text-slate-500">Cookie Window</div>
                    </div>
                    <div className="rounded-lg border border-slate-100 bg-slate-50 p-2.5">
                      <div className="font-extrabold text-[#0F172A]">{holdDays} Days</div>
                      <div className="text-[11px] text-slate-500">Hold Period</div>
                    </div>
                    <div className="rounded-lg border border-slate-100 bg-slate-50 p-2.5">
                      <div className="font-extrabold text-[#0F172A]">${minPayoutUsd}</div>
                      <div className="text-[11px] text-slate-500">Min Payout</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className={`inline-block rounded-full border px-3 py-1 text-xs font-bold ${theme.badgeClass}`}>
              How the Program Works
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Four Transparent Steps from Application to Payout
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                icon: BadgeCheck,
                title: "Apply & Get Approved",
                desc: "Submit your promotional channels via Email OTP verification. Our partnerships team reviews applications manually and assigns your commission plan.",
              },
              {
                step: "02",
                icon: Link2,
                title: "Share Links, QR & Coupons",
                desc: `Generate campaign links (?ref=${theme.codeExample}), QR codes, and approved promo coupons (${theme.couponExample}) tailored to your audience.`,
              },
              {
                step: "03",
                icon: BarChart3,
                title: "Server-Side Attribution",
                desc: `Clicks track for ${cookieDays} days and bind permanently when a customer registers. Every verified subscription or eligible package purchase is recorded automatically.`,
              },
              {
                step: "04",
                icon: Wallet,
                title: "Withdraw Approved Earnings",
                desc: `After the ${holdDays}-day verification hold, request payouts starting from $${minPayoutUsd} USD with downloadable payout statements.`,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl text-white ${theme.primaryBgClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-extrabold text-slate-400">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-[#0F172A]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Commission Opportunities, Tracking & Payouts */}
      <section className={`border-y border-slate-200 py-16 sm:py-20 ${theme.accentBgClass}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5">
                <DollarSign className={`h-5 w-5 ${theme.primaryTextClass}`} />
                <h3 className="text-lg font-extrabold">Commission Structures</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Standard partners start at <strong>{defaultRate}% commission</strong> on verified
                net customer payments after discounts and excluding taxes. Depending on your
                approved partner tier, agreements may include:
              </p>
              <ul className="mt-4 space-y-2 text-xs font-medium text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Standard One-Time First-Payment Commission ({defaultRate}% default)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Reduced or Limited-Duration Recurring Renewals</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Lifetime Recurring &amp; VIP Custom Schedules for Strategic Partners</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5">
                <QrCode className={`h-5 w-5 ${theme.primaryTextClass}`} />
                <h3 className="text-lg font-extrabold">Precision Referral &amp; Coupon Tracking</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Our attribution engine combines first-party server-side tracking with named
                promotional codes so you never lose credit across devices:
              </p>
              <ul className="mt-4 space-y-2 text-xs font-medium text-slate-700">
                <li className="flex items-center gap-2">
                  <Tag className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Custom partner coupon codes with admin-verified customer discounts</span>
                </li>
                <li className="flex items-center gap-2">
                  <Globe className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>UTM-compatible deep links to high-converting landing pages + SVG QR codes</span>
                </li>
                <li className="flex items-center gap-2">
                  <Lock className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Privacy-safe reporting with masked customer IDs &amp; bot click filtering</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className={`h-5 w-5 ${theme.primaryTextClass}`} />
                <h3 className="text-lg font-extrabold">Audited Ledger &amp; Withdrawals</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Every earned commission, holding release, refund adjustment, and withdrawal is
                recorded in an immutable double-entry financial ledger:
              </p>
              <ul className="mt-4 space-y-2 text-xs font-medium text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{holdDays}-day holding period for refund &amp; chargeback reconciliation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>${minPayoutUsd} USD default minimum withdrawal threshold</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Bank Transfer, PayPal &amp; Payoneer + downloadable payout statements</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Who Can Join */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className={`inline-block rounded-full border px-3 py-1 text-xs font-bold ${theme.badgeClass}`}>
              Who Can Join
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Built for Educators, Creators, Consultants &amp; Communities
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {theme.audiences.map((aud) => (
              <div key={aud.title} className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-extrabold text-[#0F172A]">{aud.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{aud.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs & Terms */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold tracking-tight sm:text-3xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-8 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-[#0F172A] sm:text-base"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Affiliate Terms Summary */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-extrabold text-[#0F172A]">
                  Affiliate Program Terms &amp; Conditions (v{program?.terms_version ?? "1.0"})
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Summary of key partner compliance, attribution, and payout policies.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowTermsModal(!showTermsModal)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                {showTermsModal ? "Hide Full Terms" : "Read Full Terms"}
              </button>
            </div>

            <ul className="mt-4 grid gap-2 text-xs text-slate-600 sm:grid-cols-2">
              <li>• Manual approval required before referral links or coupons activate.</li>
              <li>• Self-referrals, bot traffic, and trademark PPC bidding are prohibited.</li>
              <li>• Commissions calculate on actual net payment after discount, excluding tax.</li>
              <li>• Refunds and chargebacks reverse corresponding commissions automatically.</li>
            </ul>

            {showTermsModal && (
              <div className="mt-5 max-h-72 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-4 whitespace-pre-wrap text-xs leading-relaxed text-slate-700">
                {program?.terms_markdown ||
                  `${theme.brandName} Affiliate Terms & Conditions: All applications require manual approval. Default commission is ${defaultRate}% on verified net customer payments after discounts and excluding tax. Earned commissions are held for ${holdDays} days before withdrawal (minimum $${minPayoutUsd} USD). Self-referrals, paid brand-keyword bidding, misleading claims, and coupon abuse are strictly prohibited.`}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
              {registrationEnabled && (
                <Link
                  href="/affiliate/register"
                  rel="nofollow"
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white transition ${theme.primaryBgClass} ${theme.primaryHoverClass}`}
                >
                  <span>Apply to Join {theme.brandName} Affiliates</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              <Link
                href="/affiliate/login"
                rel="nofollow"
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Existing Partner Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AffiliatePortalFooter theme={theme} />
    </div>
  );
}
