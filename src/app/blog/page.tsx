import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visa & Interview Preparation Blog — Practical Guides & Sample Answers",
  description:
    "Read research-backed VisaPrep articles covering US B1/B2, F-1, UK Student Route, Canada Study Permit, STAR job interview structures, and university admissions.",
  alternates: { canonical: "/blog" },
};

const BLOG_INDEX_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "VisaPrep Preparation Blog",
  url: `${SITE_URL}/blog`,
  description:
    "Educational guides and sample answers for visa interviews, job hiring panels, and university admissions.",
};

export default function BlogIndexPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BLOG_INDEX_SCHEMA) }}
      />
      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1E3A8A]">
            <BookOpen className="h-3.5 w-3.5 text-[#2563EB]" />
            VisaPrep Editorial Guides
          </div>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F172A]">
            Visa, Career &amp; Academic Interview Blog
          </h1>
          <p className="mt-3 text-base leading-7 text-slate-600">
            Clear, grounded guides with sample spoken answers, preparation checklists, and official
            government references—built to help you explain truthful details with calm confidence.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 transition hover:border-[#2563EB]/35 hover:shadow-md"
            >
              <div>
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

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                <time dateTime={post.updatedAt} className="text-slate-500">
                  Updated {post.updatedAt}
                </time>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline"
                >
                  Read guide <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
