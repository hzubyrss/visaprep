import type { Metadata } from "next";
import { AffiliateDashboardView } from "@/components/affiliate/AffiliateDashboardView";
import { VISAPREP_AFFILIATE_THEME } from "@/lib/affiliate-client";

export const metadata: Metadata = {
  title: "Partner Dashboard | VisaPrepAI Affiliate Program",
  robots: { index: false, follow: false },
};

export default function VisaPrepAffiliateDashboardPage() {
  return <AffiliateDashboardView theme={VISAPREP_AFFILIATE_THEME} />;
}
