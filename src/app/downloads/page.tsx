import type { Metadata } from "next";
import { DownloadsClient } from "@/components/DownloadsClient";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Download VisaPrep Android App (APK v1.6.0)",
  description:
    "Install VisaPrep for Android to rehearse US B1/B2, F-1, UK, Canada visa, career, and academic voice interviews with synchronized credits and readiness reports.",
  alternates: { canonical: "/downloads" },
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Android App (APK)", item: `${SITE_URL}/downloads` },
  ],
};

const SOFTWARE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "VisaPrep AI Interview",
  operatingSystem: "Android",
  applicationCategory: "EducationalApplication",
  softwareVersion: "1.6.0",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function DownloadsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_SCHEMA) }}
      />
      <DownloadsClient />
    </>
  );
}
