"use client";

import React, { useEffect, useState } from "react";
import { Mic, Volume2 } from "lucide-react";

interface InterviewerAvatarProps {
  voiceName?: string;
  categorySlug?: string;
  aiSpeaking: boolean;
  aiLevel: number;
  userSpeaking: boolean;
  micLevel: number;
  muted: boolean;
  cameraOn: boolean;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  interimSpeech?: string;
  latestAiLine?: string;
  compact?: boolean;
}

const MALE_VOICES = new Set(["Charon", "Puck", "Fenrir", "Orus"]);

export function getInterviewerPersona(voiceName?: string, categorySlug?: string) {
  const isMale = voiceName ? MALE_VOICES.has(voiceName) : false;
  const name = isMale
    ? voiceName === "Puck"
      ? "Daniel Brooks"
      : "Marcus Vance"
    : voiceName === "Aoede"
    ? "Elena Rostova"
    : "Maya Chen";

  const roleTitle =
    categorySlug === "visa"
      ? "Simulated Consular Interviewer"
      : categorySlug === "english"
      ? "AI English Speaking Tutor"
      : categorySlug === "custom"
      ? "Panel Interviewer"
      : "Hiring Manager";

  const imageSrc =
    voiceName === "Puck"
      ? "/avatars/daniel.jpg"
      : voiceName === "Aoede"
      ? "/avatars/elena.jpg"
      : voiceName === "Kore"
      ? "/avatars/maya.jpg"
      : "/avatars/marcus.jpg";

  return {
    name,
    roleTitle,
    isMale,
    imageSrc,
  };
}

/**
 * Real-time blinking & 60fps audio-lip-synced studio interviewer illustration
 * for female voices (Kore, Aoede, Leda, Zephyr), framed in a bright modern office.
 */
function AnimatedFemaleStudioAvatar({
  aiSpeaking,
  aiLevel,
  userSpeaking,
  blinking,
}: {
  aiSpeaking: boolean;
  aiLevel: number;
  userSpeaking: boolean;
  blinking: boolean;
}) {
  // Smooth mouth aperture driven directly by Gemini 3.8 Live 24kHz audio RMS
  const mouthOpen = aiSpeaking ? Math.max(2, Math.min(18, aiLevel * 22)) : 0;
  const browLift = aiSpeaking ? Math.min(3.5, aiLevel * 5) : userSpeaking ? 1.5 : 0;
  const headTilt = aiSpeaking ? (aiLevel - 0.35) * 2.2 : userSpeaking ? 1.2 : 0;

  return (
    <svg
      viewBox="0 0 800 500"
      className="h-full w-full select-none"
      role="img"
      aria-label="Animated AI Interviewer"
    >
      <defs>
        <linearGradient id="officeBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="50%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#dbeafe" />
        </linearGradient>
        <linearGradient id="windowGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="skinTone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5cfb5" />
          <stop offset="100%" stopColor="#e4b08e" />
        </linearGradient>
        <linearGradient id="blazer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Bright Softly-Blurred Modern Office Backdrop */}
      <rect width="800" height="500" fill="url(#officeBg)" />
      <rect x="40" y="30" width="210" height="310" rx="12" fill="url(#windowGlow)" opacity="0.85" />
      <rect x="570" y="55" width="180" height="260" rx="12" fill="#cbd5e1" opacity="0.35" />
      <rect x="610" y="85" width="100" height="12" rx="6" fill="#94a3b8" opacity="0.35" />
      <rect x="610" y="115" width="120" height="12" rx="6" fill="#94a3b8" opacity="0.25" />
      <circle cx="145" cy="360" r="65" fill="#cbd5e1" opacity="0.28" />

      {/* Upper Body + Animated Head Group */}
      <g
        style={{
          transformOrigin: "400px 360px",
          transform: `rotate(${headTilt.toFixed(2)}deg)`,
          transition: "transform 110ms ease-out",
        }}
      >
        {/* Hair Back */}
        <path
          d="M312 190 C300 280, 305 340, 326 370 L474 370 C495 340, 500 280, 488 190 C480 112, 320 112, 312 190 Z"
          fill="#2b1e1a"
        />

        {/* Shoulders & Navy Blazer */}
        <path
          d="M210 500 C225 405, 285 365, 355 352 L445 352 C515 365, 575 405, 590 500 Z"
          fill="url(#blazer)"
        />
        {/* Crisp White Blouse V-Neck */}
        <path d="M352 352 L400 455 L448 352 Z" fill="#ffffff" />
        {/* Blazer Lapels */}
        <path d="M352 352 L332 390 L372 440 L400 455 Z" fill="#334155" />
        <path d="M448 352 L468 390 L428 440 L400 455 Z" fill="#334155" />

        {/* Neck */}
        <path d="M372 308 L372 365 C372 380, 428 380, 428 365 L428 308 Z" fill="#dfaa88" />
        <ellipse cx="400" cy="322" rx="28" ry="12" fill="#cfa081" opacity="0.55" />

        {/* Ears */}
        <ellipse cx="322" cy="242" rx="11" ry="19" fill="#e8b695" />
        <ellipse cx="478" cy="242" rx="11" ry="19" fill="#e8b695" />
        <circle cx="322" cy="259" r="3.5" fill="#f8fafc" />
        <circle cx="478" cy="259" r="3.5" fill="#f8fafc" />

        {/* Face Oval */}
        <path
          d="M326 205 C326 140, 474 140, 474 205 C474 278, 446 326, 400 328 C354 326, 326 278, 326 205 Z"
          fill="url(#skinTone)"
        />

        {/* Hair Front Sweep */}
        <path
          d="M322 212 C324 146, 370 120, 412 122 C455 124, 480 156, 478 212 C464 176, 440 160, 408 158 C372 156, 344 172, 322 212 Z"
          fill="#2b1e1a"
        />

        {/* Eyebrows (lift dynamically with voice emphasis) */}
        <path
          d={`M348 ${212 - browLift} Q366 ${205 - browLift} 384 ${211 - browLift}`}
          stroke="#2b1e1a"
          strokeWidth="4.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M416 ${211 - browLift} Q434 ${205 - browLift} 452 ${212 - browLift}`}
          stroke="#2b1e1a"
          strokeWidth="4.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Eyes (natural blink cycle) */}
        {blinking ? (
          <>
            <path d="M352 232 Q367 238 382 232" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" fill="none" />
            <path d="M418 232 Q433 238 448 232" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            <ellipse cx="367" cy="232" rx="14" ry="9.5" fill="#ffffff" />
            <circle cx="367" cy="232" r="6.2" fill="#33241d" />
            <circle cx="367" cy="232" r="3" fill="#0f172a" />
            <circle cx="369.5" cy="229.5" r="2" fill="#ffffff" />

            <ellipse cx="433" cy="232" rx="14" ry="9.5" fill="#ffffff" />
            <circle cx="433" cy="232" r="6.2" fill="#33241d" />
            <circle cx="433" cy="232" r="3" fill="#0f172a" />
            <circle cx="435.5" cy="229.5" r="2" fill="#ffffff" />
          </>
        )}

        {/* Nose */}
        <path
          d="M400 236 L396 263 Q400 267 405 263"
          stroke="#c99372"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Subtle Cheek Warmth */}
        <ellipse cx="350" cy="264" rx="16" ry="8" fill="#f48c7f" opacity="0.22" />
        <ellipse cx="450" cy="264" rx="16" ry="8" fill="#f48c7f" opacity="0.22" />

        {/* Real-Time 60fps Audio-Driven Lip-Sync Mouth */}
        {mouthOpen > 1.8 ? (
          <g>
            <ellipse
              cx="400"
              cy={287 + mouthOpen * 0.25}
              rx={16 + mouthOpen * 0.35}
              ry={3 + mouthOpen * 0.6}
              fill="#7f1d2d"
            />
            {/* Upper teeth highlight when speaking */}
            <rect
              x={389}
              y={284}
              width={22}
              height={Math.min(5, mouthOpen * 0.4)}
              rx={2}
              fill="#ffffff"
              opacity="0.92"
            />
            <ellipse
              cx="400"
              cy={287 + mouthOpen * 0.25}
              rx={17 + mouthOpen * 0.35}
              ry={4 + mouthOpen * 0.6}
              fill="none"
              stroke="#b95a5a"
              strokeWidth="2.4"
            />
          </g>
        ) : (
          <path
            d="M380 286 Q400 296 420 286"
            stroke="#b95a5a"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        )}
      </g>
    </svg>
  );
}

export function InterviewerAvatar({
  voiceName,
  categorySlug,
  aiSpeaking,
  aiLevel,
  userSpeaking,
  micLevel,
  muted,
  cameraOn,
  videoRef,
  interimSpeech,
  latestAiLine,
  compact = false,
}: InterviewerAvatarProps) {
  const persona = getInterviewerPersona(voiceName, categorySlug);
  const [preferPhotoMode, setPreferPhotoMode] = useState(Boolean(persona.imageSrc));
  const [blinking, setBlinking] = useState(false);

  // Sync default visual mode when persona changes
  useEffect(() => {
    setPreferPhotoMode(Boolean(persona.imageSrc));
  }, [persona.imageSrc]);

  // Natural human blinking loop every 3.2 - 5.4 seconds
  useEffect(() => {
    let active = true;
    let t1: ReturnType<typeof setTimeout>;
    let t2: ReturnType<typeof setTimeout>;

    const scheduleBlink = () => {
      const wait = 3200 + Math.random() * 2200;
      t1 = setTimeout(() => {
        if (!active) return;
        setBlinking(true);
        t2 = setTimeout(() => {
          if (!active) return;
          setBlinking(false);
          scheduleBlink();
        }, 140);
      }, wait);
    };

    scheduleBlink();
    return () => {
      active = false;
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const speakingScale = aiSpeaking ? 1.015 + aiLevel * 0.025 : userSpeaking ? 1.008 : 1.0;
  const speakingTilt = aiSpeaking ? (aiLevel - 0.35) * 1.4 : userSpeaking ? 0.6 : 0;
  const speakingBrightness = aiSpeaking ? 1.01 + aiLevel * 0.05 : 1.0;

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-md">
      {/* 16:10 HD Video Call Frame */}
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden transition-shadow duration-200 ${
          aiSpeaking
            ? "ring-4 ring-inset ring-blue-500/80"
            : userSpeaking && !muted
            ? "ring-4 ring-inset ring-emerald-400/70"
            : ""
        }`}
      >
        {preferPhotoMode ? (
          <img
            src={persona.imageSrc}
            alt={`${persona.name} — ${persona.roleTitle}`}
            className="h-full w-full select-none object-cover object-top transition-transform duration-100 ease-out"
            style={{
              transform: `scale(${speakingScale.toFixed(4)}) rotate(${speakingTilt.toFixed(2)}deg)`,
              filter: `brightness(${speakingBrightness.toFixed(3)})`,
              animation: "avatarBreath 6.5s ease-in-out infinite",
            }}
          />
        ) : (
          <AnimatedFemaleStudioAvatar
            aiSpeaking={aiSpeaking}
            aiLevel={aiLevel}
            userSpeaking={userSpeaking && !muted}
            blinking={blinking}
          />
        )}

        {/* Subtle bottom studio vignette for legible video-call HUD */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />

        {/* Top HUD row: prevents status pill & avatar switcher from ever overlapping */}
        <div className={`absolute inset-x-3 top-3 flex items-center justify-between gap-2 ${compact ? "" : "sm:inset-x-4 sm:top-4"}`}>
          <div className="flex min-w-0 items-center gap-1.5 rounded-full bg-slate-950/65 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                aiSpeaking
                  ? "animate-ping bg-blue-400"
                  : userSpeaking && !muted
                  ? "animate-pulse bg-emerald-400"
                  : "bg-slate-400"
              }`}
            />
            {aiSpeaking ? (
              <span className="flex items-center gap-1 truncate">
                <Volume2 className="h-3 w-3 shrink-0 text-blue-300" />
                Speaking
              </span>
            ) : muted ? (
              <span className="truncate">Mic Muted</span>
            ) : userSpeaking ? (
              <span className="flex items-center gap-1 truncate">
                <Mic className="h-3 w-3 shrink-0 text-emerald-300" />
                {compact ? "Listening" : "Listening to you..."}
              </span>
            ) : (
              <span className="truncate">{compact ? "Ready" : "Attentive \u2022 Ready"}</span>
            )}
          </div>

          {/* Top-right Avatar Style switcher (when camera PiP is off) */}
          {!cameraOn && (
            <button
              type="button"
              onClick={() => setPreferPhotoMode((v) => !v)}
              className="shrink-0 whitespace-nowrap rounded-full bg-slate-950/60 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md transition hover:bg-slate-950/80"
            >
              {preferPhotoMode
                ? compact
                  ? "Lip-Sync"
                  : "Switch to Lip-Sync Avatar"
                : compact
                ? "Photo View"
                : "Switch to Photo Avatar"}
            </button>
          )}
        </div>

        {/* Optional User Webcam Picture-in-Picture */}
        {cameraOn && (
          <div className="absolute right-4 top-4 h-24 w-36 overflow-hidden rounded-2xl border-2 border-white/80 bg-slate-900 shadow-lg sm:h-28 sm:w-44">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="h-full w-full scale-x-[-1] object-cover"
            />
            <span className="absolute bottom-1.5 left-2 rounded bg-slate-950/70 px-1.5 py-0.5 text-[10px] font-semibold text-white">
              You
            </span>
          </div>
        )}

        {/* Live Subtitle Strip */}
        {(interimSpeech || (aiSpeaking && latestAiLine)) && (
          <div className="absolute inset-x-4 bottom-16 flex justify-center">
            <div className="max-w-lg rounded-xl bg-slate-950/75 px-3.5 py-2 text-center text-xs leading-5 text-white backdrop-blur-md">
              {interimSpeech ? (
                <span className="italic text-emerald-200">&ldquo;{interimSpeech}...&rdquo;</span>
              ) : (
                <span>{latestAiLine}</span>
              )}
            </div>
          </div>
        )}

        {/* Bottom HUD: Nameplate + 60fps Audio-Reactive Voice Equalizer */}
        <div className={`absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 ${compact ? "" : "sm:inset-x-4 sm:bottom-3.5 sm:gap-4"}`}>
          <div className={`min-w-0 rounded-xl bg-slate-950/65 text-white backdrop-blur-md ${compact ? "px-3 py-1.5" : "px-3.5 py-2"}`}>
            <div className={`truncate font-semibold leading-tight ${compact ? "text-xs" : "text-sm"}`}>
              {persona.name}
            </div>
            <div className={`truncate text-slate-300 ${compact ? "text-[10px]" : "text-[11px]"}`}>
              {compact ? `Voice: ${voiceName || "Kore"}` : `${persona.roleTitle} \u2022 Voice: ${voiceName || "Kore"}`}
            </div>
          </div>

          <div className={`flex shrink-0 items-center gap-1 rounded-xl bg-slate-950/65 backdrop-blur-md ${compact ? "h-8 px-2.5 py-1.5" : "h-10 px-3 py-2"}`}>
            {[0.38, 0.72, 1.0, 0.85, 0.52, 0.94, 0.65, 0.82, 0.42].map((mult, idx) => {
              const energy = aiSpeaking ? aiLevel : muted ? 0 : micLevel;
              const pct = Math.max(18, Math.min(100, Math.round(energy * 115 * mult)));
              return (
                <span
                  key={idx}
                  className={`w-1 rounded-full transition-all duration-75 ${
                    aiSpeaking
                      ? "bg-blue-400"
                      : energy > 0.06
                      ? "bg-emerald-400"
                      : "bg-slate-500/70"
                  }`}
                  style={{ height: `${pct}%` }}
                />
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes avatarBreath {
          0%,
          100% {
            object-position: 50% 18%;
          }
          50% {
            object-position: 50% 21%;
          }
        }
      `}</style>
    </div>
  );
}
