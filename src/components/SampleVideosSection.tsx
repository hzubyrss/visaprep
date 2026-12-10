"use client";

import { useState } from "react";
import { Play } from "lucide-react";

export function SampleVideosSection() {
  const [playing, setPlaying] = useState<{ visa: boolean; job: boolean }>({
    visa: false,
    job: false,
  });

  return (
    <section id="watch-demos" className="scroll-mt-24 bg-[#F8FAFC]/50 py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-4">
          <span className="hidden h-px max-w-[140px] flex-1 bg-gradient-to-r from-transparent to-[#CBD5E1] sm:block" />
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-[38px] sm:leading-[1.15]">
            Watch Sample Visa &amp; Job Interviews in Action
          </h2>
          <span className="hidden h-px max-w-[140px] flex-1 bg-gradient-to-l from-transparent to-[#CBD5E1] sm:block" />
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {/* Card 1: US Visa Interview Sample */}
          <div className="overflow-hidden rounded-[22px] border border-[#E2E8F0] bg-white shadow-[0_14px_36px_-10px_rgba(15,23,42,0.1)]">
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
                  aria-label="Play US B1/B2 Visa Simulation"
                  className="group relative block h-full w-full text-left"
                >
                  <img
                    src="/hero/practice-us-b1b2.jpg"
                    alt="US B1/B2 Visa Simulation"
                    loading="lazy"
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-[#0F172A]/10 to-transparent" />
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0F172A]/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
                    <img
                      src="/avatars/marcus.jpg"
                      alt="Marcus Vance"
                      className="h-4 w-4 rounded-full object-cover object-top"
                    />
                    <span>Marcus Vance &bull; US B1/B2</span>
                  </div>
                  <span className="absolute top-3.5 right-3.5 rounded-full bg-[#0F172A]/80 px-3 py-1 font-mono text-xs font-bold text-white backdrop-blur">
                    0:43
                  </span>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-xl ring-4 ring-white/50 transition group-hover:scale-110 group-hover:bg-[#1D4ED8]">
                      <Play className="ml-1 h-7 w-7 fill-current" />
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-white sm:text-base">
                      US B1/B2 Visa Simulation
                    </h3>
                    <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur">
                      Sample &bull; CC
                    </span>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Card 2: Job Hiring & STAR Interview Sample */}
          <div className="overflow-hidden rounded-[22px] border border-[#E2E8F0] bg-white shadow-[0_14px_36px_-10px_rgba(15,23,42,0.1)]">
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
                  aria-label="Play Job Hiring & STAR Interview Simulation"
                  className="group relative block h-full w-full text-left"
                >
                  <img
                    src="/hero/practice-job-interview.jpg"
                    alt="Job Hiring & STAR Interview"
                    loading="lazy"
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-[#0F172A]/10 to-transparent" />
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0F172A]/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
                    <img
                      src="/avatars/maya.jpg"
                      alt="Maya Chen"
                      className="h-4 w-4 rounded-full object-cover object-top"
                    />
                    <span>Maya Chen &bull; Technical Panel</span>
                  </div>
                  <span className="absolute top-3.5 right-3.5 rounded-full bg-[#0F172A]/80 px-3 py-1 font-mono text-xs font-bold text-white backdrop-blur">
                    0:48
                  </span>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0D9488] text-white shadow-xl ring-4 ring-white/50 transition group-hover:scale-110 group-hover:bg-[#0F766E]">
                      <Play className="ml-1 h-7 w-7 fill-current" />
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-white sm:text-base">
                      Job Hiring &amp; STAR Interview
                    </h3>
                    <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur">
                      Sample &bull; CC
                    </span>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
