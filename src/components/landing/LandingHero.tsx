import Link from "next/link";
import { ArrowRight, CheckCircle2, Mic, Play, Sparkles } from "lucide-react";
import { HeroBackgroundBackdrop } from "@/components/HeroBackgroundBackdrop";
import { LandingTrackedCta } from "./LandingTrackedCta";
import type { LandingBreadcrumb, LandingHeroConfig } from "./types";

interface LandingHeroProps {
  pagePath: string;
  breadcrumbs: LandingBreadcrumb[];
  hero: LandingHeroConfig;
}

function BreadcrumbsNav({
  breadcrumbs,
  inverted = false,
}: {
  breadcrumbs: LandingBreadcrumb[];
  inverted?: boolean;
}) {
  if (!breadcrumbs || breadcrumbs.length === 0) return null;
  return (
    <nav
      className={`mb-5 flex flex-wrap items-center gap-1.5 text-xs ${
        inverted ? "text-slate-200/90" : "text-[#64748B]"
      }`}
      aria-label="Breadcrumb"
    >
      {breadcrumbs.map((crumb, idx) => (
        <span key={crumb.label} className="inline-flex items-center gap-1.5">
          {idx > 0 && (
            <span className={inverted ? "text-slate-400" : "text-slate-300"}>/</span>
          )}
          {crumb.href ? (
            <Link
              href={crumb.href}
              className={`transition hover:underline ${
                inverted ? "hover:text-white" : "hover:text-[#2563EB]"
              }`}
            >
              {crumb.label}
            </Link>
          ) : (
            <span className={`font-semibold ${inverted ? "text-white" : "text-[#0F172A]"}`}>
              {crumb.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}

function HeroActionButtons({
  pagePath,
  hero,
  inverted = false,
}: {
  pagePath: string;
  hero: LandingHeroConfig;
  inverted?: boolean;
}) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center">
      <LandingTrackedCta
        href={hero.primaryCta.href}
        pagePath={pagePath}
        location={hero.primaryCta.location || "hero_primary"}
        label={hero.primaryCta.label}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_32px_-8px_rgba(37,99,235,0.65)] transition hover:-translate-y-0.5 hover:bg-[#3B82F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:w-auto"
      >
        <span>{hero.primaryCta.label}</span>
        <ArrowRight className="h-4 w-4" />
      </LandingTrackedCta>

      {hero.secondaryCta && (
        <LandingTrackedCta
          href={hero.secondaryCta.href}
          pagePath={pagePath}
          location={hero.secondaryCta.location || "hero_secondary"}
          label={hero.secondaryCta.label}
          className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border px-5 py-3.5 text-sm font-semibold transition sm:w-auto ${
            inverted
              ? "border-white/30 bg-white/12 text-white backdrop-blur-md hover:bg-white/22"
              : "border-[#CBD5E1] bg-white/95 text-[#0F172A] shadow-2xs hover:border-[#2563EB]/40 hover:bg-white"
          }`}
        >
          <Play className={`h-3.5 w-3.5 ${inverted ? "text-sky-300" : "text-[#2563EB]"}`} />
          <span>{hero.secondaryCta.label}</span>
        </LandingTrackedCta>
      )}
    </div>
  );
}

export function LandingHero({ pagePath, breadcrumbs, hero }: LandingHeroProps) {
  /* LAYOUT B — Full-Width Cinematic Full-Bleed Nano Banana Background Banner */
  if (hero.variant === "cinematic") {
    return (
      <section className="relative overflow-hidden bg-[#071D45] text-white">
        {/* Desktop Full-Bleed Background Photograph with Directional Readability Scrim */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          <img
            src={hero.imageSrc}
            alt={hero.imageAlt}
            className="h-full w-full object-cover object-[70%_center]"
          />
          {/* Directional left-side scrim keeps white copy WCAG AAA readable while right 55% stays vivid & sharp */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(7,29,69,0.94) 0%, rgba(7,29,69,0.84) 36%, rgba(7,29,69,0.46) 56%, rgba(7,29,69,0.12) 78%, rgba(7,29,69,0.06) 100%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#071D45]/75 to-transparent" />
        </div>

        {/* Mobile/Tablet Dedicated Clean Widescreen Visual Top Banner (Zero Face Clipping) */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#071D45] lg:hidden">
          <img
            src={hero.mobileImageSrc || hero.imageSrc}
            alt={hero.imageAlt}
            className="h-full w-full object-cover object-[72%_center]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071D45] via-[#071D45]/25 to-transparent" />
          {hero.imageBadge && (
            <div className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#071D45]/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-[#38BDF8]" />
              <span>{hero.imageBadge}</span>
            </div>
          )}
        </div>

        {/* Foreground Content Grid */}
        <div className="relative mx-auto max-w-7xl px-4 pt-6 pb-14 sm:px-6 sm:pt-8 sm:pb-18 lg:px-8 lg:pt-16 lg:pb-20">
          <BreadcrumbsNav breadcrumbs={breadcrumbs} inverted />

          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-[#0B2559]/75 px-3.5 py-1.5 text-xs font-bold tracking-wide text-sky-200 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#2DD4BF]" />
                <span>{hero.badge}</span>
              </div>

              <h1 className="mt-4 text-[30px] font-extrabold leading-[1.12] tracking-tight text-white drop-shadow-xs sm:text-[42px] lg:text-[52px] lg:leading-[1.06]">
                {hero.title}
              </h1>

              <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-slate-100/95 sm:mt-5 sm:text-[17.5px] sm:leading-8">
                {hero.description}
              </p>

              <HeroActionButtons pagePath={pagePath} hero={hero} inverted />

              {hero.benefits.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-2.5 text-xs font-semibold text-white">
                  {hero.benefits.map((b) => (
                    <span
                      key={b}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#071D45]/65 px-3.5 py-1.5 backdrop-blur-md"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2DD4BF]" />
                      {b}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Optional Translucent AI Prompt Card Anchored Bottom-Right (Never Covers Subject's Face) */}
            {hero.floatingPrompt && (
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/20 bg-[#071D45]/82 p-4 text-white shadow-[0_24px_60px_-18px_rgba(2,6,23,0.75)] backdrop-blur-md sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-300">
                      <Mic className="h-3.5 w-3.5 text-[#2DD4BF]" />
                      {hero.floatingPrompt.eyebrow}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300 ring-1 ring-emerald-400/30">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {hero.floatingPrompt.statusLabel}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold leading-snug text-white">
                    &ldquo;{hero.floatingPrompt.question}&rdquo;
                  </p>
                  <div className="mt-2.5 flex items-center justify-between border-t border-white/15 pt-2.5 text-[11px] text-slate-300">
                    <span>{hero.floatingPrompt.metricLabel}</span>
                    <span className="font-bold text-sky-200">{hero.floatingPrompt.metricValue}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  /* LAYOUT C — Editorial Full-Bleed Atmospheric Hero */
  if (hero.variant === "editorial") {
    return (
      <section className="relative overflow-hidden bg-[#0B1F44] text-white">
        {/* Subtle Full-Bleed Atmospheric Backdrop */}
        <div className="pointer-events-none absolute inset-0">
          <img
            src={hero.imageSrc}
            alt=""
            aria-hidden="true"
            className="h-full w-full scale-105 object-cover object-center opacity-25 blur-xs"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#071D45]/95 via-[#0B2352]/90 to-[#1E3A8A]/80" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8 lg:pt-16 lg:pb-22">
          <BreadcrumbsNav breadcrumbs={breadcrumbs} inverted />

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold tracking-wide text-sky-200 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-[#2DD4BF]" />
                <span>{hero.badge}</span>
              </div>

              <h1 className="mt-4 text-[30px] font-extrabold leading-[1.12] tracking-tight text-white sm:text-[42px] lg:text-[48px] lg:leading-[1.07]">
                {hero.title}
              </h1>

              <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-slate-200 sm:mt-5 sm:text-[17px] sm:leading-8">
                {hero.description}
              </p>

              <HeroActionButtons pagePath={pagePath} hero={hero} inverted />

              {hero.benefits.length > 0 && (
                <ul className="mt-7 grid grid-cols-1 gap-2.5 border-t border-white/15 pt-5 sm:grid-cols-3">
                  {hero.benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-xs font-semibold leading-5 text-slate-100"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Layered Editorial Visual Composition */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-2xl">
                <div className="overflow-hidden rounded-[26px] border border-white/20 bg-white/10 p-2.5 shadow-[0_28px_70px_-20px_rgba(2,6,23,0.65)] backdrop-blur-md">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-slate-900">
                    <img
                      src={hero.imageSrc}
                      alt={hero.imageAlt}
                      className="h-full w-full object-cover object-center"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071D45]/45 via-transparent to-transparent" />

                    {hero.imageBadge && (
                      <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#071D45]/82 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                        <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
                        <span>{hero.imageBadge}</span>
                      </div>
                    )}
                  </div>

                  {hero.floatingPrompt && (
                    <div className="mt-2.5 rounded-[16px] border border-white/15 bg-[#071D45]/90 px-4 py-3.5 text-white sm:px-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-300">
                          <Mic className="h-3.5 w-3.5 text-[#2DD4BF]" />
                          {hero.floatingPrompt.eyebrow}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          {hero.floatingPrompt.statusLabel}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold leading-snug text-white">
                        &ldquo;{hero.floatingPrompt.question}&rdquo;
                      </p>
                      <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2 text-[11px] text-slate-300">
                        <span>{hero.floatingPrompt.metricLabel}</span>
                        <span className="font-bold text-white">{hero.floatingPrompt.metricValue}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* LAYOUT D — Product Demonstration Hero (Over Soft Atmospheric Photo Backdrop) */
  if (hero.variant === "product") {
    return (
      <section className="relative overflow-hidden bg-[#0A1F47] text-white">
        <div className="pointer-events-none absolute inset-0">
          <img
            src={hero.imageSrc}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-22"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#071D45]/92 via-[#0A2250]/88 to-[#071D45]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
          <BreadcrumbsNav breadcrumbs={breadcrumbs} inverted />

          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-sky-200 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[#2DD4BF]" />
              <span>{hero.badge}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
              {hero.title}
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
              {hero.description}
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <LandingTrackedCta
                href={hero.primaryCta.href}
                pagePath={pagePath}
                location="hero_primary"
                label={hero.primaryCta.label}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-8px_rgba(37,99,235,0.6)] transition hover:-translate-y-0.5 hover:bg-[#3B82F6] sm:w-auto"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </LandingTrackedCta>
              {hero.secondaryCta && (
                <LandingTrackedCta
                  href={hero.secondaryCta.href}
                  pagePath={pagePath}
                  location="hero_secondary"
                  label={hero.secondaryCta.label}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 sm:w-auto"
                >
                  <Play className="h-3.5 w-3.5 text-sky-300" />
                  <span>{hero.secondaryCta.label}</span>
                </LandingTrackedCta>
              )}
            </div>
          </div>

          <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-12">
            <div className="overflow-hidden rounded-[24px] border border-white/15 bg-white/10 p-2.5 shadow-2xl backdrop-blur lg:col-span-8">
              <img
                src={hero.productPreviewSrc || "/media/screenshots/visaprep-report.webp"}
                alt={hero.productPreviewAlt || hero.imageAlt}
                className="aspect-[16/10] w-full rounded-[16px] bg-white object-cover object-top"
              />
            </div>
            <div className="flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/15 bg-white/10 p-5 text-white backdrop-blur lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-white/15">
                <img
                  src={hero.imageSrc}
                  alt={hero.imageAlt}
                  className="aspect-[16/10] w-full object-cover object-[70%_center]"
                />
              </div>
              <ul className="mt-4 space-y-2.5 text-xs font-medium text-slate-100">
                {hero.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* LAYOUT A — Split Image Hero (Clean Daylight Variant) */
  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pt-10 pb-12 sm:pt-24 sm:pb-18 lg:pt-28 lg:pb-20">
      <HeroBackgroundBackdrop />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BreadcrumbsNav breadcrumbs={breadcrumbs} />

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#1D4ED8] shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
              <span>{hero.badge}</span>
            </div>

            <h1 className="mt-4 text-[28px] font-extrabold leading-[1.15] tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.9rem] lg:leading-[1.1]">
              {hero.title}
            </h1>

            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#475569] sm:text-[17px] sm:leading-7">
              {hero.description}
            </p>

            <HeroActionButtons pagePath={pagePath} hero={hero} />

            {hero.benefits.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-[#0F172A]">
                {hero.benefits.map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white/95 px-3 py-1.5 shadow-2xs"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" />
                    {b}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 -z-10 rounded-[32px] bg-gradient-to-tr from-[#2563EB]/16 via-[#0D9488]/10 to-transparent blur-2xl"
              />
              <div className="overflow-hidden rounded-[26px] border border-white bg-white p-2.5 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16)] ring-1 ring-slate-200/80">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-slate-100">
                  <img
                    src={hero.imageSrc}
                    alt={hero.imageAlt}
                    className="h-full w-full object-cover object-[70%_center]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/35 via-transparent to-transparent" />
                  {hero.imageBadge && (
                    <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#0F172A]/85 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                      <Sparkles className="h-3 w-3 text-[#2DD4BF]" />
                      <span>{hero.imageBadge}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
