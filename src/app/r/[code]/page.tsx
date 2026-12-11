import type { Metadata } from "next";
import { ReferralLandingClient } from "@/components/referrals/ReferralLandingClient";
import { SITE_URL } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const cleanCode = decodeURIComponent(code || "")
    .trim()
    .toUpperCase();
  const pageUrl = `${SITE_URL}/r/${encodeURIComponent(cleanCode)}`;
  const ogTitle = "VisaPrepAI — AI Visa Interview Preparation";
  const ogDesc =
    "Practice real US B1/B2, F-1 Student, UK, Canada, Australia, and Schengen visa interviews with AI-powered mock calls, realistic follow-ups, and personalized feedback.";
  const ogImage = `${SITE_URL}/og-image-v2.webp`;

  return {
    title: "You're Invited — AI Visa Interview Preparation",
    description: ogDesc,
    alternates: { canonical: pageUrl },
    robots: {
      index: false,
      follow: false,
      googleBot: { index: false, follow: false },
    },
    openGraph: {
      type: "website",
      siteName: "VisaPrepAI",
      url: pageUrl,
      title: ogTitle,
      description: ogDesc,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          type: "image/webp",
          alt: "VisaPrepAI — Practice Your Visa Interview with AI for Visa, Student, Work & Tourist Visas",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDesc,
      images: [ogImage],
    },
  };
}

export default async function ReferralInvitePage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  return <ReferralLandingClient rawCode={code} />;
}
