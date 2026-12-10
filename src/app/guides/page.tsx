import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Interview Preparation Guides — Visa & Career Frameworks",
  description:
    "Step-by-step VisaPrep interview guides for US B1/B2 and F-1 visas, UK Student Route, Canada Study Permits, and STAR career interviews.",
  alternates: { canonical: "/guides" },
};

const QUICK_CHECKLISTS = [
  {
    title: "Embassy & Consular Checklist",
    points: [
      "Verify travel dates, cities, and sponsor details match DS-160 / CAS / LOA.",
      "Prepare 2–3 sentence direct replies before elaborating.",
      "Clarify employer leave, student enrollment, or family return ties.",
    ],
  },
  {
    title: "Job Hiring Panel Checklist",
    points: [
      "Structure stories in STAR (20% context, 60% personal action, 20% results).",
      "Speak in first person ('I designed') with concrete numbers.",
      "Practice calm trade-off explanations for follow-up probing.",
    ],
  },
  {
    title: "Academic & Scholarship Checklist",
    points: [
      "Connect specific university modules or labs to past coursework.",
      "Explain Form I-20 / tuition funding transparently.",
      "Articulate measurable post-graduation career impact cleanly.",
    ],
  },
];

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
  ],
};

export default function GuidesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        <PageHeroBanner
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Guides" }]}
          badge="Practical Interview Frameworks"
          title="Visa, Career & Academic Preparation Guides"
          description="Practical checklists, sample spoken dialogues, and structured answer frameworks designed to help you stay calm, factual, and clear in every real interview."
          primaryCta={{ label: "Browse Full Blog Library", href: "/blog" }}
          secondaryCta={{ label: "Start Free Practice", href: "/register" }}
          imageSrc="/hero/practice-canada-visa.jpg"
          imageAlt="Applicant reviewing structured interview frameworks and practicing out loud"
          imageBadge="Step-by-Step Playbooks"
          highlights={["Sample Replies", "Checklists", "Official References"]}
        />

        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-extrabold text-[#0F172A]">Featured Preparation Guides</h2>
            <Link href="/blog" className="text-sm font-semibold text-[#2563EB] hover:underline">
              View All Articles &rarr;
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white transition hover:border-[#2563EB]/35 hover:shadow-md"
              >
                <div>
                  <Link href={`/blog/${post.slug}`} className="block overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC]">
                    <img
                      src={post.featuredImage}
                      alt={post.featuredImageAlt}
                      width={1280}
                      height={720}
                      loading="lazy"
                      className="aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                  </Link>
                  <div className="p-6 pb-0">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded-full bg-[#EFF6FF] px-2.5 py-1 font-semibold text-[#1E3A8A]">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readingMinutes} min read
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-[#0F172A]">
                      <Link href={`/blog/${post.slug}`} className="hover:text-[#2563EB]">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{post.description}</p>
                  </div>
                </div>
                <div className="px-6 pt-4 pb-6">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:underline"
                  >
                    Read full guide <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <section className="mt-14 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-8">
            <h2 className="text-xl font-bold text-[#0F172A]">Quick Before-You-Practice Checklists</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {QUICK_CHECKLISTS.map((list) => (
                <div key={list.title} className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                  <h3 className="text-sm font-bold text-[#0F172A]">{list.title}</h3>
                  <ul className="mt-3 space-y-2 text-xs leading-5 text-slate-600">
                    {list.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
