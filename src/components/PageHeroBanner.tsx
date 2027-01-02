import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { HeroBackgroundBackdrop } from "@/components/HeroBackgroundBackdrop";

interface PageHeroBannerProps {
  breadcrumbs?: { label: string; href?: string }[];
  badge: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  imageSrc: string;
  imageAlt: string;
  imageBadge?: string;
  highlights?: string[];
}

export function PageHeroBanner({
  breadcrumbs,
  badge,
  title,
  description,
  primaryCta,
  secondaryCta,
  imageSrc,
  imageAlt,
  imageBadge,
  highlights,
}: PageHeroBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pt-10 pb-10 sm:pt-24 sm:pb-18 lg:pt-28 lg:pb-20">
      <HeroBackgroundBackdrop />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#64748B]"
            aria-label="Breadcrumb"
          >
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && <span className="text-slate-300">/</span>}
                {crumb.href ? (
                  <Link href={crumb.href} className="transition hover:text-[#2563EB] hover:underline">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-[#0F172A]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#1D4ED8] shadow-2xs backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#0D9488]" />
              <span>{badge}</span>
            </div>

            <h1 className="mt-3.5 text-[27px] font-extrabold leading-[1.18] tracking-tight text-[#0F172A] sm:mt-4 sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]">
              {title}
            </h1>

            <p className="mt-3.5 max-w-xl text-[15px] leading-relaxed text-[#475569] sm:mt-4 sm:text-[17px] sm:leading-7">
              {description}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <Link
                href={primaryCta.href}
                rel={
                  /^\/(login|register|dashboard|interview|affiliate\/(login|register|dashboard))(\/|\?|$)/.test(
                    primaryCta.href,
                  )
                    ? "nofollow"
                    : undefined
                }
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-6px_rgba(37,99,235,0.45)] transition hover:-translate-y-0.5 hover:bg-[#1D4ED8] sm:w-auto"
              >
                {primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  rel={
                    /^\/(login|register|dashboard|interview|affiliate\/(login|register|dashboard))(\/|\?|$)/.test(
                      secondaryCta.href,
                    )
                      ? "nofollow"
                      : undefined
                  }
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white/95 px-5 py-3.5 text-sm font-semibold text-[#0F172A] shadow-2xs transition hover:border-[#2563EB]/40 hover:bg-white sm:w-auto"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>

            {highlights && highlights.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-[#0F172A]">
                {highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white/90 px-3 py-1.5 shadow-2xs backdrop-blur"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" />
                    {h}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 -z-10 rounded-[32px] bg-gradient-to-tr from-[#2563EB]/18 via-[#0D9488]/12 to-transparent blur-2xl"
              />
              <div className="overflow-hidden rounded-[26px] border border-white bg-white/95 p-2.5 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16)] ring-1 ring-slate-200/80 backdrop-blur">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-slate-100">
                  <img
                    src={imageSrc}
                    alt={imageAlt}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/30 via-transparent to-transparent" />
                  {imageBadge && (
                    <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#0F172A]/85 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-sm backdrop-blur-md">
                      <Sparkles className="h-3 w-3 text-[#2DD4BF]" />
                      <span>{imageBadge}</span>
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
