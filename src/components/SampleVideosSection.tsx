"use client";

import Link from "next/link";
import { useState } from "react";
import { Play } from "lucide-react";

export function SampleVideosSection() {
  const [playing, setPlaying] = useState<{ visa: boolean; job: boolean }>({
    visa: false,
    job: false,
  });

  return (
    <section id="watch-demos" className="scroll-mt-24 border-t border-[#E2E8F0] bg-white py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-[40px] sm:leading-[1.15]">
            Watch Sample Visa &amp; Job Interviews in Action
          </h2>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {/* Card 1: US Visa Interview Sample */}
          <div className="overflow-hidden rounded-[22px] border border-[#E2E8F0] bg-white shadow-[0_12px_32px_rgba(15,23,42,0.06)]">
            <div className="relative aspect-video bg-[#0F172A]">
              {playing.visa ? (
                <video controls autoPlay playsInline className="h-full w-full object-cover">
                  <source src="/media/demos/visaprep-usa-b1b2-demo.mp4" type="video/mp4" />
                  <track
                    kind="captions"
                    src="/media/demos/visaprep-usa-b1b2-demo.vtt"
                    srcLang="en"
                    label="English captions"
                    default
                  />
                </video>
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying((p) => ({ ...p, visa: true }))}
                  aria-label="Play US B1/B2 Visa Simulation video"
                  className="group relative block h-full w-full"
                >
                  <img
                    src="/hero/practice-us-b1b2.jpg"
                    alt="US B1/B2 Consular Visa interview video preview"
                    loading="lazy"
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[#0F172A]/20 transition group-hover:bg-[#0F172A]/30" />
                  <span className="absolute top-4 right-4 rounded-full bg-[#0F172A]/80 px-3 py-1 font-mono text-xs font-bold text-white backdrop-blur">
                    0:43
                  </span>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-xl ring-4 ring-white/40 transition group-hover:scale-110 group-hover:bg-[#1D4ED8]">
                      <Play className="ml-1 h-7 w-7 fill-current" />
                    </span>
                  </div>
                </button>
              )}
            </div>
            <div className="flex items-center justify-between gap-3 px-6 py-4">
              <h3 className="text-base font-bold text-[#0F172A]">US B1/B2 Visa Simulation</h3>
              <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                Visa Track &bull; CC
              </span>
            </div>
          </div>

          {/* Card 2: Job Hiring & Technical Interview Sample */}
          <div className="overflow-hidden rounded-[22px] border border-[#E2E8F0] bg-white shadow-[0_12px_32px_rgba(15,23,42,0.06)]">
            <div className="relative aspect-video bg-[#0F172A]">
              {playing.job ? (
                <video controls autoPlay playsInline className="h-full w-full object-cover">
                  <source src="/media/demos/visaprep-job-interview-demo.mp4" type="video/mp4" />
                  <track
                    kind="captions"
                    src="/media/demos/visaprep-job-interview-demo.vtt"
                    srcLang="en"
                    label="English captions"
                    default
                  />
                </video>
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying((p) => ({ ...p, job: true }))}
                  aria-label="Play Job Interview Simulation video"
                  className="group relative block h-full w-full"
                >
                  <img
                    src="/hero/practice-job-interview.jpg"
                    alt="Structured STAR Job interview video preview"
                    loading="lazy"
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[#0F172A]/20 transition group-hover:bg-[#0F172A]/30" />
                  <span className="absolute top-4 right-4 rounded-full bg-[#0F172A]/80 px-3 py-1 font-mono text-xs font-bold text-white backdrop-blur">
                    0:48
                  </span>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0D9488] text-white shadow-xl ring-4 ring-white/40 transition group-hover:scale-110 group-hover:bg-[#0F766E]">
                      <Play className="ml-1 h-7 w-7 fill-current" />
                    </span>
                  </div>
                </button>
              )}
            </div>
            <div className="flex items-center justify-between gap-3 px-6 py-4">
              <h3 className="text-base font-bold text-[#0F172A]">Job Hiring &amp; STAR Interview</h3>
              <span className="rounded-full bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0D9488]">
                Career Track &bull; CC
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/demo"
            className="text-sm font-semibold text-[#2563EB] hover:underline"
          >
            Try the interactive voice sampler &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
