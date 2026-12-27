import type { Metadata } from "next";
import { AffiliateRegisterView } from "@/components/affiliate/AffiliateAuthViews";
import { VISAPREP_AFFILIATE_THEME } from "@/lib/affiliate-client";

export const metadata: Metadata = {
  title: "Apply to Join VisaPrepAI Affiliate Program",
  description:
    "Submit your application to become an official VisaPrepAI Affiliate Partner.",
  robots: { index: false, follow: false },
};

export default function VisaPrepAffiliateRegisterPage() {
  return <AffiliateRegisterView theme={VISAPREP_AFFILIATE_THEME} />;
}
