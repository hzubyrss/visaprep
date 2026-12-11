import type { Metadata } from "next";
import { DownloadsClient } from "@/components/DownloadsClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "VisaPrepAI Mobile App Status",
  description:
    "Use VisaPrepAI instantly in any mobile web browser while our Android Google Play Store release completes review.",
  path: "/downloads",
  noIndex: true,
});

export default function DownloadsPage() {
  return <DownloadsClient />;
}
