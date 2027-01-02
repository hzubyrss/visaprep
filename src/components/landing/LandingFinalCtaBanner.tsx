import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Compass, ShieldAlert, Sparkles } from "lucide-react";
import { LandingTrackedCta } from "./LandingTrackedCta";
import type { LandingFinalCtaConfig } from "./types";

export function LandingFinalCtaBanner({
  pagePath,
  config,
}: {
  pagePath: string;
  config: LandingFinalCtaConfig;
}) {
  return (
    <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Full-Width Atmospheric Conversion Banner */}
        <div className="relative overflow-hidden rounded-[32px] bg-[#071D45] px-6 py-12 text-white shadow-[0_28px_70px_-24px_rgba(7,29,69,0.55)] sm:px-12 sm:py-16">
          {config.backgroundImageSrc && (
            <div className="pointer-events-none absolute inset-0">
              <img
                src={config.backgroundImageSrc}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="h-full w-full object-cover object-center opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#071D45] via-[#0B2559]/92 to-[#1D4ED8]/75" />
            </div>
          )}

          <div className="relative mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-sky-200 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-[#2DD4BF]" />
              <span>{config.eyebrow}</span>
            </span>

            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              {config.title}
            </h2>

            <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
              {config.description}
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <LandingTrackedCta
                href={config.primaryCta.href}
                pagePath={pagePath}
                location={config.primaryCta.location || "final_cta_primary"}
                label={config.primaryCta.label}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-extrabold text-[#0F172A] shadow-lg transition hover:-translate-y-0.5 hover:bg-sky-50 sm:w-auto"
              >
                <span>{config.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4 text-[#2563EB]" />
              </LandingTrackedCta>

              {config.secondaryCta && (
                <LandingTrackedCta
                  href={config.secondaryCta.href}
                  pagePath={pagePath}
                  location={config.secondaryCta.location || "final_cta_secondary"}
                  label={config.secondaryCta.label}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 sm:w-auto"
                >
                  <span>{config.secondaryCta.label}</span>
                </LandingTrackedCta>
              )}
            </div>

            {config.reassurancePoints.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-200">
                {config.reassurancePoints.map((pt) => (
                  <span key={pt} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#2DD4BF]" />
                    {pt}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Visa Tracks & Recommended Reading */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 lg:col-span-7">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#0F172A]">
              <Compass className="h-4 w-4 text-[#2563EB]" />
              <span>Explore Related Visa Preparation Tracks</span>
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {config.relatedTracks.map((rel) => (
                <Link
                  key={rel.href}
                  href={rel.href}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white hover:shadow-xs"
                >
                  <div>
                    <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                      {rel.label}
                    </div>
                    <p className="mt-1 text-xs leading-5 text-[#64748B]">{rel.desc}</p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#2563EB]">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {config.relatedArticles && config.relatedArticles.length > 0 && (
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 lg:col-span-5">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#0F172A]">
                <BookOpen className="h-4 w-4 text-[#0D9488]" />
                <span>Recommended In-Depth Guides</span>
              </h3>
              <ul className="mt-4 divide-y divide-slate-100">
                {config.relatedArticles.map((art) => (
                  <li key={art.href} className="py-2.5 first:pt-0 last:pb-0">
                    <Link
                      href={art.href}
                      className="group flex items-center justify-between gap-3 text-sm font-semibold text-[#1E293B] transition hover:text-[#2563EB]"
                    >
                      <span>{art.title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#94A3B8] transition group-hover:translate-x-0.5 group-hover:text-[#2563EB]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Clear Independent Non-Government Educational Disclaimer */}
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 p-5 text-xs leading-6 text-amber-950">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div>
            <strong>Independent Educational Disclaimer:</strong> {config.disclaimerText}
          </div>
        </div>
      </div>
    </section>
  );
}
