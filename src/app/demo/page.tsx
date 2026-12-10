import type { Metadata } from "next";
import { DemoClient } from "@/components/DemoClient";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Interactive AI Interview Demo & Video Walkthroughs",
  description:
    "Try an interactive VisaPrep sample interview in your browser and watch recorded US B1/B2 visa and job hiring interview walkthroughs.",
  alternates: { canonical: "/demo" },
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Interactive Demo", item: `${SITE_URL}/demo` },
  ],
};

export default function DemoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <DemoClient />
    </>
  );
}
