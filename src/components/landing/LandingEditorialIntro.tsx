import { Sparkles } from "lucide-react";
import type { LandingEditorialIntroConfig } from "./types";

export function LandingEditorialIntro({ config }: { config: LandingEditorialIntroConfig }) {
  const imageFirst = config.imagePosition !== "right";

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Photography Column */}
          <div
            className={`lg:col-span-5 ${
              imageFirst ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <figure className="relative overflow-hidden rounded-[26px] border border-[#E2E8F0] bg-[#F8FAFC] p-2 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.18)]">
              <div className="overflow-hidden rounded-[20px] bg-slate-100">
                <img
                  src={config.imageSrc}
                  alt={config.imageAlt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-center"
                />
              </div>
              {config.imageCaption && (
                <figcaption className="px-4 py-3 text-xs font-medium leading-5 text-[#475569]">
                  {config.imageCaption}
                </figcaption>
              )}
            </figure>
          </div>

          {/* Informative Editorial Copy + Quick Facts */}
          <div
            className={`lg:col-span-7 ${
              imageFirst ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#2563EB]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{config.eyebrow}</span>
            </div>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl lg:text-[2.15rem] lg:leading-[1.18]">
              {config.title}
            </h2>

            <p className="mt-4 text-base font-medium leading-7 text-[#1E293B]">
              {config.lead}
            </p>

            <div className="mt-3 space-y-3 text-sm leading-7 text-[#475569] sm:text-[15px]">
              {config.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {/* Structured Key Facts Table */}
            <dl className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {config.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3.5"
                >
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-[#0F172A]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
