import type { Metadata } from "next";
import { AffiliateLoginView } from "@/components/affiliate/AffiliateAuthViews";
import { VISAPREP_AFFILIATE_THEME } from "@/lib/affiliate-client";

export const metadata: Metadata = {
  title: "Affiliate Partner Login | VisaPrepAI Partner Portal",
  description: "Sign in to your VisaPrepAI Affiliate Partner web dashboard via 6-digit Email OTP.",
  robots: { index: false, follow: false },
};

export default function VisaPrepAffiliateLoginPage() {
  return <AffiliateLoginView theme={VISAPREP_AFFILIATE_THEME} />;
}
