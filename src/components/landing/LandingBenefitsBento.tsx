import { ArrowRight, CheckCircle2, ClipboardCheck } from "lucide-react";
import { LandingTrackedCta } from "./LandingTrackedCta";
import type { LandingBenefitsConfig } from "./types";

export function LandingBenefitsBento({
  pagePath,
  config,
}: {
  pagePath: string;
  config: LandingBenefitsConfig;
}) {
  return (
    <section className="bg-white py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
            <ClipboardCheck className="h-4 w-4" />
            <span>{config.eyebrow}</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl lg:text-[2.15rem]">
            {config.title}
          </h2>
          <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-[15.5px]">
            {config.subtitle}
          </p>
        </div>

        {/* Asymmetric Editorial Split: Tall Featured Anchor + Numbered Principles */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#0B2352] to-[#1D4ED8] p-7 text-white shadow-[0_24px_54px_-24px_rgba(15,23,42,0.45)] sm:p-8 lg:col-span-5">
            <div>
              <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-sky-200">
                {config.featured.badge}
              </span>
              <h3 className="mt-4 text-2xl font-extrabold leading-tight text-white">
                {config.featured.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-200">
                {config.featured.description}
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm text-slate-100">
                {config.featured.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#2DD4BF]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <LandingTrackedCta
                href={config.featured.cta.href}
                pagePath={pagePath}
                location={config.featured.cta.location || "benefits_featured_cta"}
                label={config.featured.cta.label}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#0F172A] transition hover:bg-sky-50"
              >
                <span>{config.featured.cta.label}</span>
                <ArrowRight className="h-4 w-4 text-[#2563EB]" />
              </LandingTrackedCta>
            </div>
          </div>

          {/* Spacious Numbered Principles List (Not a repetitive identical icon-grid) */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {config.principles.map((p) => (
              <div
                key={p.title}
                className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition hover:border-[#2563EB]/35 hover:bg-white hover:shadow-sm"
              >
                <div>
                  <span className="font-mono text-2xl font-extrabold tracking-tight text-[#2563EB]/85">
                    {p.number}
                  </span>
                  <h3 className="mt-3 text-base font-extrabold text-[#0F172A] sm:text-lg">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">{p.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
