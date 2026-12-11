import type { Metadata } from "next";
import { DemoClient } from "@/components/DemoClient";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Watch an AI Visa Interview Demo",
  description:
    "Watch subtitled US B1/B2 visa and STAR job interview simulations with full spoken transcripts, rubric scores, and an interactive preview.",
  path: "/demo",
  image: "/hero/practice-us-b1b2.jpg",
  imageAlt: "Simulated US B1/B2 AI visa interview video walkthrough",
});

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Interactive Demo", item: `${SITE_URL}/demo` },
  ],
};

const VIDEO_LIST_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "US B1/B2 Visa Interview AI Simulation Walkthrough",
    description:
      "Recorded sample simulation showing a US B1/B2 visitor visa purpose, employer sponsorship, and home-ties exchange scored 89/100 on VisaPrepAI.",
    thumbnailUrl: [`${SITE_URL}/hero/practice-us-b1b2.jpg`],
    uploadDate: "2026-12-08T00:00:00Z",
    duration: "PT43S",
    contentUrl: `${SITE_URL}/media/demos/visaprep-usa-b1b2-demo.mp4`,
    embedUrl: `${SITE_URL}/demo`,
    transcript:
      'Interviewer: "Good morning. What is the main purpose of your trip to the United States, and who is funding your travel?" Applicant: "Attending a 5-day supply chain conference in Chicago in October, employer-funded with approved leave." Interviewer: "How long have you worked at your current company, and what ties bring you back home?" Applicant: "Senior operations manager for 4 years; family and full-time role at home; returning October 18." Feedback (89/100): Strong consistency and clarity. Educational practice tool, not a visa guarantee.',
  },
  {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Software Engineering STAR Job Interview AI Walkthrough",
    description:
      "Recorded sample hiring-panel interview demonstrating quantified Situation-Task-Action-Result (STAR) storytelling scored 91/100 on VisaPrepAI.",
    thumbnailUrl: [`${SITE_URL}/hero/practice-job-interview.jpg`],
    uploadDate: "2026-12-08T00:00:00Z",
    duration: "PT48S",
    contentUrl: `${SITE_URL}/media/demos/visaprep-job-interview-demo.mp4`,
    embedUrl: `${SITE_URL}/demo`,
    transcript:
      'Maya Chen: "Tell me about a challenging technical project you led and the measurable impact it delivered." Candidate: "Profiled checkout queries, added Redis caching and read replicas — cut latency by 62% at 3x peak load." Maya Chen: "What qualifications make you a strong fit for this senior role, and where do you see your career growing next?" Candidate: "6 years backend and cloud reliability experience; aiming to mentor engineers and scale distributed systems." Evaluation (91/100): Strong STAR metrics; add cross-team rollout detail.',
  },
];

export default function DemoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      {VIDEO_LIST_SCHEMA.map((video) => (
        <script
          key={video.name}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(video) }}
        />
      ))}
      <DemoClient />
    </>
  );
}
