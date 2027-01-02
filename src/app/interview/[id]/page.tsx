"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  CameraOff,
  Captions,
  CreditCard,
  ExternalLink,
  KeyRound,
  LifeBuoy,
  Mic,
  MicOff,
  PhoneOff,
  RefreshCw,
  Send,
  Sparkles,
  Volume2,
  Wifi,
  X,
} from "lucide-react";
import { API_BASE_URL, ApiError, apiFetch } from "@/lib/api";
import { resolveAnalyticsVisaTrack, trackInterviewStarted } from "@/lib/analytics";
import { GeminiLiveAudioClient } from "@/lib/gemini-live-client";
import { useScreenWakeLock } from "@/lib/use-screen-wake-lock";
import { getInterviewerPersona, InterviewerAvatar } from "@/components/InterviewerAvatar";
import { LanguageFlagSelect } from "@/components/LanguageFlagSelect";
import { WorkspaceLoader } from "@/components/WorkspaceLoader";

interface SessionDetail {
  public_id: string;
  title: string;
  status: string;
  difficulty: string;
  language: string;
  voice_name: string;
  media_mode: string;
  target_duration_minutes: number;
  is_free_diagnostic?: boolean;
  max_exchanges?: number | null;
  country?: { iso_code?: string; slug?: string; name?: string } | null;
  visa_type?: { code?: string; slug?: string; name?: string } | null;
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
  { code: "pt-BR", label: "Portuguese" },
  { code: "zh", label: "Mandarin Chinese" },
];

export default function LiveInterviewRoomPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [session, setSession] = useState<SessionDetail | null>(null);
  const [geminiConfiguredOnServer, setGeminiConfiguredOnServer] = useState<boolean | null>(null);

  // Pre-call audio setup & microphone connection state
  const [callStarted, setCallStarted] = useState(false);
  const [connectingCall, setConnectingCall] = useState(false);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>("");
  const [micError, setMicError] = useState<string | null>(null);

  const [connMode, setConnMode] = useState<"gemini_live" | "simulator" | null>(null);
  const [connStatus, setConnStatus] = useState<
    "ready" | "connecting" | "connected" | "reconnecting" | "closed" | "error"
  >("ready");
  const [statusMessage, setStatusMessage] = useState<string>("Ready");
  const [goAwayWarning, setGoAwayWarning] = useState<string | null>(null);

  const [muted, setMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(false);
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
  const [coachingActive, setCoachingActive] = useState(false);
  const [helpCooldown, setHelpCooldown] = useState(false);
  const [outOfCreditsNotice, setOutOfCreditsNotice] = useState<{
    written: string;
    spoken: string;
  } | null>(null);
  const [timeCompleteNotice, setTimeCompleteNotice] = useState<string | null>(null);

  const { acquireWakeLock, releaseWakeLock } = useScreenWakeLock(callStarted && !ending);

  const liveClientRef = useRef<GeminiLiveAudioClient | null>(null);
  const resumeHandleRef = useRef<string | null>(null);
  const endingRef = useRef(false);
  const outOfCreditsRef = useRef(false);
  const hasTrackedStartRef = useRef(false);
  const candidateExchangeCountRef = useRef(0);
  const autoReconnectAttemptsRef = useRef(0);
  const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastCandidateInputAtRef = useRef<number>(0);
  const turnFlushSentRef = useRef(false);
  const connectLiveRef = useRef<
    (resumeHandle?: string | null, allowKeyboardFallback?: boolean) => Promise<void>
  >(async () => {});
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

  // Load session metadata + check whether Google AI Studio Gemini Live is configured on backend
  useEffect(() => {
    Promise.all([
      apiFetch<{ data: SessionDetail }>(`/interviews/${id}`),
      apiFetch<{ gemini_live_configured?: boolean }>("/health").catch(() => ({
        gemini_live_configured: false,
      })),
      apiFetch<{ data: { id: number; speaker: "interviewer" | "candidate" | "system"; text: string }[] }>(
        `/interviews/${id}/transcript`
      ).catch(() => ({ data: [] })),
    ])
      .then(([sessionRes, healthRes, txRes]) => {
        setSession(sessionRes.data);
        setGeminiConfiguredOnServer(Boolean(healthRes.gemini_live_configured));
        if (txRes.data?.length) {
          setTranscript(
            txRes.data
              .filter(
                (t) =>
                  (t.speaker === "interviewer" || t.speaker === "candidate") &&
                  !t.text.trim().startsWith("[HELP_ME_COACH]")
              )
              .map((t) => ({
                id: String(t.id),
                speaker: t.speaker === "interviewer" ? ("interviewer" as const) : ("candidate" as const),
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
      setMicError(null);
      stopMicMonitor();

      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error("Microphone access is unavailable. Please use HTTPS or a modern browser.");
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

        // Enumerate default microphone device ID once permission is granted
        const devices = await navigator.mediaDevices.enumerateDevices();
        const mics = devices.filter((d) => d.kind === "audioinput");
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
        const domName = err instanceof DOMException ? err.name : "";
        if (domName === "NotAllowedError" || domName === "PermissionDeniedError") {
          setMicError(
            "Microphone permission is blocked. Allow microphone access in your browser bar and tap Start again."
          );
        } else {
          setMicError(
            err instanceof Error
              ? err.message
              : "Could not access your microphone. Check your browser permissions and retry."
          );
        }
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

  const sessionLanguage = session?.language;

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
    recognition.lang = sessionLanguage === "en" ? "en-US" : sessionLanguage || "en-US";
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
  }, [sessionLanguage, stopSpeechRecognition]);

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
        const bestVoice = pickNaturalHumanVoice(sessionLanguage || "en");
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
    [sessionLanguage, startHandsFreeRecognition, stopSpeechRecognition]
  );

  const speakSystemVoiceAlert = useCallback((spokenText: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(spokenText);
      const bestVoice = pickNaturalHumanVoice("en");
      if (bestVoice) utter.voice = bestVoice;
      utter.rate = 0.98;
      utter.pitch = 1.0;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore browser speech synthesis restrictions
    }
  }, []);

  const triggerWebOutOfCreditsNotice = useCallback(
    (writtenText?: string | null, spokenText?: string | null) => {
      outOfCreditsRef.current = true;
      if (reconnectTimerRef.current) {
        clearTimeout(reconnectTimerRef.current);
        reconnectTimerRef.current = null;
      }
      liveClientRef.current?.disconnect();
      liveClientRef.current = null;
      stopMicMonitor();
      stopSpeechRecognition();
      setAiSpeaking(false);
      setAiLevel(0);

      const finalWritten =
        writtenText ||
        "You are out of interview credits. Please buy more credits and join again to continue your live voice interview.";
      const finalSpoken =
        spokenText || "You are out of interview credits. Please buy credits and join again.";

      setConnStatus("error");
      setStatusMessage(finalWritten);
      setOutOfCreditsNotice({ written: finalWritten, spoken: finalSpoken });
      speakSystemVoiceAlert(finalSpoken);
    },
    [speakSystemVoiceAlert, stopMicMonitor, stopSpeechRecognition]
  );

  const persistTurnToServer = useCallback(
    async (speaker: "interviewer" | "candidate" | "system", text: string) => {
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
    async (resumeHandle?: string | null, allowKeyboardFallback = false) => {
      setConnectingCall(true);
      setMicError(null);
      void acquireWakeLock();

      // Unlock AudioContext inside user click gesture so browser NEVER mutes human voice output
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const unlockedOutputCtx = new AudioCtx({ sampleRate: 24000 });
      if (unlockedOutputCtx.state === "suspended") {
        await unlockedOutputCtx.resume().catch(() => {});
      }

      // Automatically request microphone permission if needed
      const activeMicStream =
        micMonitorStreamRef.current?.active
          ? micMonitorStreamRef.current
          : await connectMicrophoneMonitor(selectedDeviceId || undefined);

      if (!activeMicStream && !allowKeyboardFallback) {
        unlockedOutputCtx.close().catch(() => {});
        setConnectingCall(false);
        return;
      }

      setCallStarted(true);
      setConnStatus(resumeHandle ? "reconnecting" : "connecting");
      setStatusMessage(resumeHandle ? "Reconnecting..." : "Connecting...");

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

        const isDiagSession = Boolean(
          res.session?.is_free_diagnostic || res.session?.target_duration_minutes === 3,
        );
        if (!hasTrackedStartRef.current && !resumeHandle) {
          hasTrackedStartRef.current = true;
          trackInterviewStarted({
            visaTrack: resolveAnalyticsVisaTrack({
              countrySlug: res.session?.country?.slug,
              countryIso: res.session?.country?.iso_code,
              visaSlug: res.session?.visa_type?.slug,
              categorySlug: res.session?.category?.slug,
              title: res.session?.title,
            }),
            interviewLanguage: res.session?.language || "en",
            sessionTier: isDiagSession ? "free_diagnostic" : "paid_credit",
          });
        }

        const existing = await apiFetch<{
          data: { id: number; speaker: "interviewer" | "candidate" | "system"; text: string }[];
        }>(`/interviews/${id}/transcript`);
        if (existing.data?.length) {
          setTranscript(
            existing.data
              .filter(
                (t) =>
                  (t.speaker === "interviewer" || t.speaker === "candidate") &&
                  !t.text.trim().startsWith("[HELP_ME_COACH]")
              )
              .map((t) => ({
                id: String(t.id),
                speaker: t.speaker === "interviewer" ? ("interviewer" as const) : ("candidate" as const),
                text: t.text,
              }))
          );
        }

        if (res.connection.mode === "gemini_live" && res.connection.ephemeral_token) {
          // Hand off mic stream directly to Gemini Live audio engine
          stopMicMonitor();
          liveClientRef.current?.disconnect();

          const client = new GeminiLiveAudioClient({
            onStatusChange: (st, detail) => {
              if (st === "connected") {
                autoReconnectAttemptsRef.current = 0;
                setConnStatus("connected");
                setStatusMessage("Live");
                return;
              }

              if ((st === "closed" || st === "error") && !endingRef.current && !outOfCreditsRef.current) {
                const lowerDetail = (detail || "").toLowerCase();
                if (
                  lowerDetail.includes("out of interview credits") ||
                  lowerDetail.includes("insufficient credits")
                ) {
                  triggerWebOutOfCreditsNotice();
                  return;
                }

                if (autoReconnectAttemptsRef.current < 2) {
                  autoReconnectAttemptsRef.current += 1;
                  const attempt = autoReconnectAttemptsRef.current;
                  const handleForRetry = attempt === 1 ? resumeHandleRef.current : null;
                  setConnStatus("reconnecting");
                  setStatusMessage(`Voice link interrupted — reconnecting (${attempt}/2)...`);
                  if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current);
                  reconnectTimerRef.current = setTimeout(() => {
                    if (!endingRef.current && !outOfCreditsRef.current) {
                      void connectLiveRef.current(handleForRetry, true);
                    }
                  }, attempt === 1 ? 1200 : 2200);
                  return;
                }
              }

              setConnStatus(st);
              setStatusMessage(detail || st);
            },
            onInputTranscript: (chunk) => {
              lastCandidateInputAtRef.current = Date.now();
              turnFlushSentRef.current = false;
              inputBufferRef.current += chunk;
              setInterimSpeech(inputBufferRef.current);
            },
            onOutputTranscript: (chunk) => {
              turnFlushSentRef.current = false;
              outputBufferRef.current += chunk;
            },
            onTurnComplete: () => {
              const userText = inputBufferRef.current.trim();
              const aiText = outputBufferRef.current.trim();
              inputBufferRef.current = "";
              outputBufferRef.current = "";
              setInterimSpeech("");

              if (userText) {
                candidateExchangeCountRef.current += 1;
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
              if (isDiagSession && candidateExchangeCountRef.current >= 4 && !endingRef.current) {
                const capMsg =
                  "All 4 Free Diagnostic Consular Exchanges are complete! Tap End & View Score below to inspect your Readiness Score (/100) and #1 Red Flag.";
                setTimeCompleteNotice(capMsg);
                liveClientRef.current?.disconnect();
                stopMicMonitor();
                stopSpeechRecognition();
                setConnStatus("closed");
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
              setGoAwayWarning(`Refreshing connection (${timeLeft})...`);
              if (resumeHandleRef.current) {
                setTimeout(() => {
                  void connectLiveRef.current(resumeHandleRef.current, true);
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
            initialTextPrompt:
              res.connection.opening_prompt !== undefined
                ? res.connection.opening_prompt
                : undefined,
          });
        } else {
          // Simulator mode: keep live mic connected + hands-free voice dictation + neural browser voice
          unlockedOutputCtx.close().catch(() => {});
          setConnStatus("connected");
          setStatusMessage("Live");
          if (allowKeyboardFallback) {
            setShowCaptions(true);
          }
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
        const isOutOfCredits =
          (err instanceof ApiError &&
            (err.status === 402 || err.errorCode === "INSUFFICIENT_CREDITS")) ||
          (err instanceof Error &&
            (err.message.toLowerCase().includes("out of interview credits") ||
              err.message.toLowerCase().includes("available interview credits")));

        if (isOutOfCredits) {
          const spoken =
            err instanceof ApiError && typeof err.data?.spoken_notice === "string"
              ? err.data.spoken_notice
              : undefined;
          triggerWebOutOfCreditsNotice(err instanceof Error ? err.message : undefined, spoken);
          return;
        }

        setConnStatus("error");
        setStatusMessage(
          err instanceof Error ? err.message : "Unable to connect to interview session."
        );
      } finally {
        setConnectingCall(false);
      }
    },
    [
      connectMicrophoneMonitor,
      acquireWakeLock,
      id,
      persistTurnToServer,
      selectedDeviceId,
      speakNaturalBrowserTts,
      startHandsFreeRecognition,
      stopMicMonitor,
      triggerWebOutOfCreditsNotice,
    ]
  );

  useEffect(() => {
    connectLiveRef.current = connectLive;
  }, [connectLive]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      endingRef.current = true;
      if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current);
      liveClientRef.current?.disconnect();
      stopMicMonitor();
      stopSpeechRecognition();
      camStreamRef.current?.getTracks().forEach((t) => t.stop());
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [stopMicMonitor, stopSpeechRecognition]);

  const isFreeDiagnostic = Boolean(
    session?.is_free_diagnostic || session?.target_duration_minutes === 3,
  );

  // Interview timer + stall watchdog + periodic heartbeat to Laravel (every 20 seconds)
  useEffect(() => {
    if (connStatus !== "connected") return;

    const sessionMaxSec = isFreeDiagnostic
      ? 180
      : Math.max(180, (session?.target_duration_minutes || 10) * 60);

    const checkHeartbeat = (currentElapsed: number) => {
      apiFetch<{
        data?: {
          limit_reached?: boolean;
          out_of_credits?: boolean;
          credit_balance?: number;
          spoken_notice?: string | null;
          written_notice?: string | null;
        };
      }>(`/interviews/${id}/heartbeat`, {
        method: "POST",
        body: JSON.stringify({
          elapsed_seconds: currentElapsed,
          resumption_handle: resumeHandleRef.current,
        }),
      })
        .then((hbRes) => {
          const hb = hbRes?.data;
          if (!hb) return;
          if (hb.out_of_credits || (hb.limit_reached && (hb.credit_balance ?? 0) <= 0)) {
            triggerWebOutOfCreditsNotice(hb.written_notice, hb.spoken_notice);
          } else if (hb.limit_reached && !timeCompleteNotice) {
            const msg =
              hb.written_notice ||
              "Your interview session time is complete. Tap End Interview below to view your score report.";
            setTimeCompleteNotice(msg);
            liveClientRef.current?.disconnect();
            stopMicMonitor();
            stopSpeechRecognition();
            setConnStatus("closed");
            speakSystemVoiceAlert(
              hb.spoken_notice ||
                "Your interview session time is complete. Tap End Interview to view your score report."
            );
          }
        })
        .catch(() => {});
    };

    const timer = setInterval(() => {
      if (
        connModeRef.current === "gemini_live" &&
        inputBufferRef.current.trim().length > 0 &&
        lastCandidateInputAtRef.current > 0 &&
        Date.now() - lastCandidateInputAtRef.current >= 10000 &&
        !turnFlushSentRef.current
      ) {
        turnFlushSentRef.current = true;
        liveClientRef.current?.flushTurn();
      }

      setElapsedSeconds((prev) => {
        const next = prev + 1;
        elapsedRef.current = next;
        if (next === sessionMaxSec) {
          if (isFreeDiagnostic) {
            const diagCompleteMsg =
              "Your 3-minute (180s) Free Diagnostic Voice Round is complete! Tap End & View Score below to inspect your Readiness Score (/100) and #1 Red Flag.";
            setTimeCompleteNotice(diagCompleteMsg);
            liveClientRef.current?.disconnect();
            stopMicMonitor();
            stopSpeechRecognition();
            setConnStatus("closed");
            speakSystemVoiceAlert(
              "Your free three minute diagnostic session is complete. Tap End Interview to view your readiness score.",
            );
          } else {
            checkHeartbeat(next);
          }
        }
        return next;
      });
    }, 1000);

    const hb = setInterval(() => {
      checkHeartbeat(elapsedRef.current);
    }, 20000);

    return () => {
      clearInterval(timer);
      clearInterval(hb);
    };
  }, [
    connStatus,
    id,
    isFreeDiagnostic,
    session?.target_duration_minutes,
    speakSystemVoiceAlert,
    stopMicMonitor,
    stopSpeechRecognition,
    timeCompleteNotice,
    triggerWebOutOfCreditsNotice,
  ]);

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
        candidateExchangeCountRef.current += 1;
        if (isFreeDiagnostic && candidateExchangeCountRef.current >= 4) {
          setTimeCompleteNotice(
            "All 4 Free Diagnostic Consular Exchanges are complete! Tap End & View Score below to inspect your Readiness Score (/100) and #1 Red Flag.",
          );
          stopMicMonitor();
          stopSpeechRecognition();
          setConnStatus("closed");
        } else {
          speakNaturalBrowserTts(res.data.interviewer_turn.text);
        }
      } finally {
        setSendingTurn(false);
      }
    },
    [
      id,
      isFreeDiagnostic,
      persistTurnToServer,
      sendingTurn,
      speakNaturalBrowserTts,
      stopMicMonitor,
      stopSpeechRecognition,
      typedInput,
    ]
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
    endingRef.current = true;
    setEnding(true);
    void releaseWakeLock();
    liveClientRef.current?.disconnect();
    stopMicMonitor();
    stopSpeechRecognition();
    camStreamRef.current?.getTracks().forEach((t) => t.stop());
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    const endPayload = JSON.stringify({
      duration_seconds: Math.max(elapsedRef.current, 15),
      reason: "completed",
    });

    try {
      await apiFetch(`/interviews/${id}/end`, {
        method: "POST",
        body: endPayload,
      });
      router.push(`/dashboard/reports/${id}`);
    } catch {
      try {
        await apiFetch(`/interviews/${id}/end`, {
          method: "POST",
          body: endPayload,
        });
        router.push(`/dashboard/reports/${id}`);
      } catch {
        if (transcript.length > 0) {
          router.push(`/dashboard/reports/${id}`);
        } else {
          setEnding(false);
        }
      }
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

  const totalLimitSec = isFreeDiagnostic
    ? 180
    : (session?.target_duration_minutes || 10) * 60;
  const formatClock = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const adminSetupUrl = `${API_BASE_URL}/admin/gemini-setup`;
  const persona = getInterviewerPersona(session?.voice_name, session?.category?.slug);
  const latestAiLine =
    [...transcript].reverse().find((t) => t.speaker === "interviewer")?.text || "";

  const handleHelpMeCoach = async () => {
    if (helpCooldown || connStatus !== "connected") return;
    setHelpCooldown(true);
    setCoachingActive(true);
    setTimeout(() => setHelpCooldown(false), 4500);
    setTimeout(() => setCoachingActive(false), 16000);

    const langObj = LIVE_SWITCH_LANGUAGES.find((l) => l.code === (session?.language || "en"));
    const langLabel = langObj?.label || "English";

    if (connModeRef.current === "gemini_live" && liveClientRef.current) {
      // Interrupt any active speech so coach guidance begins immediately
      liveClientRef.current.clearAudioPlaybackQueue();
      setAiSpeaking(false);
      setAiLevel(0);

      const questionContext = latestAiLine
        ? ` on your current question ("${latestAiLine.slice(0, 180)}")`
        : "";

      liveClientRef.current.sendRealtimeText(
        `[HELP_ME_COACH]: The applicant tapped Help Me and needs brief live coaching in ${langLabel}${questionContext}. Step into Coach Mode for ONE concise 15-20 second spoken turn in ${langLabel}: (1) explain in 1 short sentence what the visa officer is checking here, (2) give a clear 2-sentence answer framework using only their saved applicant profile facts (never invent fake facts), and (3) say "Now go ahead and answer that question in your own words" and immediately return to your professional Consular Officer persona.`
      );

      void persistTurnToServer(
        "system",
        "[HELP_ME_COACH] Candidate requested live coaching on current question"
      );
      return;
    }

    // Simulator mode live coaching fallback
    stopSpeechRecognition();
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
          text: "[HELP_ME_COACH]",
          request_simulated_reply: true,
        }),
      });

      setTranscript((prev) => [
        ...prev,
        {
          id: String(res.data.interviewer_turn.id),
          speaker: "interviewer",
          text: res.data.interviewer_turn.text,
          hint: res.data.hint,
        },
      ]);
      setLiveHint(res.data.hint || null);
      speakNaturalBrowserTts(res.data.interviewer_turn.text);
    } catch {
      setCoachingActive(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FBFF] text-slate-900">
      {connectingCall && (
        <WorkspaceLoader overlay label="Connecting microphone &amp; AI officer..." />
      )}
      {ending && (
        <WorkspaceLoader
          overlay
          label="Finishing interview &amp; generating your feedback report..."
        />
      )}

      {/* Clean Single-Row Top Bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between gap-2.5 border-b border-[#DCE8F8] bg-white/95 px-4 py-2.5 backdrop-blur sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          {!callStarted && (
            <Link
              href="/dashboard"
              aria-label="Back to dashboard"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
          )}
          <h1 className="truncate text-sm font-extrabold text-[#0F172A] sm:text-base">
            {session?.title || "Visa Interview"}
          </h1>
          {isFreeDiagnostic && (
            <span className="hidden shrink-0 items-center rounded-full bg-[#F0FDFA] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0F766E] ring-1 ring-[#99F6E4] md:inline-flex">
              Free 3-Min Diagnostic (Max 180s / 4 Exchanges)
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {languageBadge && (
            <span className="hidden items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200 sm:inline-flex">
              {languageBadge}
            </span>
          )}

          <LanguageFlagSelect
            compact
            value={session?.language || "en"}
            options={LIVE_SWITCH_LANGUAGES}
            onChange={handleLiveLanguageChange}
            ariaLabel="Switch interview language"
          />

          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0F172A] px-2.5 py-1 font-mono text-xs font-bold text-white">
            <Wifi
              className={`h-3 w-3 ${
                connStatus === "connected"
                  ? "text-emerald-400"
                  : connStatus === "error"
                  ? "text-red-400"
                  : "text-amber-300"
              }`}
            />
            <span>
              {formatClock(elapsedSeconds)} / {formatClock(totalLimitSec)}
            </span>
          </div>
        </div>
      </header>

      {/* Admin notice only if Gemini Live key is completely unconfigured */}
      {geminiConfiguredOnServer === false && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-200 bg-blue-50/80 px-4 py-2 text-xs text-blue-950 sm:px-6">
          <div className="flex items-center gap-2">
            <KeyRound className="h-3.5 w-3.5 shrink-0 text-blue-600" />
            <span>Running local voice simulator (AI Studio key not set).</span>
          </div>
          <a
            href={adminSetupUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-bold text-blue-700 hover:underline"
          >
            Admin Setup <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      )}

      {goAwayWarning && (
        <div className="flex items-center justify-center gap-2 bg-amber-50 px-4 py-1.5 text-xs font-medium text-amber-900">
          <AlertTriangle className="h-3.5 w-3.5" />
          {goAwayWarning}
        </div>
      )}

      {timeCompleteNotice && !outOfCreditsNotice && (
        <div className="flex flex-wrap items-center justify-center gap-3 border-b border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-900">
          <span>{timeCompleteNotice}</span>
          <button
            type="button"
            onClick={handleEndInterview}
            className="inline-flex items-center gap-1 rounded-full bg-emerald-700 px-3.5 py-1 font-bold text-white hover:bg-emerald-800"
          >
            End &amp; View Score
          </button>
        </div>
      )}

      {outOfCreditsNotice && (
        <div className="border-b border-amber-300 bg-amber-50 px-4 py-3.5 sm:px-6">
          <div className="mx-auto flex max-w-3xl flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-start gap-2.5 text-xs text-amber-950 sm:text-sm">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div>
                <p className="font-extrabold text-[#0F172A]">
                  Out of Interview Credits — Buy Credits &amp; Join Again
                </p>
                <p className="mt-0.5 text-xs leading-5 text-amber-900">
                  {outOfCreditsNotice.written}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => speakSystemVoiceAlert(outOfCreditsNotice.spoken)}
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-white px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100"
              >
                <Volume2 className="h-3.5 w-3.5" />
                Hear Notice
              </button>
              <Link
                href="/dashboard/billing"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-1.5 text-xs font-extrabold text-white shadow-xs hover:bg-[#1D4ED8]"
              >
                <CreditCard className="h-3.5 w-3.5" />
                Buy Credits &amp; Join Again
              </Link>
              {transcript.length > 0 && (
                <button
                  type="button"
                  onClick={handleEndInterview}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Save &amp; Score So Far
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {connStatus === "error" && !outOfCreditsNotice && (
        <div className="flex flex-wrap items-center justify-center gap-3 bg-red-50 px-4 py-2.5 text-xs text-red-800">
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => connectLive(resumeHandleRef.current, true)}
            className="inline-flex items-center gap-1 rounded-full bg-red-600 px-3 py-1 font-semibold text-white"
          >
            <RefreshCw className="h-3 w-3" /> Retry
          </button>
        </div>
      )}

      {/* Pre-Start Screen: Clean, Minimal Officer Card + Fixed Bottom Start CTA */}
      {!callStarted ? (
        <>
          <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-4 pt-8 pb-28">
            <div className="w-full rounded-3xl border border-[#DCE8F8] bg-white p-6 text-center shadow-[0_14px_34px_-16px_rgba(37,99,235,0.16)] sm:p-8">
              <div className="mx-auto h-28 w-28 overflow-hidden rounded-3xl border-2 border-[#DBEAFE] bg-slate-100 shadow-sm">
                {persona.imageSrc ? (
                  <img
                    src={persona.imageSrc}
                    alt={persona.name}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-600 to-slate-900 text-2xl font-bold text-white">
                    {persona.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                )}
              </div>

              <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#F0FDFA] px-3 py-1 text-[11px] font-bold text-[#0D9488] ring-1 ring-[#99F6E4]">
                <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
                {isFreeDiagnostic
                  ? "Free Diagnostic Ready • 3 min (180s) / 4 Exchanges"
                  : `Officer Ready • ${session?.target_duration_minutes || 10} min`}
              </div>

              <h2 className="mt-2.5 text-xl font-extrabold text-[#0F172A]">{persona.name}</h2>
              <p className="text-xs font-semibold text-[#64748B]">{persona.roleTitle}</p>

              <p className="mt-3 text-xs leading-5 text-slate-500">
                Tap start below to allow microphone access. Your officer will ask if you are ready
                before beginning Question 1.
              </p>

              {micError && (
                <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-left text-xs text-red-800">
                  <p className="font-semibold">{micError}</p>
                  <button
                    type="button"
                    onClick={() => connectLive(null, true)}
                    className="mt-2 font-bold text-[#2563EB] underline"
                  >
                    Continue with keyboard answers instead &rarr;
                  </button>
                </div>
              )}
            </div>
          </main>

          {/* Fixed Bottom Connect Mic & Start CTA */}
          <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DCE8F8] bg-white/98 px-4 pt-3 pb-[calc(env(safe-area-inset-bottom,0px)+12px)] shadow-[0_-10px_28px_-12px_rgba(15,23,42,0.16)] backdrop-blur-md">
            <div className="mx-auto max-w-md">
              <button
                type="button"
                disabled={connectingCall}
                onClick={() => connectLive(null)}
                className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#1E40AF] px-5 text-xs font-extrabold text-white shadow-[0_12px_28px_-8px_rgba(37,99,235,0.55)] transition hover:brightness-105 active:scale-[0.98] disabled:opacity-60 sm:text-sm"
              >
                <Mic className="h-4 w-4 shrink-0" />
                <span>Connect Mic &amp; Start Live Voice Interview</span>
              </button>
            </div>
          </div>
        </>
      ) : (
        /* Active Live Call Stage: Distraction-Free Portrait + Optional Captions Toggle + Fixed Bottom End Button */
        <>
          <main
            className={`mx-auto flex w-full flex-1 flex-col justify-center gap-4 px-4 pt-4 pb-24 sm:pt-6 ${
              showCaptions ? "max-w-5xl lg:grid lg:grid-cols-12 lg:items-start" : "max-w-xl"
            }`}
          >
            {/* Officer Video Stage */}
            <div
              className={`flex flex-col gap-3.5 rounded-3xl border border-[#DCE8F8] bg-white p-3.5 shadow-xs sm:p-4 ${
                showCaptions ? "lg:col-span-7" : "w-full"
              }`}
            >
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
                interimSpeech={showCaptions ? interimSpeech : undefined}
                latestAiLine={showCaptions ? latestAiLine : undefined}
              />

              {coachingActive && (
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-2.5 text-xs font-semibold text-[#0F766E]">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                    <span>
                      <strong>AI Coach:</strong> Listen to how to structure your answer, then reply
                      in your own words.
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setCoachingActive(false)}
                    aria-label="Dismiss coach banner"
                    className="shrink-0 text-[#0F766E]/70 hover:text-[#0F766E]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {liveHint && (session?.mode?.allows_hints || coachingActive) && (
                <div className="rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs text-blue-900">
                  {liveHint}
                </div>
              )}

              {/* Minimal Call Control Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {connMode === "simulator" && (
                  <button
                    type="button"
                    onClick={() =>
                      listeningSpeech ? stopSpeechRecognition() : startHandsFreeRecognition()
                    }
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold shadow-2xs transition ${
                      listeningSpeech
                        ? "bg-emerald-600 text-white"
                        : "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                    }`}
                  >
                    <Mic className="h-3.5 w-3.5" />
                    {listeningSpeech ? "Listening..." : "Speak"}
                  </button>
                )}

                <button
                  type="button"
                  onClick={toggleMute}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                    muted
                      ? "bg-red-100 text-red-700 ring-1 ring-red-200"
                      : "bg-[#0F172A] text-white hover:bg-slate-800"
                  }`}
                >
                  {muted ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                  {muted ? "Unmute" : "Mic Live"}
                </button>

                <button
                  type="button"
                  disabled={helpCooldown || connStatus !== "connected"}
                  onClick={handleHelpMeCoach}
                  title="Ask the AI coach how to structure your answer to this question"
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-extrabold transition disabled:cursor-not-allowed disabled:opacity-55 ${
                    coachingActive
                      ? "border-[#0D9488] bg-[#0D9488] text-white shadow-xs"
                      : "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E] hover:border-[#0D9488] hover:bg-[#CCFBF1]/70"
                  }`}
                >
                  <LifeBuoy className="h-3.5 w-3.5" />
                  <span>{helpCooldown ? "Coaching..." : "Help Me"}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleCamera}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                    cameraOn
                      ? "border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {cameraOn ? <CameraOff className="h-3.5 w-3.5" /> : <Camera className="h-3.5 w-3.5" />}
                  {cameraOn ? "Hide Cam" : "Camera"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowCaptions((v) => !v)}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                    showCaptions
                      ? "border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Captions className="h-3.5 w-3.5" />
                  {showCaptions ? "Hide Captions" : "Show Captions"}
                </button>

                {(connStatus === "closed" || connStatus === "error") && (
                  <button
                    type="button"
                    onClick={() => connectLive(resumeHandleRef.current, true)}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-800"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Reconnect
                  </button>
                )}
              </div>
            </div>

            {/* Collapsible Captions & Text Drawer (Hidden by default to eliminate distraction) */}
            {showCaptions && (
              <div className="flex flex-col rounded-3xl border border-[#DCE8F8] bg-white shadow-xs lg:col-span-5">
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                  <h2 className="text-xs font-extrabold uppercase tracking-wide text-slate-700">
                    Live Captions
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowCaptions(false)}
                    aria-label="Hide captions"
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                  >
                    <X className="h-3.5 w-3.5" />
                    Hide
                  </button>
                </div>

                <div className="flex-1 space-y-2.5 overflow-y-auto p-4" style={{ maxHeight: "38vh" }}>
                  {transcript.length === 0 ? (
                    <div className="py-8 text-center text-xs text-slate-400">
                      Listening for live speech...
                    </div>
                  ) : (
                    transcript.map((item) => (
                      <div
                        key={item.id}
                        className={`rounded-2xl px-3.5 py-2.5 text-xs leading-5 sm:text-sm ${
                          item.speaker === "interviewer"
                            ? "mr-4 border border-slate-200 bg-slate-50 text-slate-800"
                            : "ml-4 border border-blue-100 bg-blue-50/70 text-slate-900"
                        }`}
                      >
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {item.speaker === "interviewer" ? persona.name : "You"}
                        </div>
                        <p className="mt-0.5">{item.text}</p>
                      </div>
                    ))
                  )}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendCandidateResponse();
                  }}
                  className="flex items-center gap-2 border-t border-slate-100 p-3"
                >
                  <input
                    type="text"
                    value={typedInput}
                    onChange={(e) => setTypedInput(e.target.value)}
                    placeholder="Or type a reply..."
                    className="flex-1 rounded-full border border-slate-300 px-3.5 py-2 text-xs outline-none focus:border-[#2563EB] sm:text-sm"
                  />
                  <button
                    type="submit"
                    disabled={sendingTurn || !typedInput.trim()}
                    className="inline-flex items-center gap-1 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8] disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send
                  </button>
                </form>
              </div>
            )}
          </main>

          {/* Fixed Bottom End Interview Bar */}
          <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DCE8F8] bg-white/98 px-4 pt-3 pb-[calc(env(safe-area-inset-bottom,0px)+12px)] shadow-[0_-10px_28px_-12px_rgba(15,23,42,0.16)] backdrop-blur-md">
            <div className="mx-auto max-w-md">
              <button
                type="button"
                disabled={ending}
                onClick={handleEndInterview}
                className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-red-600 px-6 text-sm font-extrabold text-white shadow-[0_10px_24px_-8px_rgba(220,38,38,0.5)] transition hover:bg-red-700 active:scale-[0.98] disabled:opacity-60"
              >
                <PhoneOff className="h-4 w-4" />
                <span>{ending ? "Generating Report..." : "End Interview"}</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
