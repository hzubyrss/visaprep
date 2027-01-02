import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, BookOpenCheck, CheckCircle2, ClipboardCheck, Clock } from "lucide-react";
import { HeroBackgroundBackdrop } from "@/components/HeroBackgroundBackdrop";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BLOG_POSTS, formatBlogDate } from "@/lib/blog-posts";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "Visa Interview Tips & Guides | VisaPrepAI Blog",
  absoluteTitle: true,
  description:
    "Read research-backed VisaPrepAI guides for US B1/B2, F-1, UK Student Route, Canada Study Permit, STAR job interviews, and university admissions.",
  path: "/blog",
});

const BLOG_CATEGORIES = [
  { id: "all", label: "All Guides", anchor: "#all-guides" },
  { id: "US Visas", label: "US Visas (B1/B2 & F-1)", anchor: "#cat-us-visas" },
  { id: "UK & Canada Visas", label: "UK & Canada Visas", anchor: "#cat-uk-canada" },
  { id: "Career Interviews", label: "Career & STAR Method", anchor: "#cat-career" },
  { id: "Academic", label: "University & Scholarships", anchor: "#cat-academic" },
];

const BEFORE_PRACTICE_CHECKLISTS = [
  {
    title: "US B1/B2 & Short-Stay Visitor Checklist",
    trackHref: "/b1-b2-visa",
    trackLabel: "Open B1/B2 Simulator",
    items: [
      "Confirm your spoken arrival city, hotel stay, and return date match your submitted DS-160 or Schengen itinerary.",
      "Summarize your current role, employer tenure, monthly income, and approved paid leave dates in two sentences.",
      "State clearly whether your trip is self-funded from salary savings or backed by a named family/corporate sponsor.",
      "Prepare concrete return obligations—active work projects, business registration, or immediate family at home.",
    ],
  },
  {
    title: "Student Visa Checklist (F-1, UK CAS, Canada & Australia GS)",
    trackHref: "/f1-visa",
    trackLabel: "Open F-1 & Student Hub",
    items: [
      "Name 2–3 core curriculum modules or labs and explain how they extend your prior degree or work history.",
      "Know your exact first-year tuition, prepaid deposit, scholarship offset, and living-cost figures (Form I-20, CAS, GIC, or CoE).",
      "Prepare an honest two-sentence explanation for any study gap, major switch, or prior visa refusal.",
      "Articulate realistic post-graduation target roles and industries in your home country without memorized scripts.",
    ],
  },
  {
    title: "Career STAR & University Panel Checklist",
    trackHref: "/job-interview",
    trackLabel: "Open Career & Panel Tracks",
    items: [
      "Keep behavioral STAR answers within 60–90 seconds (20% Situation/Task, 60% personal Actions, 20% quantified Result).",
      "Replace passive 'we handled it' language with first-person ownership verbs ('I diagnosed', 'I escalated', 'I modeled').",
      "Prepare two calm follow-up sentences explaining trade-offs rejected or what you would simplify next time.",
      "Draft two informed closing questions tailored to the hiring manager, faculty seminar, or scholarship committee.",
    ],
  },
];

const BLOG_INDEX_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "VisaPrepAI Interview Preparation Blog & Checklists",
  url: `${SITE_URL}/blog`,
  description:
    "Research-backed preparation guides, before-you-practice checklists, and sample spoken answers for visa, career, and academic interviews.",
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Blog & Guides", item: `${SITE_URL}/blog` },
  ],
};

function categoryAnchorId(category: string): string {
  if (category === "US Visas") return "cat-us-visas";
  if (category === "UK & Canada Visas") return "cat-uk-canada";
  if (category === "Career Interviews") return "cat-career";
  return "cat-academic";
}

export default function BlogIndexPage() {
  const seenAnchors = new Set<string>();

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BLOG_INDEX_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pt-24 pb-12 sm:pt-28 sm:pb-14">
          <HeroBackgroundBackdrop />
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <nav className="mb-4 flex items-center gap-1.5 text-xs text-[#64748B]" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#2563EB] hover:underline">Home</Link>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#0F172A]">Blog &amp; Guides</span>
            </nav>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#1E3A8A] shadow-2xs">
                <BookOpen className="h-3.5 w-3.5 text-[#2563EB]" />
                VisaPrepAI Editorial Guides &amp; Checklists
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
                Visa, Career &amp; Academic Interview Guides
              </h1>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Practical, primary-source-checked preparation guides written to help applicants from
                Pakistan, India, and worldwide structure truthful 2-to-3 sentence answers out loud.
                Every article pairs weak-versus-strong spoken comparisons with pre-interview document
                consistency checks and direct links to official consular instructions—never memorized
                scripts or unrealistic approval promises.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
                  <BookOpenCheck className="h-4 w-4 text-[#0D9488]" />
                  Reviewed by Nadia Siddiqui, Consular &amp; Interview Research Editor
                </span>
                <span className="text-slate-300">&bull;</span>
                <Link href="/editorial-policy" className="font-semibold text-[#2563EB] hover:underline">
                  Read our Editorial Policy &rarr;
                </Link>
              </div>
            </div>

            {/* Category Jump Filters */}
            <nav
              aria-label="Guide categories"
              className="mt-7 flex flex-wrap items-center gap-2"
            >
              {BLOG_CATEGORIES.map((cat) => (
                <a
                  key={cat.id}
                  href={cat.anchor}
                  className="rounded-full border border-[#CBD5E1] bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-2xs transition hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  {cat.label}
                </a>
              ))}
              <a
                href="#pre-practice-checklists"
                className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1.5 text-xs font-bold text-[#1D4ED8] transition hover:bg-[#DBEAFE]"
              >
                Pre-Interview Checklists
              </a>
            </nav>
          </div>
        </section>

        <div id="all-guides" className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post) => {
              const anchor = categoryAnchorId(post.category);
              const assignId = !seenAnchors.has(anchor);
              if (assignId) seenAnchors.add(anchor);

              return (
                <article
                  key={post.slug}
                  id={assignId ? anchor : undefined}
                  className="group scroll-mt-28 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition hover:border-[#2563EB]/35 hover:shadow-md"
                >
                  <div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC]"
                    >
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

                      <h2 className="mt-3 text-lg font-bold leading-snug text-[#0F172A]">
                        <Link href={`/blog/${post.slug}`} className="hover:text-[#2563EB]">
                          {post.title}
                        </Link>
                      </h2>

                      <p className="mt-2 text-sm leading-6 text-slate-600">{post.description}</p>
                    </div>
                  </div>

                  <div className="mx-6 mt-5 flex items-center justify-between border-t border-slate-100 py-4 text-xs">
                    <time dateTime={post.updatedAt} className="text-slate-500">
                      Updated {formatBlogDate(post.updatedAt)}
                    </time>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline"
                    >
                      Read guide <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Absorbed Before-You-Practice Preparation Checklists (Consolidated from /guides) */}
          <section
            id="pre-practice-checklists"
            className="mt-16 scroll-mt-28 rounded-3xl border border-[#DBEAFE] bg-[#F8FAFC] p-6 sm:p-9"
          >
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <ClipboardCheck className="h-3.5 w-3.5" />
                Before-You-Practice Checklists
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Verify These Details Before Launching a Mock Voice Session
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Reviewing your core dates, sponsor numbers, and spoken pacing cues for five minutes
                before practicing helps VisaPrepAI&apos;s consistency rubric mirror real interview
                conditions accurately.
              </p>
            </div>

            <div className="mt-7 grid gap-6 lg:grid-cols-3">
              {BEFORE_PRACTICE_CHECKLISTS.map((group) => (
                <div
                  key={group.title}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xs"
                >
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A]">{group.title}</h3>
                    <ul className="mt-4 space-y-2.5 text-xs leading-5 text-slate-700">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={group.trackHref}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:underline"
                  >
                    {group.trackLabel} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E2E8F0] pt-6 text-xs font-semibold">
              <span className="text-slate-500">Jump to a simulator track:</span>
              <Link href="/visa-interview/usa" className="text-[#2563EB] hover:underline">
                US Visa Hub
              </Link>
              <span className="text-slate-300">&bull;</span>
              <Link href="/visa-interview/uk" className="text-[#2563EB] hover:underline">
                UK Credibility
              </Link>
              <span className="text-slate-300">&bull;</span>
              <Link href="/visa-interview/canada" className="text-[#2563EB] hover:underline">
                Canada Study &amp; TRV
              </Link>
              <span className="text-slate-300">&bull;</span>
              <Link href="/visa-interview/australia" className="text-[#2563EB] hover:underline">
                Australia Subclass 500/600
              </Link>
              <span className="text-slate-300">&bull;</span>
              <Link href="/visa-interview/schengen" className="text-[#2563EB] hover:underline">
                Schengen Type C
              </Link>
              <span className="text-slate-300">&bull;</span>
              <Link href="/academic-interview" className="text-[#2563EB] hover:underline">
                University Panels
              </Link>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
