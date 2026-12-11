"use client";

import { useEffect, useState } from "react";
import { Maximize2, Play, X } from "lucide-react";

type DemoKey = "visa" | "job";

interface DemoVideoItem {
  key: DemoKey;
  title: string;
  speaker: string;
  speakerAvatar: string;
  poster: string;
  duration: string;
  videoSrc: string;
  captionsSrc: string;
  badgeColor: string;
}

const DEMO_VIDEOS: DemoVideoItem[] = [
  {
    key: "visa",
    title: "US B1/B2 Visa Simulation",
    speaker: "Marcus Vance • US B1/B2",
    speakerAvatar: "/avatars/marcus.jpg",
    poster: "/hero/practice-us-b1b2.jpg",
    duration: "0:43",
    videoSrc: "/media/demos/visaprep-usa-b1b2-demo.mp4",
    captionsSrc: "/media/demos/visaprep-usa-b1b2-demo.vtt",
    badgeColor: "bg-[#2563EB] group-hover:bg-[#1D4ED8]",
  },
  {
    key: "job",
    title: "Job Hiring & STAR Interview",
    speaker: "Maya Chen • Technical Panel",
    speakerAvatar: "/avatars/maya.jpg",
    poster: "/hero/practice-job-interview.jpg",
    duration: "0:48",
    videoSrc: "/media/demos/visaprep-job-interview-demo.mp4",
    captionsSrc: "/media/demos/visaprep-job-interview-demo.vtt",
    badgeColor: "bg-[#0D9488] group-hover:bg-[#0F766E]",
  },
];

export function SampleVideosSection() {
  const [activeKey, setActiveKey] = useState<DemoKey | null>(null);
  const activeVideo = DEMO_VIDEOS.find((v) => v.key === activeKey) ?? null;

  useEffect(() => {
    if (!activeKey) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveKey(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeKey]);

  return (
    <section
      id="watch-demos"
      className="scroll-mt-24 bg-gradient-to-b from-white via-[#F4F8FF]/70 to-white py-6 lg:py-8"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2563EB] shadow-2xs">
            <Play className="h-3 w-3 fill-[#2563EB]" />
            Recorded Sample Demonstrations
          </span>
          <div className="mt-3 flex w-full items-center justify-center gap-4">
            <span className="hidden h-px max-w-[130px] flex-1 bg-gradient-to-r from-transparent to-[#CBD5E1] sm:block" />
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-[34px] sm:leading-[1.15]">
              Watch Sample Visa &amp; Job Interviews in Action
            </h2>
            <span className="hidden h-px max-w-[130px] flex-1 bg-gradient-to-l from-transparent to-[#CBD5E1] sm:block" />
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {DEMO_VIDEOS.map((item) => (
            <div
              key={item.key}
              className="overflow-hidden rounded-[22px] border border-[#DBEAFE] bg-white shadow-[0_14px_34px_-12px_rgba(37,99,235,0.14)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-14px_rgba(37,99,235,0.22)]"
            >
              <button
                type="button"
                onClick={() => setActiveKey(item.key)}
                aria-label={`Play ${item.title} in large theater viewer`}
                className="group relative block aspect-video w-full bg-[#0F172A] text-left"
              >
                <img
                  src={item.poster}
                  alt={item.title}
                  loading="lazy"
                  width={1280}
                  height={720}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/15 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-2.5 left-2.5 inline-flex max-w-[70%] items-center gap-1.5 rounded-full border border-white/25 bg-[#0F172A]/75 px-2.5 py-1 text-[10.5px] font-semibold text-white backdrop-blur sm:top-3.5 sm:left-3.5 sm:gap-2 sm:px-3 sm:text-[11px]">
                  <img
                    src={item.speakerAvatar}
                    alt={item.speaker}
                    className="h-4 w-4 shrink-0 rounded-full object-cover object-top"
                  />
                  <span className="truncate">{item.speaker}</span>
                </div>
                <span className="absolute top-2.5 right-2.5 rounded-full bg-[#0F172A]/80 px-2.5 py-1 font-mono text-[11px] font-bold text-white backdrop-blur sm:top-3.5 sm:right-3.5 sm:px-3 sm:text-xs">
                  {item.duration}
                </span>

                {/* Large Prominent Center Play Trigger */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className={`flex h-13 w-13 items-center justify-center rounded-full text-white shadow-xl ring-4 ring-white/60 transition group-hover:scale-110 sm:h-16 sm:w-16 ${item.badgeColor}`}
                  >
                    <Play className="ml-0.5 h-6 w-6 fill-current sm:ml-1 sm:h-7 sm:w-7" />
                  </span>
                </div>

                {/* Bottom Overlay Title + Expand Hint */}
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 sm:bottom-3.5 sm:left-4 sm:right-4">
                  <h3 className="min-w-0 truncate text-xs font-bold text-white sm:text-base">{item.title}</h3>
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-white/20 px-2.5 py-0.5 text-[10.5px] font-semibold text-white backdrop-blur transition group-hover:bg-white/30 sm:gap-1.5 sm:py-1 sm:text-[11px]">
                    <Maximize2 className="h-3 w-3 shrink-0" />
                    <span>Sample &bull; CC</span>
                  </span>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Large Lightbox Video Player Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeVideo.title} video preview`}
          onClick={() => setActiveKey(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#0F172A] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={activeVideo.speakerAvatar}
                  alt={activeVideo.speaker}
                  className="h-8 w-8 shrink-0 rounded-full object-cover object-top ring-1 ring-white/30"
                />
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-white sm:text-base">
                    {activeVideo.title}
                  </h3>
                  <div className="truncate text-xs text-slate-300">
                    {activeVideo.speaker} &bull; {activeVideo.duration} &bull; English Captions (CC)
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveKey(null)}
                aria-label="Close video player"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Large 16:9 Video Viewport */}
            <div className="aspect-video w-full bg-black">
              <video
                key={activeVideo.videoSrc}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-contain"
              >
                <source src={activeVideo.videoSrc} type="video/mp4" />
                <track
                  kind="captions"
                  src={activeVideo.captionsSrc}
                  srcLang="en"
                  label="English captions"
                  default
                />
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
