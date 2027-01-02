import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import type { LandingSubTracksConfig } from "./types";

export function LandingSubTrackShowcase({ config }: { config: LandingSubTracksConfig }) {
  return (
    <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              {config.eyebrow}
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              {config.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#475569] sm:text-[15px]">
              {config.subtitle}
            </p>
          </div>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {config.items.map((item, index) => (
            <Link
              key={item.code}
              href={item.href}
              rel={/^\/(login|register|dashboard)/.test(item.href) ? "nofollow" : undefined}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/45 hover:shadow-[0_18px_40px_-20px_rgba(37,99,235,0.28)] sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-extrabold tracking-wide ${
                    index % 2 === 0
                      ? "bg-[#EFF6FF] text-[#1D4ED8]"
                      : "bg-[#F0FDFA] text-[#0F766E]"
                  }`}
                >
                  {item.code}
                </span>
                {item.formsNote && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#64748B]">
                    <FileText className="h-3.5 w-3.5 text-[#94A3B8]" />
                    {item.formsNote}
                  </span>
                )}
              </div>

              <div className="mt-4">
                <h3 className="text-lg font-extrabold text-[#0F172A] transition group-hover:text-[#2563EB] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#475569]">{item.desc}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB]">
                  <span>{item.ctaLabel || `Explore ${item.code} Practice`}</span>
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
                <span className="text-xs font-medium text-[#94A3B8]">
                  Voice Simulator &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
