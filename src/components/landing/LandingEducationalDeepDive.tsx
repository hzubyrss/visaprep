import { AlertTriangle, BarChart3, CheckCircle2, FileCheck2, Languages } from "lucide-react";
import type { LandingEducationalDeepDiveConfig } from "./types";

export function LandingEducationalDeepDive({
  config,
}: {
  config: LandingEducationalDeepDiveConfig;
}) {
  return (
    <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            <FileCheck2 className="h-4 w-4" />
            <span>{config.eyebrow}</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl lg:text-[2.15rem]">
            {config.title}
          </h2>
          <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-[15.5px]">
            {config.subtitle}
          </p>
        </div>

        {/* Consular Document & Pacing Alignment Matrix */}
        {config.documentMatrix.length > 0 && (
          <div className="mt-9 overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xs">
            <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
              <h3 className="text-sm font-extrabold text-[#0F172A] sm:text-base">
                {config.documentMatrixTitle}
              </h3>
            </div>

            {/* Mobile Stacked Cards (Zero horizontal swiping required on phones) */}
            <div className="divide-y divide-[#E2E8F0] md:hidden">
              {config.documentMatrix.map((row) => (
                <div key={row.visaTrack} className="space-y-2.5 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-extrabold text-[#0F172A]">{row.visaTrack}</div>
                    <span className="rounded-full bg-[#F0FDFA] px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E]">
                      {row.typicalDuration}
                    </span>
                  </div>
                  <div>
                    <span className="inline-block rounded-lg bg-[#EFF6FF] px-2.5 py-1 text-xs font-bold text-[#1D4ED8]">
                      {row.primaryForms}
                    </span>
                  </div>
                  <p className="text-xs leading-5 text-[#475569]">{row.spokenAlignmentFocus}</p>
                </div>
              ))}
            </div>

            {/* Desktop Full Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-white text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    <th className="px-6 py-3.5">Visa Category</th>
                    <th className="px-6 py-3.5">Primary Forms Checked</th>
                    <th className="px-6 py-3.5">What Your Spoken Answers Must Match</th>
                    <th className="px-6 py-3.5">Typical Window Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {config.documentMatrix.map((row) => (
                    <tr key={row.visaTrack} className="hover:bg-[#F8FAFC]/80">
                      <td className="px-6 py-4 font-bold text-[#0F172A]">{row.visaTrack}</td>
                      <td className="px-6 py-4">
                        <span className="inline-block rounded-lg bg-[#EFF6FF] px-2.5 py-1 text-xs font-bold text-[#1D4ED8]">
                          {row.primaryForms}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs leading-5 text-[#475569] sm:text-sm">
                        {row.spokenAlignmentFocus}
                      </td>
                      <td className="px-6 py-4 text-xs font-semibold text-[#0F766E] whitespace-nowrap">
                        {row.typicalDuration}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Side-by-Side Mistakes Caught Early + 4-Pillar AI Readiness Rubric */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Mistakes & Corrections */}
          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xs sm:p-8 lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>Frequent Interview Pitfalls</span>
            </div>
            <h3 className="mt-2 text-xl font-extrabold text-[#0F172A] sm:text-2xl">
              {config.mistakesTitle}
            </h3>

            <ul className="mt-6 space-y-4">
              {config.commonMistakes.map((item) => (
                <li
                  key={item.mistake}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                >
                  <div className="flex items-start gap-2.5 text-sm font-bold text-[#0F172A]">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <span>{item.mistake}</span>
                  </div>
                  <div className="mt-2 flex items-start gap-2.5 pl-0.5 text-xs leading-5 text-[#475569] sm:text-[13px]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                    <span>
                      <strong className="text-[#0F172A]">How to fix:</strong> {item.fix}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Rubric Breakdown + Multilingual Callout */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#DBEAFE] bg-white p-6 shadow-2xs sm:p-8 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <BarChart3 className="h-3.5 w-3.5" />
                <span>VisaPrepAI Assessment Rubric</span>
              </div>
              <h3 className="mt-2 text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                {config.rubricTitle}
              </h3>

              <div className="mt-6 space-y-3.5">
                {config.rubricDimensions.map((dim) => (
                  <div
                    key={dim.name}
                    className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#0F172A]">{dim.name}</span>
                      <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                        {dim.weightNote}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-5 text-[#475569]">{dim.focus}</p>
                  </div>
                ))}
              </div>
            </div>

            {config.languageCallout && (
              <div className="mt-6 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/75 p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#1E3A8A]">
                  <Languages className="h-4 w-4 text-[#2563EB]" />
                  <span>{config.languageCallout.title}</span>
                </div>
                <p className="mt-1.5 text-xs leading-5 text-[#475569]">
                  {config.languageCallout.description}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
