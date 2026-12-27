"use client";

import React, { useId, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Copy,
  DollarSign,
  Eye,
  QrCode,
  TrendingUp,
  UserCheck,
  UserPlus,
  Wallet,
} from "lucide-react";
import { formatUsdFromCents } from "@/lib/affiliate-client";
import type {
  AffiliateBrandTheme,
  AffiliateOverviewPayload,
  AffiliatePartnerProfile,
} from "@/lib/affiliate-types";

type OverviewSubTab = "pulse" | "views" | "onboarded" | "earnings";
type Ga4PrimaryMetric = "views" | "signups" | "onboarded" | "earnings";

interface Ga4SeriesPoint {
  date: string;
  label: string;
  clicks: number;
  unique_visitors: number;
  registrations: number;
  paid_users: number;
  commission_cents: number;
}

function InteractiveAreaLineChart({
  points,
  getValue,
  formatValue,
  strokeColor,
  secondaryGetValue,
  secondaryLabel,
  secondaryColor = "#0D9488",
  primaryLabel,
}: {
  points: Ga4SeriesPoint[];
  getValue: (pt: Ga4SeriesPoint) => number;
  formatValue: (val: number) => string;
  strokeColor: string;
  primaryLabel: string;
  secondaryGetValue?: (pt: Ga4SeriesPoint) => number;
  secondaryLabel?: string;
  secondaryColor?: string;
}) {
  const gradId = useId().replace(/:/g, "_");
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  if (points.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl bg-slate-50 text-xs font-medium text-slate-400">
        No activity recorded in this date window yet.
      </div>
    );
  }

  const width = 760;
  const height = 250;
  const padLeft = 54;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 34;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const primaryValues = points.map(getValue);
  const secondaryValues = secondaryGetValue ? points.map(secondaryGetValue) : [];
  const rawMax = Math.max(1, ...primaryValues, ...secondaryValues);
  const yMax = rawMax <= 4 ? 4 : Math.ceil(rawMax * 1.15);

  const xFor = (i: number) =>
    points.length === 1 ? padLeft + plotW / 2 : padLeft + (i / (points.length - 1)) * plotW;
  const yFor = (val: number) => padTop + plotH - Math.min(1, Math.max(0, val / yMax)) * plotH;

  const coords = points.map((pt, i) => ({
    x: xFor(i),
    y: yFor(getValue(pt)),
    val: getValue(pt),
    secY: secondaryGetValue ? yFor(secondaryGetValue(pt)) : null,
    secVal: secondaryGetValue ? secondaryGetValue(pt) : null,
    pt,
  }));

  const linePath = coords
    .map((c, idx) => `${idx === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${(padTop + plotH).toFixed(1)} L${coords[0].x.toFixed(1)},${(padTop + plotH).toFixed(1)} Z`;

  const secLinePath =
    secondaryGetValue && coords.length > 0
      ? coords
          .map(
            (c, idx) =>
              `${idx === 0 ? "M" : "L"}${c.x.toFixed(1)},${(c.secY ?? padTop + plotH).toFixed(1)}`,
          )
          .join(" ")
      : null;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => ({
    val: Math.round(yMax * ratio),
    y: padTop + plotH - ratio * plotH,
  }));

  const xLabelStep = Math.max(1, Math.ceil(points.length / 7));
  const activePoint = hoverIdx !== null && coords[hoverIdx] ? coords[hoverIdx] : null;

  return (
    <div className="relative select-none">
      {secondaryLabel && (
        <div className="mb-2 flex items-center justify-end gap-4 text-[11px] font-bold text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: strokeColor }}
            />
            {primaryLabel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: secondaryColor }}
            />
            {secondaryLabel}
          </span>
        </div>
      )}

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-64 w-full overflow-visible"
        onMouseLeave={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity={0.26} />
            <stop offset="95%" stopColor={strokeColor} stopOpacity={0.01} />
          </linearGradient>
        </defs>

        {yTicks.map((t, i) => (
          <g key={i}>
            <line
              x1={padLeft}
              y1={t.y}
              x2={width - padRight}
              y2={t.y}
              stroke="#E2E8F0"
              strokeDasharray={i === 0 ? undefined : "4 4"}
              strokeWidth={1}
            />
            <text
              x={padLeft - 8}
              y={t.y + 4}
              textAnchor="end"
              className="fill-slate-400 text-[10px] font-semibold"
            >
              {formatValue(t.val)}
            </text>
          </g>
        ))}

        <path d={areaPath} fill={`url(#${gradId})`} />
        <path
          d={linePath}
          fill="none"
          stroke={strokeColor}
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {secLinePath && (
          <path
            d={secLinePath}
            fill="none"
            stroke={secondaryColor}
            strokeWidth={2}
            strokeDasharray="5 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {activePoint && (
          <line
            x1={activePoint.x}
            y1={padTop}
            x2={activePoint.x}
            y2={padTop + plotH}
            stroke="#94A3B8"
            strokeDasharray="3 3"
            strokeWidth={1.2}
          />
        )}

        {coords.map((c, idx) => {
          const isHovered = hoverIdx === idx;
          const showLabel = idx % xLabelStep === 0 || idx === coords.length - 1;
          const sliceWidth = plotW / Math.max(1, coords.length);

          return (
            <g key={c.pt.date}>
              {showLabel && (
                <text
                  x={c.x}
                  y={height - 10}
                  textAnchor="middle"
                  className="fill-slate-400 text-[10px] font-semibold"
                >
                  {c.pt.label}
                </text>
              )}

              <circle
                cx={c.x}
                cy={c.y}
                r={isHovered ? 5.5 : c.val > 0 ? 3 : 2}
                fill={isHovered ? "#FFFFFF" : strokeColor}
                stroke={strokeColor}
                strokeWidth={isHovered ? 3 : 0}
              />

              {c.secY !== null && isHovered && (
                <circle
                  cx={c.x}
                  cy={c.secY}
                  r={4.5}
                  fill="#FFFFFF"
                  stroke={secondaryColor}
                  strokeWidth={2.5}
                />
              )}

              <rect
                x={c.x - sliceWidth / 2}
                y={padTop}
                width={Math.max(10, sliceWidth)}
                height={plotH}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoverIdx(idx)}
              />
            </g>
          );
        })}
      </svg>

      {activePoint && (
        <div className="pointer-events-none absolute right-3 top-2 z-20 rounded-xl border border-slate-800 bg-[#0F172A] px-3.5 py-2.5 text-xs text-white shadow-xl">
          <div className="font-extrabold text-slate-200">{activePoint.pt.label}</div>
          <div className="mt-1.5 grid grid-cols-2 gap-x-4 gap-y-1 text-[11px]">
            <span className="text-slate-400">Views:</span>
            <span className="text-right font-bold">{activePoint.pt.clicks}</span>
            <span className="text-slate-400">Signups:</span>
            <span className="text-right font-bold">{activePoint.pt.registrations}</span>
            <span className="text-slate-400">Onboarded Paid:</span>
            <span className="text-right font-bold text-emerald-400">
              {activePoint.pt.paid_users}
            </span>
            <span className="text-slate-400">Earnings:</span>
            <span className="text-right font-bold text-amber-300">
              {formatUsdFromCents(activePoint.pt.commission_cents)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function GroupedComparisonBarChart({
  points,
  barAGet,
  barBGet,
  barALabel,
  barBLabel,
  barAColor,
  barBColor,
}: {
  points: Ga4SeriesPoint[];
  barAGet: (pt: Ga4SeriesPoint) => number;
  barBGet: (pt: Ga4SeriesPoint) => number;
  barALabel: string;
  barBLabel: string;
  barAColor: string;
  barBColor: string;
}) {
  const recent = points.slice(-14);
  const maxVal = Math.max(1, ...recent.map(barAGet), ...recent.map(barBGet));

  return (
    <div>
      <div className="mb-3 flex items-center justify-end gap-4 text-[11px] font-bold text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-xs" style={{ backgroundColor: barAColor }} />
          {barALabel}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-xs" style={{ backgroundColor: barBColor }} />
          {barBLabel}
        </span>
      </div>

      <div
        style={{
          gridTemplateColumns: `repeat(${Math.max(1, recent.length)}, minmax(0, 1fr))`,
        }}
        className="grid h-52 items-end gap-1.5 border-b border-slate-200 pb-2 pt-4"
      >
        {recent.map((pt) => {
          const a = barAGet(pt);
          const b = barBGet(pt);
          const hA = Math.max(4, Math.round((a / maxVal) * 155));
          const hB = Math.max(4, Math.round((b / maxVal) * 155));

          return (
            <div
              key={pt.date}
              className="group flex flex-col items-center gap-1"
              title={`${pt.label}: ${a} ${barALabel}, ${b} ${barBLabel}`}
            >
              <div className="flex items-end gap-0.5">
                <div
                  style={{ height: `${hA}px`, backgroundColor: barAColor }}
                  className="w-2 rounded-t-xs opacity-85 transition group-hover:opacity-100 sm:w-2.5"
                />
                <div
                  style={{ height: `${hB}px`, backgroundColor: barBColor }}
                  className="w-2 rounded-t-xs opacity-95 transition group-hover:opacity-100 sm:w-2.5"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-1.5 flex justify-between text-[10px] font-semibold text-slate-400">
        <span>{recent[0]?.label}</span>
        <span>{recent[Math.floor(recent.length / 2)]?.label}</span>
        <span>{recent[recent.length - 1]?.label}</span>
      </div>
    </div>
  );
}

function DonutBreakdownChart({
  centerTitle,
  centerValue,
  segments,
}: {
  centerTitle: string;
  centerValue: string;
  segments: Array<{ label: string; value: number; display: string; color: string }>;
}) {
  const total = segments.reduce((acc, s) => acc + Math.max(0, s.value), 0);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  const arcs = segments.reduce<
    Array<{
      label: string;
      value: number;
      display: string;
      color: string;
      dash: number;
      offset: number;
    }>
  >((acc, seg) => {
    const prevSum = acc.reduce((sum, item) => sum + item.dash, 0);
    const ratio = total > 0 ? Math.max(0, seg.value) / total : 0;
    const dash = ratio * circumference;
    acc.push({
      ...seg,
      dash,
      offset: -prevSum,
    });
    return acc;
  }, []);

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row">
      <div className="relative flex h-38 w-38 shrink-0 items-center justify-center">
        <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="#F1F5F9"
            strokeWidth="16"
          />
          {total > 0 &&
            arcs.map((arc) => (
              <circle
                key={arc.label}
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke={arc.color}
                strokeWidth="16"
                strokeDasharray={`${arc.dash} ${circumference}`}
                strokeDashoffset={arc.offset}
              />
            ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {centerTitle}
          </span>
          <span className="text-base font-black text-[#0F172A]">{centerValue}</span>
        </div>
      </div>

      <div className="w-full flex-1 space-y-2.5">
        {segments.map((seg) => {
          const pct = total > 0 ? Math.round((Math.max(0, seg.value) / total) * 100) : 0;
          return (
            <div key={seg.label} className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 font-semibold text-slate-700">
                <span
                  className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: seg.color }}
                />
                <span>{seg.label}</span>
              </span>
              <span className="font-extrabold text-[#0F172A]">
                {seg.display}{" "}
                <span className="text-[10px] font-semibold text-slate-400">({pct}%)</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function AffiliateGa4AnalyticsOverview({
  theme,
  partner,
  overview,
  dateRange,
  onChangeDateRange,
  copiedKey,
  onCopyLink,
  onNavigateSection,
}: {
  theme: AffiliateBrandTheme;
  partner: AffiliatePartnerProfile;
  overview: AffiliateOverviewPayload;
  dateRange: string;
  onChangeDateRange: (range: string) => void;
  copiedKey: string | null;
  onCopyLink: (url: string) => void;
  onNavigateSection: (
    section: "links" | "customers" | "commissions" | "payouts" | "campaigns",
  ) => void;
}) {
  const [subTab, setSubTab] = useState<OverviewSubTab>("pulse");
  const [selectedMetric, setSelectedMetric] = useState<Ga4PrimaryMetric>("views");

  const cards = overview.cards;
  const analytics = overview.analytics;

  const points: Ga4SeriesPoint[] = (overview.series || []).map((pt) => ({
    date: pt.date,
    label: pt.label,
    clicks: pt.clicks || 0,
    unique_visitors: pt.unique_visitors ?? pt.clicks ?? 0,
    registrations: pt.registrations || 0,
    paid_users: pt.paid_users ?? 0,
    commission_cents: pt.commission_cents || 0,
  }));

  const stages = overview.stage_breakdown || {
    active_subscriber: cards.active_referred_subscribers,
    registered: Math.max(0, cards.total_registered_users - cards.total_paid_subscribers),
    free_trial: 0,
    canceled: Math.max(0, cards.total_paid_subscribers - cards.active_referred_subscribers),
    refunded: 0,
  };

  const metricTabs: Array<{
    id: Ga4PrimaryMetric;
    title: string;
    primaryValue: string;
    subText: string;
    color: string;
    icon: React.ElementType;
  }> = [
    {
      id: "views",
      title: "Total Views",
      primaryValue: cards.total_referral_clicks.toLocaleString(),
      subText: `${cards.estimated_unique_visitors.toLocaleString()} unique visitors`,
      color: theme.primaryHex,
      icon: Eye,
    },
    {
      id: "signups",
      title: "Signups",
      primaryValue: cards.total_registered_users.toLocaleString(),
      subText: `${analytics.visitor_to_registration_percent.toFixed(1)}% view → signup`,
      color: "#0284C7",
      icon: UserPlus,
    },
    {
      id: "onboarded",
      title: "Onboarded Users",
      primaryValue: cards.total_paid_subscribers.toLocaleString(),
      subText: `${cards.active_referred_subscribers.toLocaleString()} active subscribers`,
      color: "#059669",
      icon: UserCheck,
    },
    {
      id: "earnings",
      title: "Earnings",
      primaryValue: formatUsdFromCents(cards.lifetime_earnings_cents),
      subText: `${formatUsdFromCents(cards.available_balance_cents)} available now`,
      color: "#D97706",
      icon: DollarSign,
    },
  ];

  const activeMetricMeta = metricTabs.find((m) => m.id === selectedMetric) || metricTabs[0];

  const maxFunnelBase = Math.max(1, cards.estimated_unique_visitors, cards.total_referral_clicks);
  const funnelSteps = [
    {
      label: "Referral Link Views",
      count: cards.total_referral_clicks,
      pctOfTop: 100,
      badge: `${cards.estimated_unique_visitors} unique`,
      color: theme.primaryHex,
    },
    {
      label: "Account Signups",
      count: cards.total_registered_users,
      pctOfTop: Math.min(100, Math.round((cards.total_registered_users / maxFunnelBase) * 100)),
      badge: `${analytics.visitor_to_registration_percent.toFixed(1)}% of visitors`,
      color: "#0284C7",
    },
    {
      label: "Onboarded Paid Users",
      count: cards.total_paid_subscribers,
      pctOfTop: Math.min(100, Math.round((cards.total_paid_subscribers / maxFunnelBase) * 100)),
      badge: `${analytics.registration_to_paid_percent.toFixed(1)}% of signups`,
      color: "#059669",
    },
    {
      label: "Retained Active Subscribers",
      count: cards.active_referred_subscribers,
      pctOfTop: Math.min(
        100,
        Math.round((cards.active_referred_subscribers / maxFunnelBase) * 100),
      ),
      badge: `${analytics.subscriber_retention_percent.toFixed(0)}% retention`,
      color: "#0D9488",
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">
            Partner Analytics — {partner.full_name}
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">
            Active Agreement: <strong>{partner.commission_terms.plan_name}</strong> (
            {partner.commission_terms.first_payment_percent}% first payment
            {partner.commission_terms.recurring_payment_percent > 0
              ? ` • ${partner.commission_terms.recurring_payment_percent}% renewals`
              : ""}
            )
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
          {[
            { k: "7d", l: "7D" },
            { k: "30d", l: "30D" },
            { k: "90d", l: "90D" },
            { k: "mtd", l: "MTD" },
            { k: "ytd", l: "YTD" },
            { k: "all", l: "All" },
          ].map((r) => (
            <button
              key={r.k}
              type="button"
              onClick={() => onChangeDateRange(r.k)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                dateRange === r.k
                  ? `${theme.primaryBgClass} text-white`
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {r.l}
            </button>
          ))}
        </div>
      </div>

      {partner.is_approved && overview.default_referral_url && (
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-2xs sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className={`hidden rounded-lg px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider sm:inline-block ${theme.badgeClass}`}
            >
              Share Link
            </span>
            <span className="truncate font-mono text-xs font-bold text-[#0F172A] sm:text-sm">
              {overview.default_referral_url}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => onCopyLink(overview.default_referral_url || "")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-extrabold text-white transition ${theme.primaryBgClass} ${theme.primaryHoverClass}`}
            >
              {copiedKey === "default_url" ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection("links")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <QrCode className="h-3.5 w-3.5" />
              <span>QR &amp; Deep Links</span>
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-2">
        {[
          { id: "pulse" as const, label: "GA4 Overview Pulse", icon: TrendingUp },
          { id: "views" as const, label: "Views & Traffic", icon: Eye },
          { id: "onboarded" as const, label: "Signups & Onboarded Users", icon: UserCheck },
          { id: "earnings" as const, label: "Earnings & Payout Balance", icon: Wallet },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                isActive
                  ? `${theme.primaryBgClass} text-white shadow-xs`
                  : "bg-white text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {subTab === "pulse" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs lg:col-span-8">
            <div className="grid grid-cols-2 border-b border-slate-200 sm:grid-cols-4">
              {metricTabs.map((m) => {
                const Icon = m.icon;
                const active = selectedMetric === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMetric(m.id)}
                    style={{
                      borderTopColor: active ? m.color : "transparent",
                    }}
                    className={`flex flex-col items-start border-r border-t-[3px] border-r-slate-100 p-4 text-left transition last:border-r-0 ${
                      active ? "bg-white" : "bg-slate-50/70 hover:bg-slate-100/60"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <span>{m.title}</span>
                      <Icon
                        className="h-3.5 w-3.5"
                        style={{ color: active ? m.color : "#94A3B8" }}
                      />
                    </div>
                    <div className="mt-1.5 text-2xl font-black tracking-tight text-[#0F172A]">
                      {m.primaryValue}
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-slate-500">{m.subText}</div>
                  </button>
                );
              })}
            </div>

            <div className="p-5">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-extrabold text-[#0F172A]">
                    {activeMetricMeta.title} Over Time
                  </h2>
                  <p className="text-xs text-slate-500">
                    Hover over any date on the graph to inspect daily views, signups, onboarded
                    users, and earnings
                  </p>
                </div>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                  Conv. Rate: {cards.conversion_rate_percent.toFixed(2)}%
                </span>
              </div>

              <InteractiveAreaLineChart
                points={points}
                primaryLabel={activeMetricMeta.title}
                strokeColor={activeMetricMeta.color}
                getValue={(pt) => {
                  if (selectedMetric === "views") return pt.clicks;
                  if (selectedMetric === "signups") return pt.registrations;
                  if (selectedMetric === "onboarded") return pt.paid_users;
                  return Number((pt.commission_cents / 100).toFixed(2));
                }}
                formatValue={(val) =>
                  selectedMetric === "earnings" ? `$${val}` : val.toLocaleString()
                }
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-4">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-[#0F172A]">
                  User Onboarding Funnel
                </h2>
                <BarChart3 className="h-4 w-4 text-slate-400" />
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                Visual journey from referral view to active paying subscriber
              </p>

              <div className="mt-5 space-y-4">
                {funnelSteps.map((st) => (
                  <div key={st.label}>
                    <div className="flex items-baseline justify-between text-xs">
                      <span className="font-bold text-slate-700">{st.label}</span>
                      <span className="font-black text-[#0F172A]">
                        {st.count.toLocaleString()}{" "}
                        <span className="text-[11px] font-semibold text-slate-400">
                          ({st.badge})
                        </span>
                      </span>
                    </div>
                    <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.max(st.count > 0 ? 8 : 0, st.pctOfTop)}%`,
                          backgroundColor: st.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-slate-100 bg-slate-50 p-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-600">Available for Payout</span>
                <span className="text-base font-black text-emerald-700">
                  {formatUsdFromCents(cards.available_balance_cents)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSubTab("earnings")}
                className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
              >
                <span>Open Earnings &amp; Payout Charts</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {subTab === "views" && (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <div className="text-[11px] font-bold uppercase text-slate-400">
                Total Referral Link Views
              </div>
              <div className="mt-1 text-2xl font-black text-[#0F172A]">
                {cards.total_referral_clicks.toLocaleString()}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">Bot-filtered link opens</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <div className="text-[11px] font-bold uppercase text-slate-400">
                Estimated Unique Visitors
              </div>
              <div className="mt-1 text-2xl font-black text-[#0F172A]">
                {cards.estimated_unique_visitors.toLocaleString()}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">Distinct 24h visitor sessions</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <div className="text-[11px] font-bold uppercase text-slate-400">
                Average Earnings Per Click (EPC)
              </div>
              <div className="mt-1 text-2xl font-black text-[#0F172A]">
                {formatUsdFromCents(analytics.earnings_per_click_cents)}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">
                View → Signup: {analytics.visitor_to_registration_percent.toFixed(2)}%
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-extrabold text-[#0F172A]">
                  Total Views vs. Unique Visitors Trend
                </h2>
                <p className="text-xs text-slate-500">
                  Daily comparison of total referral clicks against unique visitors
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateSection("campaigns")}
                className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                View UTM Campaigns &rarr;
              </button>
            </div>

            <InteractiveAreaLineChart
              points={points}
              primaryLabel="Total Views"
              strokeColor={theme.primaryHex}
              getValue={(pt) => pt.clicks}
              secondaryLabel="Unique Visitors"
              secondaryColor="#0D9488"
              secondaryGetValue={(pt) => pt.unique_visitors}
              formatValue={(val) => val.toLocaleString()}
            />
          </div>
        </div>
      )}

      {subTab === "onboarded" && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <div className="text-[11px] font-bold uppercase text-slate-400">Total Signups</div>
              <div className="mt-1 text-2xl font-black text-[#0F172A]">
                {cards.total_registered_users.toLocaleString()}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">Attributed registrations</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <div className="text-[11px] font-bold uppercase text-slate-400">
                Onboarded Paid Users
              </div>
              <div className="mt-1 text-2xl font-black text-emerald-700">
                {cards.total_paid_subscribers.toLocaleString()}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">
                {analytics.registration_to_paid_percent.toFixed(1)}% signup → paid
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <div className="text-[11px] font-bold uppercase text-slate-400">
                Active Subscribers
              </div>
              <div className="mt-1 text-2xl font-black text-[#0F172A]">
                {cards.active_referred_subscribers.toLocaleString()}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">Currently active subscriptions</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <div className="text-[11px] font-bold uppercase text-slate-400">
                Subscriber Retention
              </div>
              <div className="mt-1 text-2xl font-black text-[#0F172A]">
                {analytics.subscriber_retention_percent.toFixed(1)}%
              </div>
              <div className="mt-0.5 text-xs text-slate-500">Active / total ever paid</div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
              <h2 className="text-sm font-extrabold text-[#0F172A]">
                Daily Signups vs. Paid Onboarded Users (Last 14 Days)
              </h2>
              <p className="mb-3 text-xs text-slate-500">
                Side-by-side comparison of free account signups and paid package conversions
              </p>
              <GroupedComparisonBarChart
                points={points}
                barALabel="Signups"
                barBLabel="Paid Onboarded"
                barAColor="#38BDF8"
                barBColor="#059669"
                barAGet={(pt) => pt.registrations}
                barBGet={(pt) => pt.paid_users}
              />
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5">
              <div>
                <h2 className="text-sm font-extrabold text-[#0F172A]">
                  Onboarded User Stage Distribution
                </h2>
                <p className="mb-4 text-xs text-slate-500">
                  Breakdown of all referred users by subscription lifecycle stage
                </p>

                <DonutBreakdownChart
                  centerTitle="Onboarded"
                  centerValue={cards.total_registered_users.toLocaleString()}
                  segments={[
                    {
                      label: "Active Paid Subscribers",
                      value: stages.active_subscriber,
                      display: stages.active_subscriber.toLocaleString(),
                      color: "#059669",
                    },
                    {
                      label: "Free Signups (Registered)",
                      value: stages.registered + stages.free_trial,
                      display: (stages.registered + stages.free_trial).toLocaleString(),
                      color: "#0284C7",
                    },
                    {
                      label: "Canceled / Expired",
                      value: stages.canceled,
                      display: stages.canceled.toLocaleString(),
                      color: "#94A3B8",
                    },
                    {
                      label: "Refunded / Disputed",
                      value: stages.refunded,
                      display: stages.refunded.toLocaleString(),
                      color: "#E11D48",
                    },
                  ]}
                />
              </div>

              <button
                type="button"
                onClick={() => onNavigateSection("customers")}
                className="mt-5 w-full rounded-xl border border-slate-200 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Inspect Masked Customer List &rarr;
              </button>
            </div>
          </div>
        </div>
      )}

      {subTab === "earnings" && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className={`rounded-2xl border border-slate-900 p-4 shadow-2xs ${theme.accentBgClass}`}>
              <div className="text-[11px] font-bold uppercase text-slate-600">
                Available Balance
              </div>
              <div className="mt-1 text-2xl font-black text-[#0F172A]">
                {formatUsdFromCents(cards.available_balance_cents)}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-emerald-700">
                Ready for withdrawal
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <div className="text-[11px] font-bold uppercase text-slate-400">
                Pending Verification Hold
              </div>
              <div className="mt-1 text-2xl font-black text-amber-600">
                {formatUsdFromCents(cards.pending_commission_cents)}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">
                {partner.commission_terms.hold_period_days}-day refund hold
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <div className="text-[11px] font-bold uppercase text-slate-400">
                Lifetime Net Earnings
              </div>
              <div className="mt-1 text-2xl font-black text-[#0F172A]">
                {formatUsdFromCents(cards.lifetime_earnings_cents)}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">
                Referred net sales: {formatUsdFromCents(analytics.period_referred_revenue_cents)}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <div className="text-[11px] font-bold uppercase text-slate-400">
                Total Settled Withdrawals
              </div>
              <div className="mt-1 text-2xl font-black text-[#0F172A]">
                {formatUsdFromCents(cards.total_withdrawals_cents)}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">Paid out to your account</div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-extrabold text-[#0F172A]">
                    Daily Commission Earnings Trend (USD)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Confirmed net pre-tax partner commissions earned per day
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateSection("commissions")}
                  className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Open Ledger &amp; CSV &rarr;
                </button>
              </div>

              <InteractiveAreaLineChart
                points={points}
                primaryLabel="Daily Earnings"
                strokeColor="#D97706"
                getValue={(pt) => Number((pt.commission_cents / 100).toFixed(2))}
                formatValue={(val) => `$${val}`}
              />
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5">
              <div>
                <h2 className="text-sm font-extrabold text-[#0F172A]">
                  Commission Source Breakdown
                </h2>
                <p className="mb-4 text-xs text-slate-500">
                  First-payment conversions vs. recurring subscription renewals
                </p>

                <DonutBreakdownChart
                  centerTitle="Total Earned"
                  centerValue={formatUsdFromCents(cards.lifetime_earnings_cents)}
                  segments={[
                    {
                      label: "First-Payment Commissions",
                      value: cards.first_payment_commissions_cents,
                      display: formatUsdFromCents(cards.first_payment_commissions_cents),
                      color: theme.primaryHex,
                    },
                    {
                      label: "Recurring Renewal Commissions",
                      value: cards.recurring_commissions_cents,
                      display: formatUsdFromCents(cards.recurring_commissions_cents),
                      color: "#0D9488",
                    },
                  ]}
                />
              </div>

              <button
                type="button"
                onClick={() => onNavigateSection("payouts")}
                className={`mt-5 w-full rounded-xl py-2.5 text-xs font-extrabold text-white transition ${theme.primaryBgClass} ${theme.primaryHoverClass}`}
              >
                Manage Payouts &amp; Withdraw Funds &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
