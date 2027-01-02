"use client";

import Link from "next/link";
import React from "react";
import { VisaPrepLogo } from "@/components/VisaPrepLogo";
import type { AffiliateBrandTheme } from "@/lib/affiliate-types";

export function AffiliatePortalHeader({
  theme,
  rightSlot,
}: {
  theme: AffiliateBrandTheme;
  rightSlot?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          {theme.tenant === "visaprep" ? (
            <div className="flex items-center gap-2.5">
              <VisaPrepLogo href="/affiliate" size="sm" showSubtitle={false} />
              <span
                className={`rounded-full border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider ${theme.badgeClass}`}
              >
                Partners
              </span>
            </div>
          ) : (
            <Link href="/affiliate" className="flex items-center gap-2.5">
              <span
                className={`inline-flex h-9 w-9 items-center justify-center rounded-xl text-sm font-black text-white shadow-sm ${theme.primaryBgClass}`}
              >
                GK
              </span>
              <div className="leading-tight">
                <div className="flex items-center gap-2">
                  <span className="text-base font-extrabold tracking-tight text-[#0F172A] sm:text-lg">
                    {theme.brandName}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider ${theme.badgeClass}`}
                  >
                    Partners
                  </span>
                </div>
                <p className="hidden text-[11px] text-slate-500 sm:block">
                  Official Affiliate &amp; Partner Portal
                </p>
              </div>
            </Link>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {rightSlot ?? (
            <>
              <Link
                href="/affiliate/login"
                rel="nofollow"
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 sm:px-4 sm:text-sm"
              >
                Affiliate Login
              </Link>
              <Link
                href="/affiliate/register"
                rel="nofollow"
                className={`rounded-xl px-3.5 py-2 text-xs font-bold text-white shadow-sm transition sm:px-4 sm:text-sm ${theme.primaryBgClass} ${theme.primaryHoverClass}`}
              >
                Join Program
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function AffiliatePortalFooter({ theme }: { theme: AffiliateBrandTheme }) {
  return (
    <footer className="border-t border-slate-200 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold text-white">
                {theme.brandName} Affiliate Partner Network
              </span>
            </div>
            <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-400">
              Dedicated web-only partner management portal for approved educators, creators, and
              publishers promoting {theme.domainLabel}. Partner accounts operate independently of
              customer subscriptions.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-300">
            <Link href="/affiliate" className="hover:text-white">
              Program Overview
            </Link>
            <Link href="/affiliate/register" rel="nofollow" className="hover:text-white">
              Apply as Partner
            </Link>
            <Link href="/affiliate/login" rel="nofollow" className="hover:text-white">
              Partner Sign In
            </Link>
            <Link href="/" className="hover:text-white">
              {theme.domainLabel} Website
            </Link>
          </div>
        </div>
        <div className="mt-6 border-t border-white/10 pt-5 text-xs text-slate-500">
          © 2027 {theme.brandName}. All affiliate referrals, commissions, and
          payouts are subject to manual verification and official Affiliate Program Terms.
        </div>
      </div>
    </footer>
  );
}
