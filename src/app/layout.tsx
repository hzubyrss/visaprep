import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { CurrencyProvider } from "@/lib/currency-context";
import { SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "VisaPrep",
  url: SITE_URL,
  email: SUPPORT_EMAIL,
  description:
    "Independent AI voice interview simulator for international visa interviews, job hiring panels, and university admissions readiness.",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: SUPPORT_EMAIL,
  },
};

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "VisaPrep",
  url: SITE_URL,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "VisaPrepAI — Practice Your Visa Interview with AI Confidence",
    template: "%s | VisaPrep",
  },
  description:
    "Rehearse realistic US B1/B2, F-1 Student, Work, Tourist, UK, Canada & Schengen visa interviews with an AI Consular Officer. Get instant structured feedback, follow-up drills & readiness scores.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.webp", type: "image/webp" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "VisaPrepAI",
    url: "https://visaprepai.com/",
    title: "VisaPrepAI — AI Visa Interview Preparation",
    description:
      "Practice visa interviews with AI-powered mock interviews, realistic questions, and personalized feedback.",
    images: [
      {
        url: "https://visaprepai.com/og-image-v2.webp",
        width: 1200,
        height: 630,
        type: "image/webp",
        alt: "VisaPrepAI — Practice Your Visa Interview with AI for Visa, Student, Work & Tourist Visas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VisaPrepAI — AI Visa Interview Preparation",
    description:
      "Practice visa interviews with AI-powered mock interviews, realistic questions, and personalized feedback.",
    images: ["https://visaprepai.com/og-image-v2.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0F172A]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }}
        />
        <AuthProvider>
          <CurrencyProvider>{children}</CurrencyProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
