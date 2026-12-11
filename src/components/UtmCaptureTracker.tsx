"use client";

import { useEffect } from "react";
import { captureUtmFromWindow } from "@/lib/utm";

export function UtmCaptureTracker() {
  useEffect(() => {
    captureUtmFromWindow();
  }, []);

  return null;
}
