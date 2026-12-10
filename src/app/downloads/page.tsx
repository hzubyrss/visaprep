import type { Metadata } from "next";
import { DownloadsClient } from "@/components/DownloadsClient";

export const metadata: Metadata = {
  title: "Download VisaPrep Android App (APK v1.6.0)",
  description:
    "Install VisaPrep for Android to rehearse US B1/B2, F-1, UK, Canada visa, career, and academic voice interviews with synchronized credits and readiness reports.",
  alternates: { canonical: "/downloads" },
};

export default function DownloadsPage() {
  return <DownloadsClient />;
}
