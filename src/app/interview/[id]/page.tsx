"use client";

import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Camera,
  CameraOff,
  Captions,
  CheckCircle2,
  ExternalLink,
  KeyRound,
  Languages,
  Mic,
  MicOff,
  PhoneOff,
  RefreshCw,
  Send,
  Sparkles,
  Volume2,
  Wifi,
} from "lucide-react";
import { API_BASE_URL, apiFetch } from "@/lib/api";
import { GeminiLiveAudioClient } from "@/lib/gemini-live-client";
import { getInterviewerPersona, InterviewerAvatar } from "@/components/InterviewerAvatar";

interface SessionDetail {
  public_id: string;
  title: string;
  status: string;
  difficulty: string;
  language: string;
  voice_name: string;
  media_mode: string;
  target_duration_minutes: number;
  category?: { slug: string; name: string };
  mode?: { slug: string; name: string; allows_hints: boolean };
}

interface ConnectionPayload {
  mode: "gemini_live" | "simulator";
  model: string;
  ws_url: string | null;
  ephemeral_token: string | null;
  opening_prompt?: string | null;
  notice?: string;
}

interface TranscriptEntry {
  id: string;
  speaker: "interviewer" | "candidate";
  text: string;
  hint?: string | null;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onresult:
    | ((e: {
        resultIndex: number;
        results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
      }) => void)
    | null;
  start: () => void;
  stop: () => void;
}

function pickNaturalHumanVoice(lang: string): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const langPrefix = (lang || "en").split("-")[0].toLowerCase();
  const matching = voices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
  const pool = matching.length ? matching : voices;

  const preferredKeywords = [
    "Natural",
    "Neural",
    "Aria",
    "Guy",
    "Jenny",
    "Google US English",
    "Google UK English",
    "Samantha",
    "Daniel",
    "Online",
  ];

  for (const kw of preferredKeywords) {
    const found = pool.find((v) => v.name.includes(kw));
    if (found) return found;
  }

  return pool[0] || null;
}

const LIVE_SWITCH_LANGUAGES = [
  { code: "en", label: "English" },
  { code: "ur", label: "Urdu" },
  { code: "hi", label: "Hindi" },
  { code: "ar", label: "Arabic" },
  { code: "pa", label: "Punjabi" },
  { code: "bn", label: "Bengali" },
  { code: "es", label: "Spanish" },
  { code: "fr", label: "French" },
  { code: "de", label: "German" },
  { code: "tr", label: "Turkish" },
  { code: "pt-BR", label: "Portuguese" },
];

export default function LiveInterviewRoomPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [session, setSession] = useState<SessionDetail | null>(null);
  const [geminiConfiguredOnServer, setGeminiConfiguredOnServer] = useState<boolean | null>(null);

  // Pre-call audio setup & microphone connection state
  const [callStarted, setCallStarted] = useState(false);
  const [audioDevices, setAudioDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>("");
  const [micPermissionState, setMicPermissionState] = useState<
    "idle" | "checking" | "connected" | "denied"
  >("idle");
  const [micError, setMicError] = useState<string | null>(null);
  const [handsFreeAutoListen, setHandsFreeAutoListen] = useState(true);

  const [connMode, setConnMode] = useState<"gemini_live" | "simulator" | null>(null);
  const [connStatus, setConnStatus] = useState<
    "ready" | "connecting" | "connected" | "reconnecting" | "closed" | "error"
  >("ready");
  const [statusMessage, setStatusMessage] = useState<string>("Ready to connect microphone");
  const [goAwayWarning, setGoAwayWarning] = useState<string | null>(null);

  const [muted, setMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [cameraOn, setCameraOn] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [micLevel, setMicLevel] = useState(0);
  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [aiLevel, setAiLevel] = useState(0);

  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [interimSpeech, setInterimSpeech] = useState("");
  const [liveHint, setLiveHint] = useState<string | null>(null);
  const [typedInput, setTypedInput] = useState("");
  const [sendingTurn, setSendingTurn] = useState(false);
  const [ending, setEnding] = useState(false);
  const [listeningSpeech, setListeningSpeech] = useState(false);

  const liveClientRef = useRef<GeminiLiveAudioClient | null>(null);
  const resumeHandleRef = useRef<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const camStreamRef = useRef<MediaStream | null>(null);
  const micMonitorStreamRef = useRef<MediaStream | null>(null);
  const micMonitorCtxRef = useRef<AudioContext | null>(null);
  const micMonitorRafRef = useRef<number | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const inputBufferRef = useRef("");
  const outputBufferRef = useRef("");
  const elapsedRef = useRef(0);
  const mutedRef = useRef(false);
  const handsFreeRef = useRef(true);
  const connModeRef = useRef<"gemini_live" | "simulator" | null>(null);
  const sendCandidateRef = useRef<(text?: string) => Promise<void>>(async () => {});

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    handsFreeRef.current = handsFreeAutoListen;
  }, [handsFreeAutoListen]);

  // Load session metadata + check whether Google AI Studio Gemini Live is configured on backend
  useEffect(() => {
    Promise.all([
      apiFetch<{ data: SessionDetail }>(`/interviews/${id}`),
      apiFetch<{ gemini_live_configured?: boolean }>("/health").catch(() => ({
        gemini_live_configured: false,
      })),
      apiFetch<{ data: { id: number; speaker: "interviewer" | "candidate"; text: string }[] }>(
        `/interviews/${id}/transcript`
      ).catch(() => ({ data: [] })),
    ])
      .then(([sessionRes, healthRes, txRes]) => {
        setSession(sessionRes.data);
        setGeminiConfiguredOnServer(Boolean(healthRes.gemini_live_configured));
        if (txRes.data?.length) {
          setTranscript(
            txRes.data.map((t) => ({
              id: String(t.id),
              speaker: t.speaker,
              text: t.text,
            }))
          );
        }
      })
      .catch(() => {});

    // Preload speechSynthesis voice list
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
    }
  }, [id]);

  const stopMicMonitor = useCallback(() => {
    if (micMonitorRafRef.current) {
      cancelAnimationFrame(micMonitorRafRef.current);
      micMonitorRafRef.current = null;
    }
    micMonitorStreamRef.current?.getTracks().forEach((t) => t.stop());
    micMonitorStreamRef.current = null;
    if (micMonitorCtxRef.current && micMonitorCtxRef.current.state !== "closed") {
      micMonitorCtxRef.current.close().catch(() => {});
    }
    micMonitorCtxRef.current = null;
    setMicLevel(0);
  }, []);

  // Connect real microphone and drive live decibel level meter
  const connectMicrophoneMonitor = useCallback(
    async (deviceId?: string): Promise<MediaStream | null> => {
      setMicPermissionState("checking");
      setMicError(null);
      stopMicMonitor();

      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error("Microphone API is unavailable. Use HTTPS or localhost.");
        }

        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            ...(deviceId ? { deviceId: { exact: deviceId } } : {}),
            channelCount: 1,
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });

        micMonitorStreamRef.current = stream;
        setMicPermissionState("connected");

        // Enumerate microphones now that permission is granted
        const devices = await navigator.mediaDevices.enumerateDevices();
        const mics = devices.filter((d) => d.kind === "audioinput");
        setAudioDevices(mics);
        if (!deviceId && mics[0]?.deviceId) {
          setSelectedDeviceId(mics[0].deviceId);
        }

        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        if (ctx.state === "suspended") {
          await ctx.resume();
        }
        micMonitorCtxRef.current = ctx;

        const src = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        src.connect(analyser);

        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        const tick = () => {
          if (!micMonitorStreamRef.current?.active) return;
          if (mutedRef.current) {
            setMicLevel(0);
          } else {
            analyser.getByteTimeDomainData(dataArray);
            let sum = 0;
            for (let i = 0; i < dataArray.length; i++) {
              const v = (dataArray[i] - 128) / 128;
              sum += v * v;
            }
            const rms = Math.sqrt(sum / dataArray.length);
            setMicLevel(Math.min(1, rms * 6));
          }
          micMonitorRafRef.current = requestAnimationFrame(tick);
        };
        tick();

        return stream;
      } catch (err) {
        setMicPermissionState("denied");
        setMicError(
          err instanceof Error
            ? err.message
            : "Microphone permission was denied. Check browser site settings."
        );
        return null;
      }
    },
    [stopMicMonitor]
  );

  const stopSpeechRecognition = useCallback(() => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore
    }
    recognitionRef.current = null;
    setListeningSpeech(false);
    setInterimSpeech("");
  }, []);

  const startHandsFreeRecognition = useCallback(() => {
    if (connModeRef.current !== "simulator" || mutedRef.current) return;
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionInstance })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionInstance })
        .webkitSpeechRecognition;

    if (!SpeechRec) return;

    stopSpeechRecognition();

    const recognition = new SpeechRec();
    recognition.lang = session?.language === "en" ? "en-US" : session?.language || "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setListeningSpeech(true);
    };

    recognition.onresult = (event) => {
      let interim = "";
      let finalText = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const chunk = event.results[i][0]?.transcript || "";
        if (event.results[i].isFinal) {
          finalText += chunk;
        } else {
          interim += chunk;
        }
      }
      setInterimSpeech(interim);
      if (finalText.trim()) {
        setInterimSpeech("");
        recognition.stop();
        sendCandidateRef.current(finalText.trim());
      }
    };

    recognition.onerror = () => {
      setListeningSpeech(false);
    };

    recognition.onend = () => {
      setListeningSpeech(false);
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      // Already started
    }
  }, [session?.language, stopSpeechRecognition]);

  const speakNaturalBrowserTts = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        if (handsFreeRef.current) startHandsFreeRecognition();
        return;
      }
      try {
        stopSpeechRecognition();
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        const bestVoice = pickNaturalHumanVoice(session?.language || "en");
        if (bestVoice) utter.voice = bestVoice;
        utter.rate = 0.98;
        utter.pitch = 1.0;

        utter.onstart = () => {
          setAiSpeaking(true);
          setAiLevel(0.68);
        };
        utter.onend = () => {
          setAiSpeaking(false);
          setAiLevel(0);
          if (handsFreeRef.current && !mutedRef.current) {
            setTimeout(() => startHandsFreeRecognition(), 350);
          }
        };
        utter.onerror = () => {
          setAiSpeaking(false);
          setAiLevel(0);
        };
        window.speechSynthesis.speak(utter);
      } catch {
        // Ignore TTS failures in headless browsers
      }
    },
    [session?.language, startHandsFreeRecognition, stopSpeechRecognition]
  );

  const persistTurnToServer = useCallback(
    async (speaker: "interviewer" | "candidate", text: string) => {
      const cleaned = text.trim();
      if (!cleaned) return;
      try {
        await apiFetch(`/interviews/${id}/turns`, {
          method: "POST",
          body: JSON.stringify({ speaker, text: cleaned }),
        });
      } catch {
        // Non-blocking background sync
      }
    },
    [id]
  );

  const connectLive = useCallback(
    async (resumeHandle?: string | null) => {
      setCallStarted(true);
      setConnStatus(resumeHandle ? "reconnecting" : "connecting");
      setStatusMessage(
        resumeHandle
          ? "Resuming live voice session..."
          : "Connecting microphone & minting short-lived Gemini Live credentials..."
      );

      // Unlock AudioContext inside user click gesture so browser NEVER mutes human voice output
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const unlockedOutputCtx = new AudioCtx({ sampleRate: 24000 });
      if (unlockedOutputCtx.state === "suspended") {
        await unlockedOutputCtx.resume().catch(() => {});
      }

      // Connect real microphone now inside the user gesture
      const activeMicStream =
        micMonitorStreamRef.current?.active
          ? micMonitorStreamRef.current
          : await connectMicrophoneMonitor(selectedDeviceId || undefined);

      try {
        const res = await apiFetch<{
          session: SessionDetail;
          connection: ConnectionPayload;
        }>(`/interviews/${id}/connect`, {
          method: "POST",
          body: JSON.stringify({
            resume_handle: resumeHandle || null,
            local_hour: new Date().getHours(),
          }),
        });

        setSession(res.session);
        setConnMode(res.connection.mode);
        connModeRef.current = res.connection.mode;

        const existing = await apiFetch<{
          data: { id: number; speaker: "interviewer" | "candidate"; text: string }[];
        }>(`/interviews/${id}/transcript`);
        if (existing.data?.length) {
          setTranscript(
            existing.data.map((t) => ({
              id: String(t.id),
              speaker: t.speaker,
              text: t.text,
            }))
          );
        }

        if (res.connection.mode === "gemini_live" && res.connection.ephemeral_token) {
          // Hand off mic stream directly to Gemini 3.8 Live audio engine
          stopMicMonitor();
          liveClientRef.current?.disconnect();

          const client = new GeminiLiveAudioClient({
            onStatusChange: (st, detail) => {
              setConnStatus(st);
              setStatusMessage(
                st === "connected"
                  ? `Google AI Studio Live • ${res.connection.model}`
                  : detail || st
              );
            },
            onInputTranscript: (chunk) => {
              inputBufferRef.current += chunk;
              setInterimSpeech(inputBufferRef.current);
            },
            onOutputTranscript: (chunk) => {
              outputBufferRef.current += chunk;
            },
            onTurnComplete: () => {
              const userText = inputBufferRef.current.trim();
              const aiText = outputBufferRef.current.trim();
              inputBufferRef.current = "";
              outputBufferRef.current = "";
              setInterimSpeech("");

              if (userText) {
                setTranscript((prev) => [
                  ...prev,
                  { id: `u-${Date.now()}`, speaker: "candidate", text: userText },
                ]);
                persistTurnToServer("candidate", userText);
              }
              if (aiText) {
                setTranscript((prev) => [
                  ...prev,
                  { id: `a-${Date.now() + 1}`, speaker: "interviewer", text: aiText },
                ]);
                persistTurnToServer("interviewer", aiText);
              }
            },
            onInterrupted: () => {
              setAiSpeaking(false);
              setAiLevel(0);
            },
            onResumptionHandle: (handle) => {
              resumeHandleRef.current = handle;
            },
            onGoAway: (timeLeft) => {
              setGoAwayWarning(`Connection refreshing in ${timeLeft}. Auto-resuming context...`);
              if (resumeHandleRef.current) {
                setTimeout(() => {
                  connectLive(resumeHandleRef.current);
                  setGoAwayWarning(null);
                }, 1500);
              }
            },
            onMicLevel: (level) => setMicLevel(level),
            onAiSpeakingChange: (speaking, level) => {
              setAiSpeaking(speaking);
              setAiLevel(level);
            },
          });

          liveClientRef.current = client;
          await client.connect({
            ephemeralToken: res.connection.ephemeral_token,
            model: res.connection.model,
            deviceId: selectedDeviceId || null,
            existingStream: activeMicStream,
            unlockedOutputCtx,
          });
        } else {
          // Simulator mode: keep live mic waveform connected + hands-free voice dictation + best neural browser voice
          unlockedOutputCtx.close().catch(() => {});
          setConnStatus("connected");
          setStatusMessage("Mic Connected • Local Simulator Mode");
          const openingText =
            res.connection.opening_prompt ||
            existing.data?.[existing.data.length - 1]?.text;
          if (openingText) {
            speakNaturalBrowserTts(openingText);
          } else if (handsFreeRef.current) {
            startHandsFreeRecognition();
          }
        }
      } catch (err) {
        unlockedOutputCtx.close().catch(() => {});
        setConnStatus("error");
        setStatusMessage(
          err instanceof Error ? err.message : "Unable to connect to interview session."
        );
      }
    },
    [
      connectMicrophoneMonitor,
      id,
      persistTurnToServer,
      selectedDeviceId,
      speakNaturalBrowserTts,
      startHandsFreeRecognition,
      stopMicMonitor,
    ]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      liveClientRef.current?.disconnect();
      stopMicMonitor();
      stopSpeechRecognition();
      camStreamRef.current?.getTracks().forEach((t) => t.stop());
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [stopMicMonitor, stopSpeechRecognition]);

  // Interview timer + periodic heartbeat to Laravel (every 20 seconds)
  useEffect(() => {
    if (connStatus !== "connected") return;

    const timer = setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        elapsedRef.current = next;
        return next;
      });
    }, 1000);

    const hb = setInterval(() => {
      apiFetch(`/interviews/${id}/heartbeat`, {
        method: "POST",
        body: JSON.stringify({
          elapsed_seconds: elapsedRef.current,
          resumption_handle: resumeHandleRef.current,
        }),
      }).catch(() => {});
    }, 20000);

    return () => {
      clearInterval(timer);
      clearInterval(hb);
    };
  }, [connStatus, id]);

  const sendCandidateResponse = useCallback(
    async (overrideText?: string) => {
      const text = (overrideText ?? typedInput).trim();
      if (!text || sendingTurn) return;

      if (connModeRef.current === "gemini_live" && liveClientRef.current) {
        liveClientRef.current.sendRealtimeText(text);
        setTranscript((prev) => [
          ...prev,
          { id: `u-${Date.now()}`, speaker: "candidate", text },
        ]);
        persistTurnToServer("candidate", text);
        setTypedInput("");
        return;
      }

      stopSpeechRecognition();
      setSendingTurn(true);
      setTypedInput("");
      try {
        const res = await apiFetch<{
          data: {
            candidate_turn: { id: number; text: string };
            interviewer_turn: { id: number; text: string };
            hint?: string | null;
          };
        }>(`/interviews/${id}/turns`, {
          method: "POST",
          body: JSON.stringify({
            speaker: "candidate",
            text,
            request_simulated_reply: true,
          }),
        });

        setTranscript((prev) => [
          ...prev,
          {
            id: String(res.data.candidate_turn.id),
            speaker: "candidate",
            text: res.data.candidate_turn.text,
          },
          {
            id: String(res.data.interviewer_turn.id),
            speaker: "interviewer",
            text: res.data.interviewer_turn.text,
            hint: res.data.hint,
          },
        ]);
        setLiveHint(res.data.hint || null);
        speakNaturalBrowserTts(res.data.interviewer_turn.text);
      } finally {
        setSendingTurn(false);
      }
    },
    [id, persistTurnToServer, sendingTurn, speakNaturalBrowserTts, stopSpeechRecognition, typedInput]
  );

  useEffect(() => {
    sendCandidateRef.current = sendCandidateResponse;
  }, [sendCandidateResponse]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    mutedRef.current = next;
    liveClientRef.current?.setMuted(next);
    if (next) {
      stopSpeechRecognition();
    } else if (connModeRef.current === "simulator" && handsFreeRef.current) {
      startHandsFreeRecognition();
    }
  };

  const toggleCamera = async () => {
    if (cameraOn) {
      camStreamRef.current?.getTracks().forEach((t) => t.stop());
      camStreamRef.current = null;
      setCameraOn(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      camStreamRef.current = stream;
      setCameraOn(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 100);
    } catch {
      setCameraOn(false);
    }
  };

  const handleEndInterview = async () => {
    if (ending) return;
    setEnding(true);
    liveClientRef.current?.disconnect();
    stopMicMonitor();
    stopSpeechRecognition();
    camStreamRef.current?.getTracks().forEach((t) => t.stop());
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    try {
      await apiFetch(`/interviews/${id}/end`, {
        method: "POST",
        body: JSON.stringify({
          duration_seconds: Math.max(elapsedRef.current, 15),
          reason: "completed",
        }),
      });
      router.push(`/dashboard/reports/${id}`);
    } catch {
      setEnding(false);
    }
  };

  const [languageBadge, setLanguageBadge] = useState<string | null>(null);

  const handleLiveLanguageChange = (nextCode: string) => {
    const langObj = LIVE_SWITCH_LANGUAGES.find((l) => l.code === nextCode);
    const label = langObj?.label || nextCode;
    setSession((prev) => (prev ? { ...prev, language: nextCode } : prev));
    apiFetch(`/interviews/${id}/language`, {
      method: "POST",
      body: JSON.stringify({ language: nextCode }),
    }).catch(() => {});

    setLanguageBadge(`Language: ${label}`);
    setTimeout(() => setLanguageBadge(null), 4000);

    if (liveClientRef.current && connStatus === "connected") {
      const resumeHint = latestAiLine
        ? ` Continue right from our current topic ("${latestAiLine.slice(0, 120)}") with your next visa question.`
        : " Continue directly with the next unanswered visa interview question.";
      liveClientRef.current.sendRealtimeText(
        `[LANGUAGE SWITCH]: Switch the interview language to ${label} professionally now. Give a brief 1-sentence polite acknowledgment in ${label}, maintain your consular officer persona strictly, and DO NOT restart from the beginning or go off-topic.${resumeHint}`
      );
      setStatusMessage(`Switched officer language to ${label}`);
    } else {
      setStatusMessage(`Language set to ${label}`);
    }
  };

  const totalLimitSec = (session?.target_duration_minutes || 10) * 60;
  const remainingSec = Math.max(0, totalLimitSec - elapsedSeconds);
  const formatClock = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const adminSetupUrl = `${API_BASE_URL}/admin/gemini-setup`;
  const persona = getInterviewerPersona(session?.voice_name, session?.category?.slug);
  const latestAiLine =
    [...transcript].reverse().find((t) => t.speaker === "interviewer")?.text || "";

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">
            {session?.category?.name || "AI Interview Studio"} &bull; {session?.difficulty || "realistic"}
          </div>
          <h1 className="text-sm font-bold text-slate-900 sm:text-base">
            {session?.title || "Loading session..."}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {languageBadge && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200">
              {languageBadge}
            </span>
          )}
          <div
            title="Switch officer language anytime mid-interview without losing your place"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF]/70 px-3 py-1 text-xs font-medium text-[#0F172A]"
          >
            <Languages className="h-3.5 w-3.5 text-[#2563EB]" />
            <span className="hidden text-[11px] font-semibold text-[#475569] md:inline">
              Language:
            </span>
            <select
              aria-label="Switch interview language"
              value={session?.language || "en"}
              onChange={(e) => handleLiveLanguageChange(e.target.value)}
              className="cursor-pointer bg-transparent text-xs font-bold text-[#1D4ED8] outline-none"
            >
              {LIVE_SWITCH_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
            <Wifi
              className={`h-3.5 w-3.5 ${
                connStatus === "connected"
                  ? "text-emerald-600"
                  : connStatus === "error"
                  ? "text-red-500"
                  : "text-amber-500"
              }`}
            />
            <span className="hidden sm:inline">{statusMessage}</span>
          </div>

          <div className="rounded-full bg-slate-900 px-3 py-1 font-mono text-xs font-semibold text-white">
            {formatClock(elapsedSeconds)} / {formatClock(totalLimitSec)}
          </div>

          <button
            type="button"
            disabled={ending}
            onClick={handleEndInterview}
            className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
          >
            <PhoneOff className="h-3.5 w-3.5" />
            {ending ? "Generating Report..." : "End Interview"}
          </button>
        </div>
      </header>

      {/* Google AI Studio Live Human Voice Banner when key not yet configured */}
      {geminiConfiguredOnServer === false && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blue-200 bg-blue-50/80 px-4 py-2.5 text-xs text-blue-950 sm:px-6">
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 shrink-0 text-blue-600" />
            <span>
              <strong>Want ultra-realistic human voice?</strong> Connect your{" "}
              <strong>Google AI Studio API key</strong> (Gemini 3.8 Live) in Admin Setup — currently
              using local browser voice &amp; microphone simulator.
            </span>
          </div>
          <a
            href={adminSetupUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 font-semibold text-white hover:bg-blue-700"
          >
            Configure Google AI Studio Key <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      {goAwayWarning && (
        <div className="flex items-center justify-center gap-2 bg-amber-50 px-4 py-2 text-xs font-medium text-amber-900">
          <AlertTriangle className="h-4 w-4" />
          {goAwayWarning}
        </div>
      )}

      {connStatus === "error" && (
        <div className="flex items-center justify-center gap-3 bg-red-50 px-4 py-3 text-xs text-red-800">
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => connectLive(resumeHandleRef.current)}
            className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1 font-semibold text-white"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Retry Connection
          </button>
        </div>
      )}

      {/* Pre-Call Microphone & Voice Ready Gate (Unlocks Browser AudioContext + Mic Permission) */}
      {!callStarted ? (
        <main className="mx-auto flex w-full max-w-2xl flex-1 items-center justify-center px-4 py-10">
          <div className="w-full rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  geminiConfiguredOnServer
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-blue-50 text-blue-700"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                {geminiConfiguredOnServer
                  ? "Google AI Studio • Gemini 3.8 Live Human Voice"
                  : "Microphone & Browser Voice Ready"}
              </span>
              <span className="text-xs text-slate-500">
                Voice: <strong>{session?.voice_name || "Kore"}</strong>
              </span>
            </div>

            <div className="mt-4 flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5">
              {persona.imageSrc ? (
                <img
                  src={persona.imageSrc}
                  alt={persona.name}
                  className="h-16 w-24 rounded-xl object-cover object-top shadow-xs"
                />
              ) : (
                <div className="flex h-16 w-24 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-slate-900 text-lg font-bold text-white shadow-xs">
                  {persona.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
              )}
              <div>
                <div className="text-sm font-bold text-slate-900">{persona.name}</div>
                <div className="text-xs text-slate-600">{persona.roleTitle}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  Ready in the interview room &bull; Natural human voice ({session?.voice_name || "Kore"})
                </div>
              </div>
            </div>

            <h2 className="mt-5 text-2xl font-bold text-slate-900">
              Connect Your Microphone to Begin
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Browsers require a click to unlock live microphone streaming and speaker audio. Test
              your microphone below, then click <strong>Start Live Voice Interview</strong>.
            </p>

            {/* Mic Test & Device Picker */}
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => connectMicrophoneMonitor(selectedDeviceId || undefined)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <Mic className="h-4 w-4 text-blue-600" />
                  {micPermissionState === "connected"
                    ? "Microphone Active (Speak to test)"
                    : "Connect & Test Microphone"}
                </button>

                {micPermissionState === "connected" && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" /> Live input detected
                  </span>
                )}
              </div>

              {audioDevices.length > 0 && (
                <div className="mt-4">
                  <label className="block text-xs font-medium text-slate-600">
                    Selected Microphone
                  </label>
                  <select
                    value={selectedDeviceId}
                    onChange={(e) => {
                      setSelectedDeviceId(e.target.value);
                      connectMicrophoneMonitor(e.target.value);
                    }}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  >
                    {audioDevices.map((d, idx) => (
                      <option key={d.deviceId} value={d.deviceId}>
                        {d.label || `Microphone ${idx + 1}`}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Real-time live mic meter */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Live Microphone Level</span>
                  <span>{Math.round(micLevel * 100)}%</span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-75"
                    style={{ width: `${Math.max(4, Math.round(micLevel * 100))}%` }}
                  />
                </div>
              </div>

              {micError && (
                <p className="mt-3 text-xs text-red-700">
                  {micError} — You can still proceed and answer via keyboard if no mic is attached.
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => connectLive(null)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                <Volume2 className="h-4 w-4" />
                Connect Mic &amp; Start Live Voice Interview
              </button>
            </div>
          </div>
        </main>
      ) : (
        /* Main Live Studio Area */
        <main className="mx-auto grid w-full max-w-6xl flex-1 gap-6 px-4 py-6 lg:grid-cols-12">
          {/* Left/Center Lifelike Human Interviewer Video Stage */}
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 lg:col-span-7">
            <div className="flex w-full items-center justify-between px-1 text-xs text-slate-500">
              <span>
                Interviewer: <strong>{persona.name}</strong> (
                {connMode === "gemini_live" ? "Gemini 3.8 Live Human Voice" : "Browser Neural TTS"})
              </span>
              <span>Time left: {formatClock(remainingSec)}</span>
            </div>

            <InterviewerAvatar
              voiceName={session?.voice_name}
              categorySlug={session?.category?.slug}
              aiSpeaking={aiSpeaking}
              aiLevel={aiLevel}
              userSpeaking={listeningSpeech || micLevel > 0.06}
              micLevel={micLevel}
              muted={muted}
              cameraOn={cameraOn}
              videoRef={videoRef}
              interimSpeech={interimSpeech}
              latestAiLine={showCaptions ? latestAiLine : undefined}
            />

            {liveHint && session?.mode?.allows_hints && (
              <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs text-blue-900">
                {liveHint}
              </div>
            )}

            {/* Hardware Control Bar */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              {connMode === "simulator" && (
                <button
                  type="button"
                  onClick={() =>
                    listeningSpeech ? stopSpeechRecognition() : startHandsFreeRecognition()
                  }
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold shadow-sm transition ${
                    listeningSpeech
                      ? "bg-emerald-600 text-white"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  <Mic className="h-4 w-4" />
                  {listeningSpeech ? "Listening (Click to Stop)" : "Speak Now"}
                </button>
              )}

              <button
                type="button"
                onClick={toggleMute}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold shadow-sm transition ${
                  muted
                    ? "bg-red-100 text-red-700"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                {muted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                {muted ? "Unmute Mic" : "Mic Live"}
              </button>

              {connMode === "simulator" && (
                <button
                  type="button"
                  onClick={() => setHandsFreeAutoListen((v) => !v)}
                  className={`rounded-full border px-3.5 py-3 text-xs font-semibold ${
                    handsFreeAutoListen
                      ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  Auto-Listen: {handsFreeAutoListen ? "ON" : "OFF"}
                </button>
              )}

              <button
                type="button"
                onClick={toggleCamera}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                {cameraOn ? <CameraOff className="h-4 w-4" /> : <Camera className="h-4 w-4" />}
                {cameraOn ? "Hide Camera" : "My Camera"}
              </button>

              <button
                type="button"
                onClick={() => setShowCaptions((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-3 text-xs font-semibold ${
                  showCaptions
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                <Captions className="h-4 w-4" />
                Captions
              </button>

              <button
                type="button"
                onClick={() => connectLive(resumeHandleRef.current)}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RefreshCw className="h-4 w-4" />
                Reconnect
              </button>
            </div>
          </div>

          {/* Right Panel: Live Captions & Interactive Response Box */}
          <div className="flex flex-col rounded-3xl border border-slate-200 bg-white lg:col-span-5">
            <div className="border-b border-slate-100 px-5 py-3.5">
              <h2 className="text-sm font-bold text-slate-900">Live Captions &amp; Transcript</h2>
              <p className="text-xs text-slate-500">
                {connMode === "gemini_live"
                  ? "Speak naturally into your mic — Gemini 3.8 Live listens continuously and supports instant barge-in."
                  : "Your microphone is active with auto-listen, or type an answer below at any time."}
              </p>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-5" style={{ maxHeight: "52vh" }}>
              {!showCaptions ? (
                <div className="py-12 text-center text-xs text-slate-400">
                  Captions hidden. Your full transcript is still encrypted and saved for your report.
                </div>
              ) : transcript.length === 0 ? (
                <div className="py-12 text-center text-xs text-slate-400">
                  Waiting for the AI interviewer to begin...
                </div>
              ) : (
                transcript.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-2xl p-3.5 text-sm leading-6 ${
                      item.speaker === "interviewer"
                        ? "mr-6 border border-slate-200 bg-slate-50 text-slate-800"
                        : "ml-6 border border-blue-100 bg-blue-50/70 text-slate-900"
                    }`}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {item.speaker === "interviewer" ? "AI Interviewer" : "You"}
                    </div>
                    <p className="mt-1">{item.text}</p>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendCandidateResponse();
              }}
              className="flex items-center gap-2 border-t border-slate-100 p-4"
            >
              <input
                type="text"
                value={typedInput}
                onChange={(e) => setTypedInput(e.target.value)}
                placeholder="Type an answer (or speak directly into your microphone)..."
                className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-600"
              />
              <button
                type="submit"
                disabled={sendingTurn || !typedInput.trim()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
                {sendingTurn ? "..." : "Send"}
              </button>
            </form>
          </div>
        </main>
      )}
    </div>
  );
}
