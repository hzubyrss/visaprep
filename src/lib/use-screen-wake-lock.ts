"use client";

import { useCallback, useEffect, useRef } from "react";

interface WakeLockSentinelLike {
  released: boolean;
  release: () => Promise<void>;
  addEventListener?: (type: "release", listener: () => void) => void;
}

interface NavigatorWithWakeLock {
  wakeLock?: {
    request: (type: "screen") => Promise<WakeLockSentinelLike>;
  };
}

/**
 * Keeps mobile & tablet screens awake during hands-free live voice interviews
 * so the device never dims or locks while the user is speaking without touching the screen.
 *
 * Uses the native W3C Screen Wake Lock API (Android Chrome, iOS Safari 16.4+, Edge, TWA)
 * with automatic re-acquisition on tab visibility restore, plus a lightweight
 * canvas-stream `<video playsInline>` fallback for older mobile browsers.
 */
export function useScreenWakeLock(active: boolean) {
  const sentinelRef = useRef<WakeLockSentinelLike | null>(null);
  const fallbackVideoRef = useRef<HTMLVideoElement | null>(null);
  const fallbackCanvasTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const stopFallbackVideo = useCallback(() => {
    if (fallbackCanvasTimerRef.current) {
      clearInterval(fallbackCanvasTimerRef.current);
      fallbackCanvasTimerRef.current = null;
    }
    const video = fallbackVideoRef.current;
    if (video) {
      try {
        video.pause();
        const stream = video.srcObject as MediaStream | null;
        stream?.getTracks().forEach((t) => t.stop());
        video.srcObject = null;
        video.remove();
      } catch {
        // Ignore cleanup errors
      }
      fallbackVideoRef.current = null;
    }
  }, []);

  const startFallbackVideo = useCallback(() => {
    if (typeof document === "undefined" || fallbackVideoRef.current) return;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 2;
      canvas.height = 2;
      const ctx = canvas.getContext("2d");
      if (!ctx || typeof canvas.captureStream !== "function") return;

      let toggle = false;
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, 2, 2);
      fallbackCanvasTimerRef.current = setInterval(() => {
        toggle = !toggle;
        ctx.fillStyle = toggle ? "#010101" : "#000000";
        ctx.fillRect(0, 0, 2, 2);
      }, 15000);

      const video = document.createElement("video");
      video.setAttribute("playsinline", "true");
      video.setAttribute("webkit-playsinline", "true");
      video.setAttribute("muted", "true");
      video.muted = true;
      video.loop = true;
      video.style.position = "fixed";
      video.style.width = "1px";
      video.style.height = "1px";
      video.style.opacity = "0.001";
      video.style.pointerEvents = "none";
      video.style.bottom = "0";
      video.style.left = "0";
      video.srcObject = canvas.captureStream(1);
      document.body.appendChild(video);
      fallbackVideoRef.current = video;
      void video.play().catch(() => {});
    } catch {
      // Ignore fallback errors
    }
  }, []);

  const acquireWakeLock = useCallback(async () => {
    if (typeof window === "undefined") return;

    const nav = navigator as unknown as NavigatorWithWakeLock;
    if (nav.wakeLock?.request) {
      try {
        if (sentinelRef.current && !sentinelRef.current.released) {
          return;
        }
        const sentinel = await nav.wakeLock.request("screen");
        sentinelRef.current = sentinel;
        sentinel.addEventListener?.("release", () => {
          if (activeRef.current && document.visibilityState === "visible") {
            void nav.wakeLock
              ?.request("screen")
              .then((next) => {
                sentinelRef.current = next;
              })
              .catch(() => {});
          }
        });
        return;
      } catch {
        // Fall through to silent playsInline video fallback
      }
    }

    startFallbackVideo();
  }, [startFallbackVideo]);

  const releaseWakeLock = useCallback(async () => {
    stopFallbackVideo();
    const current = sentinelRef.current;
    sentinelRef.current = null;
    if (current && !current.released) {
      try {
        await current.release();
      } catch {
        // Ignore
      }
    }
  }, [stopFallbackVideo]);

  useEffect(() => {
    if (!active) {
      void releaseWakeLock();
      return;
    }

    void acquireWakeLock();

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === "visible" && activeRef.current) {
        void acquireWakeLock();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityOrFocus);
    window.addEventListener("focus", handleVisibilityOrFocus);
    document.addEventListener("touchstart", handleVisibilityOrFocus, { passive: true });

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
      window.removeEventListener("focus", handleVisibilityOrFocus);
      document.removeEventListener("touchstart", handleVisibilityOrFocus);
    };
  }, [active, acquireWakeLock, releaseWakeLock]);

  useEffect(() => {
    return () => {
      void releaseWakeLock();
    };
  }, [releaseWakeLock]);

  return { acquireWakeLock, releaseWakeLock };
}
