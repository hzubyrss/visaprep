import type { Metadata } from "next";
import { AffiliateLandingView } from "@/components/affiliate/AffiliateLandingView";
import { VISAPREP_AFFILIATE_THEME } from "@/lib/affiliate-client";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "VisaPrepAI Affiliate Program — Earn 20% Partner Commission",
  description:
    "Partner with VisaPrepAI. Refer US F-1, B1/B2, H-1B, UK, Canada, and Australia visa applicants to our AI Mock Interview Simulator and earn 20% default commission.",
  alternates: {
    canonical: `${SITE_URL}/affiliate`,
  },
};

export default function VisaPrepAffiliatePage() {
  return <AffiliateLandingView theme={VISAPREP_AFFILIATE_THEME} />;
}
