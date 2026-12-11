"use client";

import { GoogleGenAI, Modality, type LiveServerMessage, type Session } from "@google/genai";

/**
 * Gemini 3.8 Live Bidirectional Voice Client (Official @google/genai SDK)
 *
 * - Authenticates with short-lived server-minted ephemeral tokens (v1beta)
 *   so the permanent Google AI Studio API key NEVER touches browser JS.
 * - Captures continuous microphone audio (with device selection + echo cancellation),
 *   downsamples to 16kHz 16-bit mono PCM (`audio/pcm;rate=16000`), and streams via `sendRealtimeInput`.
 * - Plays Gemini 3.8 Live's 24kHz native human audio smoothly through an unlocked Web Audio queue.
 * - Immediately clears playback buffer on `serverContent.interrupted` (natural barge-in).
 * - Reports `inputTranscription`, `outputTranscription`, `sessionResumptionUpdate`, and `goAway`.
 */

export interface GeminiLiveCallbacks {
  onStatusChange: (
    status: "connecting" | "connected" | "reconnecting" | "closed" | "error",
    detail?: string
  ) => void;
  onInputTranscript: (text: string) => void;
  onOutputTranscript: (text: string) => void;
  onTurnComplete: () => void;
  onInterrupted: () => void;
  onResumptionHandle: (handle: string) => void;
  onGoAway: (timeLeft: string) => void;
  onMicLevel: (level: number) => void;
  onAiSpeakingChange: (speaking: boolean, level: number) => void;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToInt16Array(base64: string): Int16Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Int16Array(bytes.buffer);
}

function downsampleTo16kPcm(float32: Float32Array, inputSampleRate: number): Int16Array {
  const targetRate = 16000;
  if (inputSampleRate === targetRate) {
    const out = new Int16Array(float32.length);
    for (let i = 0; i < float32.length; i++) {
      const s = Math.max(-1, Math.min(1, float32[i]));
      out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }
    return out;
  }

  const ratio = inputSampleRate / targetRate;
  const newLength = Math.floor(float32.length / ratio);
  const result = new Int16Array(newLength);
  for (let i = 0; i < newLength; i++) {
    const start = Math.floor(i * ratio);
    const end = Math.min(Math.floor((i + 1) * ratio), float32.length);
    let sum = 0;
    let count = 0;
    for (let j = start; j < end; j++) {
      sum += float32[j];
      count++;
    }
    const sample = count > 0 ? sum / count : 0;
    const clamped = Math.max(-1, Math.min(1, sample));
    result[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
  }
  return result;
}

export class GeminiLiveAudioClient {
  private session: Session | null = null;
  private inputAudioCtx: AudioContext | null = null;
  private outputAudioCtx: AudioContext | null = null;
  private outputAnalyser: AnalyserNode | null = null;
  private outputMeterRaf: number | null = null;
  private mediaStream: MediaStream | null = null;
  private processorNode: ScriptProcessorNode | null = null;
  private activeSources: AudioBufferSourceNode[] = [];
  private nextPlaybackTime = 0;
  private playbackRate = 1.0;
  private pauseMicWhileAiSpeaks = false;
  private isMuted = false;
  private callbacks: GeminiLiveCallbacks;

  constructor(callbacks: GeminiLiveCallbacks) {
    this.callbacks = callbacks;
  }

  async connect(options: {
    ephemeralToken: string;
    model: string;
    deviceId?: string | null;
    existingStream?: MediaStream | null;
    unlockedOutputCtx?: AudioContext | null;
    initialTextPrompt?: string | null;
    playbackRate?: number;
    pauseMicWhileAiSpeaks?: boolean;
  }): Promise<void> {
    this.playbackRate = options.playbackRate ?? 1.0;
    this.pauseMicWhileAiSpeaks = options.pauseMicWhileAiSpeaks ?? false;
    this.callbacks.onStatusChange("connecting", "Connecting to Gemini Live voice...");

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

    this.outputAudioCtx = options.unlockedOutputCtx || new AudioCtx({ sampleRate: 24000 });
    if (this.outputAudioCtx.state === "suspended") {
      await this.outputAudioCtx.resume();
    }

    // Route all Gemini 24kHz voice output through a real-time AnalyserNode for 60fps avatar reactivity
    this.outputAnalyser = this.outputAudioCtx.createAnalyser();
    this.outputAnalyser.fftSize = 256;
    this.outputAnalyser.smoothingTimeConstant = 0.65;
    this.outputAnalyser.connect(this.outputAudioCtx.destination);
    this.startOutputMeterLoop();

    // Acquire microphone BEFORE opening socket so audio starts instantaneously on setupComplete
    await this.prepareMicrophone(options.deviceId, options.existingStream);

    const ai = new GoogleGenAI({
      apiKey: options.ephemeralToken,
      httpOptions: { apiVersion: "v1beta" },
    });

    this.session = await ai.live.connect({
      model: options.model,
      config: {
        responseModalities: [Modality.AUDIO],
      },
      callbacks: {
        onopen: () => {
          this.callbacks.onStatusChange("connected", `Live Voice Active • ${options.model}`);
        },
        onmessage: (msg: LiveServerMessage) => {
          this.handleServerMessage(msg);
        },
        onerror: (err: ErrorEvent) => {
          this.callbacks.onStatusChange(
            "error",
            err.message || "Gemini Live audio WebSocket encountered an error."
          );
        },
        onclose: (ev: CloseEvent) => {
          this.stopMicrophone();
          this.callbacks.onStatusChange("closed", ev.reason || "Live voice session closed");
        },
      },
    });

    this.startStreamingCapturedMic();

    // Send optional opening text prompt (omitted for audio-only models like gemini-3.5-live-translate-preview)
    const openingText =
      options.initialTextPrompt === undefined
        ? "Please greet me briefly using a polite time-of-day greeting (never Assalamu Alaikum) and ask if I am ready to begin the interview. Wait for my confirmation before asking the first interview question."
        : options.initialTextPrompt;

    if (openingText) {
      this.session.sendRealtimeInput({
        text: openingText,
      });
    }
  }

  private handleServerMessage(msg: LiveServerMessage): void {
    if (msg.sessionResumptionUpdate?.resumable && msg.sessionResumptionUpdate?.newHandle) {
      this.callbacks.onResumptionHandle(msg.sessionResumptionUpdate.newHandle);
    }

    if (msg.goAway) {
      this.callbacks.onGoAway(msg.goAway.timeLeft || "soon");
    }

    const sc = msg.serverContent;
    if (!sc) return;

    if (sc.interrupted === true) {
      this.clearAudioPlaybackQueue();
      this.callbacks.onInterrupted();
    }

    // Process ALL parts in each server event per Gemini Live API guidelines
    if (sc.modelTurn?.parts) {
      for (const part of sc.modelTurn.parts) {
        if (part.inlineData?.data) {
          this.enqueuePcm24kAudio(part.inlineData.data);
        }
      }
    }

    if (sc.inputTranscription?.text) {
      this.callbacks.onInputTranscript(sc.inputTranscription.text);
    }

    if (sc.outputTranscription?.text) {
      this.callbacks.onOutputTranscript(sc.outputTranscription.text);
    }

    if (sc.turnComplete === true) {
      this.callbacks.onTurnComplete();
    }
  }

  private async prepareMicrophone(
    deviceId?: string | null,
    existingStream?: MediaStream | null
  ): Promise<void> {
    if (existingStream && existingStream.active) {
      this.mediaStream = existingStream;
      return;
    }

    if (typeof window !== "undefined" && !window.isSecureContext) {
      throw new Error(
        "Microphone access requires a secure HTTPS connection (or localhost during testing)."
      );
    }

    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      throw new Error(
        "Microphone capture is not supported in this browser. Please try a recent version of Chrome, Edge, or Safari."
      );
    }

    const baseConstraints: MediaTrackConstraints = {
      channelCount: 1,
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    };

    try {
      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          ...(deviceId ? { deviceId: { exact: deviceId } } : {}),
          ...baseConstraints,
        },
      });
    } catch (err) {
      const domName = err instanceof DOMException ? err.name : (err as { name?: string })?.name;
      if (domName === "OverconstrainedError" && deviceId) {
        try {
          this.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: baseConstraints });
          return;
        } catch {
          // Fall through to structured error mapping below
        }
      }
      if (domName === "NotAllowedError" || domName === "PermissionDeniedError" || domName === "SecurityError") {
        throw new Error(
          "Microphone permission was denied. Allow microphone access in your browser site settings and retry."
        );
      }
      if (domName === "NotFoundError" || domName === "DevicesNotFoundError") {
        throw new Error(
          "No working microphone was detected. Connect a microphone or headset and try again."
        );
      }
      if (domName === "NotReadableError" || domName === "TrackStartError") {
        throw new Error(
          "Your microphone is currently busy in another application. Close other calling/recording apps and retry."
        );
      }
      throw new Error("Could not access your microphone. Check device permissions and try again.");
    }
  }

  private startStreamingCapturedMic(): void {
    if (!this.mediaStream) return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.inputAudioCtx = new AudioCtx();
    const source = this.inputAudioCtx.createMediaStreamSource(this.mediaStream);
    // 2048 samples (~42ms at 48kHz) cuts streaming capture latency in half vs 4096
    this.processorNode = this.inputAudioCtx.createScriptProcessor(2048, 1, 1);

    this.processorNode.onaudioprocess = (event) => {
      if (
        this.isMuted ||
        !this.session ||
        (this.pauseMicWhileAiSpeaks && this.activeSources.length > 0)
      ) {
        this.callbacks.onMicLevel(0);
        return;
      }

      const inputData = event.inputBuffer.getChannelData(0);
      let sumSquares = 0;
      for (let i = 0; i < inputData.length; i++) {
        sumSquares += inputData[i] * inputData[i];
      }
      const rms = Math.sqrt(sumSquares / inputData.length);
      this.callbacks.onMicLevel(Math.min(1, rms * 6));

      const pcm16 = downsampleTo16kPcm(inputData, this.inputAudioCtx?.sampleRate || 48000);
      const base64 = arrayBufferToBase64(pcm16.buffer as ArrayBuffer);

      try {
        this.session.sendRealtimeInput({
          audio: {
            data: base64,
            mimeType: "audio/pcm;rate=16000",
          },
        });
      } catch {
        // Socket closing
      }
    };

    source.connect(this.processorNode);
    this.processorNode.connect(this.inputAudioCtx.destination);
  }

  private startOutputMeterLoop(): void {
    if (this.outputMeterRaf) {
      cancelAnimationFrame(this.outputMeterRaf);
      this.outputMeterRaf = null;
    }
    const analyser = this.outputAnalyser;
    if (!analyser) return;

    const data = new Uint8Array(analyser.frequencyBinCount);
    const loop = () => {
      if (!this.outputAnalyser) return;
      if (this.activeSources.length > 0) {
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          const v = (data[i] - 128) / 128;
          sum += v * v;
        }
        const rms = Math.sqrt(sum / data.length);
        const level = Math.min(1, rms * 5.2);
        this.callbacks.onAiSpeakingChange(true, level);
      } else {
        this.callbacks.onAiSpeakingChange(false, 0);
      }
      this.outputMeterRaf = requestAnimationFrame(loop);
    };
    this.outputMeterRaf = requestAnimationFrame(loop);
  }

  private enqueuePcm24kAudio(base64Pcm: string): void {
    if (!this.outputAudioCtx) return;
    if (this.outputAudioCtx.state === "suspended") {
      this.outputAudioCtx.resume().catch(() => {});
    }

    const int16 = base64ToInt16Array(base64Pcm);
    const float32 = new Float32Array(int16.length);
    for (let i = 0; i < int16.length; i++) {
      float32[i] = int16[i] / 32768;
    }

    const audioBuffer = this.outputAudioCtx.createBuffer(1, float32.length, 24000);
    audioBuffer.copyToChannel(float32, 0);

    const source = this.outputAudioCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.playbackRate.value = this.playbackRate;
    source.connect(this.outputAnalyser || this.outputAudioCtx.destination);

    const now = this.outputAudioCtx.currentTime;
    const startAt = Math.max(now + 0.005, this.nextPlaybackTime);
    this.nextPlaybackTime = startAt + audioBuffer.duration / this.playbackRate;

    this.activeSources.push(source);

    source.onended = () => {
      this.activeSources = this.activeSources.filter((s) => s !== source);
      if (this.activeSources.length === 0) {
        this.callbacks.onAiSpeakingChange(false, 0);
      }
    };

    source.start(startAt);
  }

  clearAudioPlaybackQueue(): void {
    for (const source of this.activeSources) {
      try {
        source.stop();
      } catch {
        // Already stopped
      }
    }
    this.activeSources = [];
    this.nextPlaybackTime = 0;
    this.callbacks.onAiSpeakingChange(false, 0);
  }

  setPlaybackRate(rate: number): void {
    this.playbackRate = Math.max(0.5, Math.min(2.0, rate));
  }

  flushTurn(): void {
    if (this.session) {
      try {
        this.session.sendRealtimeInput({ audioStreamEnd: true });
      } catch {
        // Ignore
      }
    }
  }

  setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (muted && this.session) {
      try {
        this.session.sendRealtimeInput({ audioStreamEnd: true });
      } catch {
        // Ignore
      }
    }
  }

  sendRealtimeText(text: string): void {
    if (this.session) {
      this.session.sendRealtimeInput({ text });
    }
  }

  private stopMicrophone(): void {
    this.processorNode?.disconnect();
    this.processorNode = null;
    this.mediaStream?.getTracks().forEach((t) => t.stop());
    this.mediaStream = null;
    if (this.inputAudioCtx && this.inputAudioCtx.state !== "closed") {
      this.inputAudioCtx.close().catch(() => {});
    }
    this.inputAudioCtx = null;
  }

  disconnect(): void {
    if (this.outputMeterRaf) {
      cancelAnimationFrame(this.outputMeterRaf);
      this.outputMeterRaf = null;
    }
    this.outputAnalyser?.disconnect();
    this.outputAnalyser = null;
    this.clearAudioPlaybackQueue();
    this.stopMicrophone();
    try {
      this.session?.close();
    } catch {
      // Ignore
    }
    this.session = null;
    if (this.outputAudioCtx && this.outputAudioCtx.state !== "closed") {
      this.outputAudioCtx.close().catch(() => {});
    }
    this.outputAudioCtx = null;
  }
}
