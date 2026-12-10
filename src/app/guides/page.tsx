import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BLOG_POSTS } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "Interview Preparation Guides — Visa & Career Frameworks",
  description:
    "Step-by-step VisaPrep interview guides for US B1/B2 and F-1 visas, UK Student Route, Canada Study Permits, and STAR career interviews.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main id="main-content" className="mx-auto max-w-5xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">
              Preparation Guides
            </h1>
            <p className="mt-3 text-base text-slate-600">
              Practical frameworks and full editorial guides for clearer spoken answers across visa,
              career, and academic interviews.
            </p>
          </div>
          <Link
            href="/blog"
            className="rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Browse All Blog Articles &rarr;
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 p-6"
            >
              <div>
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                  {post.category}
                </span>
                <h2 className="mt-3 text-lg font-bold text-slate-900">{post.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{post.description}</p>
              </div>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-5 text-sm font-semibold text-blue-600 hover:underline"
              >
                Read full guide &rarr;
              </Link>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
