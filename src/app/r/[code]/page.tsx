import type { Metadata } from "next";
import { ReferralLandingClient } from "@/components/referrals/ReferralLandingClient";

export const metadata: Metadata = {
  title: "Referral Invitation",
  robots: { index: false, follow: false },
};

export default async function ReferralInvitePage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  return <ReferralLandingClient rawCode={code} />;
}
