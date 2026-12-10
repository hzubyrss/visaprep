"use client";

import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Globe,
  Mic,
  MicOff,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Square,
  Volume2,
} from "lucide-react";

interface SpeechRecLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((ev: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const SCENARIOS = {
  visa: {
    id: "visa" as const,
    tabLabel: "US B1/B2 Visa Interview",
    interviewerName: "Marcus Vance",
    interviewerRole: "Simulated Consular Interviewer",
    avatar: "/avatars/marcus.jpg",
    questionAudio: "/media/audio/visa-1.mp3",
    questionText:
      "Good morning. What is the main purpose of your trip to the United States, and who is funding your travel?",
    sampleCtaHref: "/login?next=/dashboard/start?category=visa",
    options: [
      {
        id: "vague" as const,
        label: "Sample: Brief / Incomplete Answer",
        answerText:
          "I want to visit New York for some business meetings and tourism next month. My friend may help with expenses.",
        feedbackHeadline: "Needs Clear Purpose, Employer Ties & Exact Funding",
        score: 64,
        metrics: { consistency: 68, clarity: 62, completeness: 60 },
        feedback:
          "Stating 'some meetings' and 'friend may help' raises avoidable ambiguity. Clarify your exact conference or employer sponsor, approved leave dates, and confirmed funding source.",
        suggestedUpgrade:
          "\"I am attending a 5-day supply chain conference in Chicago in October. My employer is sponsoring my flight and hotel, and I return to work on October 18.\"",
      },
      {
        id: "strong" as const,
        label: "Sample: Concise & Consistent Answer",
        audio: "/media/audio/visa-2.mp3",
        feedbackAudio: "/media/audio/visa-5.mp3",
        answerText:
          "Good morning. I am attending a five-day supply chain conference in Chicago in October. My employer is sponsoring the flight and hotel, and I have approved leave.",
        feedbackHeadline: "Strong Profile Alignment & Direct Clarity",
        score: 89,
        metrics: { consistency: 94, clarity: 88, completeness: 85 },
        feedback:
          "Strong, concise answer consistent with your applicant profile. Covers who, where, how long, and funding in two sentences — ready for follow-up questions on home ties.",
        suggestedUpgrade:
          "Keep exact return dates and company tenure concise when asked next about home commitments.",
      },
    ],
  },
  job: {
    id: "job" as const,
    tabLabel: "Software Engineering Job Interview",
    interviewerName: "Maya Chen",
    interviewerRole: "Senior Hiring Partner",
    avatar: "/avatars/maya.jpg",
    questionAudio: "/media/audio/job-1.mp3",
    questionText:
      "Thanks for joining today. Tell me about a challenging technical project you led and the measurable impact it delivered.",
    sampleCtaHref: "/login?next=/dashboard/start?category=job",
    options: [
      {
        id: "vague" as const,
        label: "Sample: General / No Metrics",
        answerText:
          "We worked on an API refactor last year and fixed performance problems on the backend server so the app got faster for users.",
        feedbackHeadline: "Good Topic — Add Measurable STAR Impact",
        score: 68,
        metrics: { consistency: 74, clarity: 70, completeness: 60 },
        feedback:
          "Employers look for specific ownership and quantified outcomes. Specify what bottleneck you diagnosed, what technical fix you led, and the percentage improvement.",
        suggestedUpgrade:
          "\"Our checkout API timed out at peak load. I added Redis caching and query tuning, cutting p95 latency by 62% at 3x traffic.\"",
      },
      {
        id: "strong" as const,
        label: "Sample: Measurable STAR Response",
        audio: "/media/audio/job-2.mp3",
        feedbackAudio: "/media/audio/job-5.mp3",
        answerText:
          "Last year our checkout API timed out during peak sales. I profiled database queries, added Redis caching and read replicas, and cut response time by sixty-two percent while handling triple the traffic.",
        feedbackHeadline: "High-Impact STAR Structure (91/100)",
        score: 91,
        metrics: { consistency: 92, clarity: 91, completeness: 90 },
        feedback:
          "Clear Situation-Action-Result flow with an explicit 62% latency metric. Suggested polish: briefly note cross-team rollout coordination with QA and product.",
        suggestedUpgrade:
          "Use Repeat Question below to practice delivering your refined answer under 45 seconds.",
      },
    ],
  },
};

export function InteractiveInterviewDemo({ showVideos = true }: { showVideos?: boolean }) {
  const [scenarioKey, setScenarioKey] = useState<"visa" | "job">("visa");
  const [selectedOptId, setSelectedOptId] = useState<"vague" | "strong" | null>(null);
  const [playingVideo, setPlayingVideo] = useState<{ visa: boolean; job: boolean }>({
    visa: false,
    job: false,
  });
  const [playingSrc, setPlayingSrc] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [spokenAnswer, setSpokenAnswer] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const recRef = useRef<SpeechRecLike | null>(null);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      try {
        recRef.current?.stop();
      } catch {
        // Ignore cleanup stop
      }
    };
  }, []);

  const scenario = SCENARIOS[scenarioKey];
  const chosen = scenario.options.find((o) => o.id === selectedOptId) || null;

  function stopAudio() {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPlayingSrc(null);
  }

  function playClip(src: string) {
    stopAudio();
    const audio = new Audio(src);
    audioRef.current = audio;
    setPlayingSrc(src);
    audio.onended = () => setPlayingSrc(null);
    audio.onerror = () => setPlayingSrc(null);
    audio.play().catch(() => setPlayingSrc(null));
  }

  function switchScenario(next: "visa" | "job") {
    stopAudio();
    setScenarioKey(next);
    setSelectedOptId(null);
    setSpokenAnswer(null);
    setMicError(null);
  }

  async function handleSpeakAnswer() {
    stopAudio();
    setMicError(null);

    if (typeof window === "undefined") return;
    if (!window.isSecureContext) {
      setMicError("Microphone preview requires HTTPS or localhost.");
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicError("Your browser does not support microphone capture. Try Chrome or Edge, or select a sample answer below.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
    } catch (err) {
      const name = err instanceof DOMException ? err.name : (err as { name?: string })?.name;
      if (name === "NotAllowedError" || name === "PermissionDeniedError") {
        setMicError("Microphone access was denied. Enable mic permission in your browser site settings or test a sample answer.");
      } else if (name === "NotFoundError" || name === "DevicesNotFoundError") {
        setMicError("No microphone found. Connect a mic or try one of the guided answers.");
      } else {
        setMicError("Unable to access microphone. Use the guided sample answers to preview scoring.");
      }
      return;
    }

    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecLike;
      webkitSpeechRecognition?: new () => SpeechRecLike;
    };
    const RecCtor = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!RecCtor) {
      setMicError(
        "Microphone permission verified! Live browser speech-to-text preview works in Chrome or Edge — select a sample answer below to inspect AI rubric scoring."
      );
      return;
    }

    const rec = new RecCtor();
    recRef.current = rec;
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setListening(true);

    rec.onresult = (ev) => {
      const text = ev.results?.[0]?.[0]?.transcript?.trim() || "";
      setListening(false);
      if (!text) return;
      setSpokenAnswer(text);
      const wordCount = text.split(/\s+/).length;
      setSelectedOptId(wordCount >= 14 ? "strong" : "vague");
    };

    rec.onerror = (ev) => {
      setListening(false);
      setMicError(`Speech preview stopped (${ev.error}). You can click a sample response below.`);
    };

    rec.onend = () => setListening(false);

    try {
      rec.start();
    } catch {
      setListening(false);
      setMicError("Could not start speech preview. Select a sample response below.");
    }
  }

  return (
    <div className="space-y-16">
      {/* Choose -> Practice -> Improve 3-Step Strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            step: "01",
            title: "Choose",
            desc: "Select Visa (US B1/B2, F-1, UK, Canada), Job Interview, or Academic Panel with tap setup.",
            tone: "border-[#1E3A8A]/20 bg-blue-50/40 text-[#1E3A8A]",
          },
          {
            step: "02",
            title: "Practice",
            desc: "Converse naturally by voice with Marcus, Maya, Daniel, or Elena at realistic pacing.",
            tone: "border-[#0F766E]/20 bg-teal-50/40 text-[#0F766E]",
          },
          {
            step: "03",
            title: "Improve",
            desc: "Review rubric scores, suggested improvements, and repeat weak questions as often as needed.",
            tone: "border-slate-200 bg-[#F8FAFC] text-[#0F172A]",
          },
        ].map((s) => (
          <div key={s.step} className={`rounded-2xl border p-5 ${s.tone}`}>
            <div className="text-xs font-extrabold uppercase tracking-wider">Step {s.step}</div>
            <div className="mt-1 text-lg font-bold text-[#0F172A]">{s.title}</div>
            <p className="mt-1 text-xs leading-5 text-slate-600">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Recorded Simulation Walkthrough Videos */}
      {showVideos && (
        <section id="watch-demos" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E3A8A]/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#1E3A8A]">
                Recorded Real-Voice Demonstrations
              </span>
              <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Watch Sample Visa &amp; Job Interviews in Action
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Subtitled practice recordings with fictional sample candidates showing realistic
                questions, spoken answers, and constructive VisaPrep AI feedback.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-xs">
              <div className="relative aspect-video bg-slate-950">
                {playingVideo.visa ? (
                  <video
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-cover"
                  >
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
                    onClick={() => setPlayingVideo((prev) => ({ ...prev, visa: true }))}
                    aria-label="Play US B1/B2 Consular Visa demo video"
                    className="group relative block h-full w-full text-left"
                  >
                    <img
                      src="/hero/practice-us-b1b2.jpg"
                      alt="US B1/B2 Consular Interview video preview"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/20 to-transparent" />
                    <div className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0F172A]/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
                      <img
                        src="/avatars/marcus.jpg"
                        alt="Marcus Vance"
                        className="h-4 w-4 rounded-full object-cover object-top"
                      />
                      <span>Marcus Vance &bull; US B1/B2 Track</span>
                    </div>
                    <div className="absolute top-3 right-3 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-mono font-semibold text-white">
                      0:43
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-xl ring-4 ring-white/30 transition group-hover:scale-110 group-hover:bg-[#1D4ED8]">
                        <Play className="ml-1 h-7 w-7 fill-current" />
                      </span>
                    </div>
                    <div className="absolute right-4 bottom-3 left-4 text-xs font-semibold text-white/95">
                      Watch Sample: US B1/B2 Purpose, Funding &amp; Home Ties
                    </div>
                  </button>
                )}
              </div>
              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#1E3A8A]">
                    US B1/B2 Visa Simulation
                  </span>
                  <span className="text-[11px] font-medium text-slate-500">
                    Fictional Sample Applicant &bull; CC Captions
                  </span>
                </div>
                <h3 className="mt-2.5 text-lg font-bold text-[#0F172A]">
                  US B1/B2 Consular Questions, Home Ties &amp; Readiness Score
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">
                  Demonstrates Marcus Vance asking trip purpose and home-ties follow-ups, applicant
                  voice answers, and a 89/100 rubric score with clear educational disclaimer.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-xs">
              <div className="relative aspect-video bg-slate-950">
                {playingVideo.job ? (
                  <video
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-cover"
                  >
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
                    onClick={() => setPlayingVideo((prev) => ({ ...prev, job: true }))}
                    aria-label="Play STAR Interview walkthrough video"
                    className="group relative block h-full w-full text-left"
                  >
                    <img
                      src="/hero/practice-job-interview.jpg"
                      alt="Structured STAR & Academic readiness interview video preview"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/20 to-transparent" />
                    <div className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0F172A]/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
                      <img
                        src="/avatars/maya.jpg"
                        alt="Maya Chen"
                        className="h-4 w-4 rounded-full object-cover object-top"
                      />
                      <span>Maya Chen &bull; Technical Panel</span>
                    </div>
                    <div className="absolute top-3 right-3 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-mono font-semibold text-white">
                      0:48
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0D9488] text-white shadow-xl ring-4 ring-white/30 transition group-hover:scale-110 group-hover:bg-[#0F766E]">
                        <Play className="ml-1 h-7 w-7 fill-current" />
                      </span>
                    </div>
                    <div className="absolute right-4 bottom-3 left-4 text-xs font-semibold text-white/95">
                      Watch Sample: Structured Interview &amp; 91/100 Scoring Rubric
                    </div>
                  </button>
                )}
              </div>
              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E]">
                    Structured Interview Coaching
                  </span>
                  <span className="text-[11px] font-medium text-slate-500">
                    Fictional Sample Candidate &bull; CC Captions
                  </span>
                </div>
                <h3 className="mt-2.5 text-lg font-bold text-[#0F172A]">
                  Software Engineering STAR Interview &amp; Career Goals Coaching
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">
                  Shows Maya Chen probing project impact, qualifications, and career growth, with
                  structured 91/100 feedback and suggested improvements.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Interactive Pre-Registration Sample Interview */}
      <section
        id="interactive-demo"
        className="scroll-mt-24 rounded-3xl border border-[#1E3A8A]/20 bg-[#F8FAFC] p-6 sm:p-10"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
              <Sparkles className="h-3.5 w-3.5" /> Interactive Preview • Try Before Registering
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#0F172A]">
              Preview a Sample Voice Interview &amp; AI Rubric Feedback
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Switch between Visa and Job tracks, hear real interviewer audio, speak or test a sample
              answer, and repeat to improve.
            </p>
          </div>

          <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1">
            <button
              type="button"
              onClick={() => switchScenario("visa")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                scenarioKey === "visa"
                  ? "bg-[#1E3A8A] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Globe className="h-3.5 w-3.5" /> US B1/B2 Visa
            </button>
            <button
              type="button"
              onClick={() => switchScenario("job")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                scenarioKey === "job"
                  ? "bg-[#0F766E] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" /> Job Interview
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-3.5">
                <img
                  src={scenario.avatar}
                  alt={scenario.interviewerName}
                  className="h-14 w-14 rounded-2xl object-cover object-top ring-2 ring-[#1E3A8A]/20"
                />
                <div>
                  <div className="text-sm font-bold text-[#0F172A]">{scenario.interviewerName}</div>
                  <div className="text-xs text-[#0F766E] font-medium">{scenario.interviewerRole}</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  playingSrc === scenario.questionAudio
                    ? stopAudio()
                    : playClip(scenario.questionAudio)
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-50 px-3.5 py-2 text-xs font-bold text-[#1E3A8A] hover:bg-blue-100"
              >
                {playingSrc === scenario.questionAudio ? (
                  <>
                    <Square className="h-3.5 w-3.5" /> Stop Question
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5" /> Hear Question Aloud
                  </>
                )}
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="text-[11px] font-bold uppercase tracking-wide text-[#1E3A8A]">
                AI Interviewer Question
              </div>
              <p className="mt-2 text-base font-medium leading-relaxed text-[#0F172A]">
                &ldquo;{scenario.questionText}&rdquo;
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleSpeakAnswer}
                  disabled={listening}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition ${
                    listening ? "bg-emerald-600" : "bg-[#0F172A] hover:bg-slate-800"
                  }`}
                >
                  {listening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                  {listening ? "Listening to Your Answer..." : "Answer with Microphone"}
                </button>

                {scenario.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      stopAudio();
                      setSpokenAnswer(null);
                      setMicError(null);
                      setSelectedOptId(opt.id);
                      if ("feedbackAudio" in opt && opt.feedbackAudio) {
                        playClip(opt.feedbackAudio);
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition ${
                      selectedOptId === opt.id
                        ? "border-[#1E3A8A] bg-blue-50 text-[#1E3A8A]"
                        : "border-slate-200 bg-[#F8FAFC] text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    <Play className="h-3 w-3" /> {opt.label}
                  </button>
                ))}
              </div>

              {micError && (
                <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                  {micError}
                </div>
              )}

              {(spokenAnswer || chosen) && (
                <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700">
                    <span>{spokenAnswer ? "Your Spoken Answer:" : "Sample Candidate Answer:"}</span>
                    {!spokenAnswer && chosen && "audio" in chosen && chosen.audio && (
                      <button
                        type="button"
                        onClick={() => playClip(chosen.audio!)}
                        className="inline-flex items-center gap-1 text-[#1E3A8A] hover:underline"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> Hear Candidate Audio
                      </button>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm italic text-slate-700">
                    &ldquo;{spokenAnswer || chosen?.answerText}&rdquo;
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
            {chosen ? (
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#0F766E]">
                    AI Rubric Evaluation
                  </span>
                  <span className="rounded-full bg-[#1E3A8A] px-3 py-1 text-xs font-bold text-white">
                    {chosen.score}/100
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-[#0F172A]">{chosen.feedbackHeadline}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{chosen.feedback}</p>

                <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50/70 p-3.5 text-xs leading-5 text-teal-950">
                  <strong>Suggested Improvement:</strong> {chosen.suggestedUpgrade}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-[#0F172A] p-3 text-center text-white">
                  <div>
                    <div className="text-base font-bold text-emerald-400">
                      {chosen.metrics.consistency}%
                    </div>
                    <div className="text-[10px] text-slate-300">Consistency</div>
                  </div>
                  <div className="border-x border-slate-700">
                    <div className="text-base font-bold text-blue-300">{chosen.metrics.clarity}%</div>
                    <div className="text-[10px] text-slate-300">Clarity</div>
                  </div>
                  <div>
                    <div className="text-base font-bold text-white">
                      {chosen.metrics.completeness}%
                    </div>
                    <div className="text-[10px] text-slate-300">Completeness</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
                <CheckCircle2 className="h-8 w-8 text-[#1E3A8A]" />
                <h3 className="mt-3 text-base font-bold text-[#0F172A]">
                  Preview Instant Scoring &amp; Suggested Answers
                </h3>
                <p className="mt-1.5 max-w-xs text-xs leading-5 text-slate-600">
                  Speak into your microphone or choose between a weak vs. structured answer to see how
                  VisaPrep evaluates and coaches improvement.
                </p>
              </div>
            )}

            <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    stopAudio();
                    setSelectedOptId(null);
                    setSpokenAnswer(null);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Repeat Question
                </button>
                <Link
                  href={scenario.sampleCtaHref}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E3A8A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#172E6E]"
                >
                  Start Full Practice Free <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <p className="flex items-start gap-1.5 text-[11px] leading-4 text-slate-500">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                <span>
                  VisaPrep is an independent AI practice simulator and does not guarantee visa
                  approval or employment outcomes.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
