"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, UserCheck, Volume2, X } from "lucide-react";

export interface OfficerOption {
  id: string;
  name: string;
  gender: "Male" | "Female";
  role: string;
  style: string;
  avatar: string;
  previewPitch: number;
}

export const INTERVIEW_OFFICERS: OfficerOption[] = [
  {
    id: "Charon",
    name: "Marcus Vance",
    gender: "Male",
    role: "Senior Consular Officer",
    style: "Balanced, crisp, formal tone",
    avatar: "/avatars/marcus.jpg",
    previewPitch: 0.9,
  },
  {
    id: "Kore",
    name: "Maya Chen",
    gender: "Female",
    role: "Embassy & UKVI Interviewer",
    style: "Warm, articulate, steady pace",
    avatar: "/avatars/maya.jpg",
    previewPitch: 1.12,
  },
  {
    id: "Puck",
    name: "Daniel Brooks",
    gender: "Male",
    role: "Visa & Immigration Panelist",
    style: "Calm, conversational, direct",
    avatar: "/avatars/daniel.jpg",
    previewPitch: 1.0,
  },
  {
    id: "Aoede",
    name: "Elena Rostova",
    gender: "Female",
    role: "Academic & Visa Credibility Officer",
    style: "Structured follow-ups, sharp clarity",
    avatar: "/avatars/elena.jpg",
    previewPitch: 1.08,
  },
  {
    id: "Fenrir",
    name: "Marcus Deep",
    gender: "Male",
    role: "Strict Consular Mode",
    style: "Deeper authoritative voice",
    avatar: "/avatars/marcus.jpg",
    previewPitch: 0.78,
  },
  {
    id: "Zephyr",
    name: "Maya Warm",
    gender: "Female",
    role: "Supportive Coaching Voice",
    style: "Friendly, encouraging tone",
    avatar: "/avatars/maya.jpg",
    previewPitch: 1.18,
  },
];

export function getOfficerByVoiceId(voiceId: string): OfficerOption {
  return (
    INTERVIEW_OFFICERS.find((officer) => officer.id === voiceId) ??
    INTERVIEW_OFFICERS[0]
  );
}

interface OfficerSelectorModalProps {
  open: boolean;
  selectedVoiceId: string;
  onSelect: (voiceId: string) => void;
  onClose: () => void;
}

export function OfficerSelectorModal({
  open,
  selectedVoiceId,
  onSelect,
  onClose,
}: OfficerSelectorModalProps) {
  const [filter, setFilter] = useState<"All" | "Male" | "Female">("All");
  const [previewingId, setPreviewingId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, [open]);

  if (!open) return null;

  const filtered =
    filter === "All"
      ? INTERVIEW_OFFICERS
      : INTERVIEW_OFFICERS.filter((o) => o.gender === filter);

  const playVoiceSample = (officer: OfficerOption, e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window === "undefined") return;

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(
        `Hello, I am ${officer.name}. Please briefly state the purpose of your visit today.`,
      );
      const voices = window.speechSynthesis.getVoices();
      const englishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith("en"));
      const desired = englishVoices.find((v) =>
        officer.gender === "Female"
          ? /female|samantha|zira|aria|jenny|libby|sonia/i.test(v.name)
          : /male|david|mark|daniel|guy|ryan|george/i.test(v.name),
      );
      if (desired) utterance.voice = desired;
      utterance.pitch = officer.previewPitch;
      utterance.rate = 0.98;
      setPreviewingId(officer.id);
      utterance.onend = () => setPreviewingId(null);
      utterance.onerror = () => setPreviewingId(null);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="officer-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#2563EB]">
              <UserCheck className="h-3.5 w-3.5" />
              AI Consular &amp; Panel Officer
            </div>
            <h2
              id="officer-modal-title"
              className="mt-2 text-xl font-bold text-[#0F172A]"
            >
              Choose Your AI Interview Officer
            </h2>
            <p className="mt-1 text-xs text-[#64748B]">
              Select a male or female AI interviewer portrait and voice style for your live session.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close officer picker"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] text-[#64748B] transition hover:bg-slate-100 hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Gender Filter Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {(["All", "Male", "Female"] as const).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-[#2563EB] text-white shadow-xs"
                    : "border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:bg-slate-100"
                }`}
              >
                {tab === "All" ? `All Officers (${INTERVIEW_OFFICERS.length})` : `${tab} Officers`}
              </button>
            );
          })}
        </div>

        {/* Officer Cards Grid */}
        <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
          {filtered.map((officer) => {
            const isSelected = officer.id === selectedVoiceId;
            const isMale = officer.gender === "Male";

            return (
              <div
                key={officer.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  onSelect(officer.id);
                  onClose();
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(officer.id);
                    onClose();
                  }
                }}
                className={`group flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
                  isSelected
                    ? "border-[#2563EB] bg-[#EFF6FF]/60 ring-2 ring-[#2563EB]/20"
                    : "border-[#E2E8F0] bg-white hover:border-[#2563EB]/40 hover:bg-[#F8FAFC]"
                }`}
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                  <img
                    src={officer.avatar}
                    alt={`${officer.name} (${officer.gender} AI Officer)`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-bold text-[#0F172A]">
                      {officer.name}
                    </span>
                    {isSelected && (
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#2563EB]" />
                    )}
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        isMale
                          ? "bg-blue-100 text-[#1D4ED8]"
                          : "bg-teal-100 text-[#0F766E]"
                      }`}
                    >
                      {officer.gender}
                    </span>
                    <span className="truncate text-[11px] font-medium text-[#64748B]">
                      {officer.role}
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs text-[#64748B]">{officer.style}</p>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={(e) => playVoiceSample(officer, e)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F172A] transition hover:border-[#2563EB]/40 hover:text-[#2563EB]"
                    >
                      <Volume2
                        className={`h-3 w-3 ${
                          previewingId === officer.id ? "animate-pulse text-[#0D9488]" : "text-[#2563EB]"
                        }`}
                      />
                      {previewingId === officer.id ? "Speaking..." : "Voice Preview"}
                    </button>

                    <span className="text-[11px] font-semibold text-[#2563EB] opacity-0 transition group-hover:opacity-100">
                      {isSelected ? "Selected" : "Select →"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
