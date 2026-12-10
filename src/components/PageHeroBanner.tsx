import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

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
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.07),_transparent_55%),linear-gradient(to_bottom,#F8FAFC,#FFFFFF)] pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-slate-500" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && <span>/</span>}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-[#2563EB] hover:underline">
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
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1E3A8A] shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
              <span>{badge}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              {title}
            </h1>

            <p className="mt-4 text-base leading-7 text-slate-600">{description}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_25px_-6px_rgba(37,99,235,0.45)] transition hover:-translate-y-0.5 hover:from-[#1D4ED8] hover:to-[#1E3A8A]"
              >
                {primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition hover:bg-[#F8FAFC]"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>

            {highlights && highlights.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-semibold text-slate-700">
                {highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" />
                    {h}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[26px] border border-[#E2E8F0] bg-white p-2 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.14)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-slate-100">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="h-full w-full object-cover object-center"
                />
                {imageBadge && (
                  <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0F172A]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span>{imageBadge}</span>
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
