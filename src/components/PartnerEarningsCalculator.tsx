"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Lock, TrendingUp } from "lucide-react";

export function PartnerEarningsCalculator() {
  const [studentsPerMonth, setStudentsPerMonth] = useState<number>(60);
  const [currency, setCurrency] = useState<"USD" | "PKR" | "INR">("PKR");

  // Blended average student order across $15 5-Interview Pack, $19 Starter, and $49 Pro = ~$39
  const avgOrderUsd = 39;
  const commissionRate = 0.1;
  const monthlyUsd = Math.round(studentsPerMonth * avgOrderUsd * commissionRate);
  const annualUsd = monthlyUsd * 12;

  const formatPrimary = (usd: number) => {
    if (currency === "PKR") {
      const pkr = Math.round((usd * 278) / 500) * 500;
      return `~Rs. ${pkr.toLocaleString("en-US")}`;
    }
    if (currency === "INR") {
      const inr = Math.round((usd * 84.5) / 500) * 500;
      return `~₹${inr.toLocaleString("en-IN")}`;
    }
    return `$${usd.toLocaleString("en-US")}`;
  };

  return (
    <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-[0_18px_45px_-18px_rgba(37,99,235,0.18)] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <TrendingUp className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">
              10% Partner Commission Estimator
            </h3>
            <p className="text-xs text-slate-500">
              Slide to estimate monthly &amp; annual agency or creator payouts
            </p>
          </div>
        </div>

        <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-1 text-xs font-bold">
          {(["PKR", "INR", "USD"] as const).map((cur) => (
            <button
              key={cur}
              type="button"
              onClick={() => setCurrency(cur)}
              className={`cursor-pointer rounded-full px-3 py-1 transition ${
                currency === cur
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {cur === "PKR" ? "🇵🇰 PKR" : cur === "INR" ? "🇮🇳 INR" : "🇺🇸 USD"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between text-sm font-bold text-slate-800">
          <span>Referred Applicants / Month</span>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
            {studentsPerMonth} applicants / mo
          </span>
        </div>

        <input
          type="range"
          min={10}
          max={250}
          step={5}
          value={studentsPerMonth}
          onChange={(e) => setStudentsPerMonth(Number(e.target.value))}
          aria-label="Referred applicants per month"
          className="mt-4 h-2.5 w-full cursor-pointer appearance-none rounded-full bg-blue-100 accent-blue-600"
        />
        <div className="mt-1.5 flex justify-between text-[11px] font-semibold text-slate-400">
          <span>10 / mo</span>
          <span>60 / mo</span>
          <span>150 / mo</span>
          <span>250 / mo</span>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
          <div className="text-xs font-bold tracking-wide text-slate-500 uppercase">
            Estimated Monthly Commission
          </div>
          <div className="mt-1.5 text-2xl font-black text-slate-900 sm:text-3xl">
            {formatPrimary(monthlyUsd)}
            <span className="text-sm font-semibold text-slate-500"> / mo</span>
          </div>
          {currency !== "USD" && (
            <div className="mt-1 text-xs font-semibold text-blue-700">
              Paid as ${monthlyUsd} USD (payout threshold: $100)
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
          <div className="text-xs font-bold tracking-wide text-emerald-800 uppercase">
            Estimated Annual Partner Income
          </div>
          <div className="mt-1.5 text-2xl font-black text-emerald-900 sm:text-3xl">
            {formatPrimary(annualUsd)}
            <span className="text-sm font-semibold text-emerald-700"> / yr</span>
          </div>
          <div className="mt-1 text-xs font-semibold text-emerald-700">
            ${annualUsd.toLocaleString("en-US")} USD/yr at 10% revenue share
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 sm:flex-row">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
          <Lock className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>100% Client Privacy: Referred student names &amp; emails remain completely hidden.</span>
        </div>
        <Link
          href="/register?next=%2Fdashboard%2Freferrals"
          rel="nofollow"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
        >
          <span>Get My 10% Partner Link</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
