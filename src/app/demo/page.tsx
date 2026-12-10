import type { Metadata } from "next";
import { DemoClient } from "@/components/DemoClient";

export const metadata: Metadata = {
  title: "Interactive AI Interview Demo & Video Walkthroughs",
  description:
    "Try an interactive VisaPrep sample interview in your browser and watch recorded US B1/B2 visa and job hiring interview walkthroughs.",
  alternates: { canonical: "/demo" },
};

export default function DemoPage() {
  return <DemoClient />;
}
