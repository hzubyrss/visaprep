import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { SITE_URL } from "@/lib/site";

interface StaticSitemapRoute {
  path: string;
  updatedAt: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
}

const STATIC_ROUTES: StaticSitemapRoute[] = [
  { path: "", updatedAt: "2026-12-15", changeFrequency: "weekly", priority: 1.0 },
  { path: "/f1-visa", updatedAt: "2026-12-15", changeFrequency: "weekly", priority: 0.95 },
  { path: "/b1-b2-visa", updatedAt: "2026-12-15", changeFrequency: "weekly", priority: 0.95 },
  { path: "/h1b-visa", updatedAt: "2026-12-15", changeFrequency: "weekly", priority: 0.95 },
  { path: "/f1-visa-interview-questions", updatedAt: "2026-12-15", changeFrequency: "weekly", priority: 0.95 },
  { path: "/visa-interview", updatedAt: "2026-12-11", changeFrequency: "weekly", priority: 0.95 },
  { path: "/visa-interview/usa", updatedAt: "2026-12-11", changeFrequency: "monthly", priority: 0.9 },
  { path: "/visa-interview/usa/b1-b2", updatedAt: "2026-12-11", changeFrequency: "monthly", priority: 0.9 },
  { path: "/visa-interview/usa/f1", updatedAt: "2026-12-11", changeFrequency: "monthly", priority: 0.9 },
  { path: "/visa-interview/uk", updatedAt: "2026-12-11", changeFrequency: "monthly", priority: 0.9 },
  { path: "/visa-interview/canada", updatedAt: "2026-12-11", changeFrequency: "monthly", priority: 0.9 },
  { path: "/visa-interview/australia", updatedAt: "2026-12-11", changeFrequency: "monthly", priority: 0.9 },
  { path: "/visa-interview/schengen", updatedAt: "2026-12-11", changeFrequency: "monthly", priority: 0.9 },
  { path: "/pricing", updatedAt: "2026-12-11", changeFrequency: "weekly", priority: 0.85 },
  { path: "/affiliate", updatedAt: "2026-12-27", changeFrequency: "weekly", priority: 0.85 },
  { path: "/how-it-works", updatedAt: "2026-12-11", changeFrequency: "monthly", priority: 0.8 },
  { path: "/demo", updatedAt: "2026-12-11", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", updatedAt: "2026-12-11", changeFrequency: "weekly", priority: 0.85 },
  { path: "/faqs", updatedAt: "2026-12-11", changeFrequency: "monthly", priority: 0.75 },
  { path: "/job-interview", updatedAt: "2026-12-11", changeFrequency: "monthly", priority: 0.8 },
  { path: "/job-interview/software-engineer", updatedAt: "2026-12-10", changeFrequency: "monthly", priority: 0.75 },
  { path: "/job-interview/nurse", updatedAt: "2026-12-10", changeFrequency: "monthly", priority: 0.75 },
  { path: "/job-interview/digital-marketing", updatedAt: "2026-12-10", changeFrequency: "monthly", priority: 0.75 },
  { path: "/job-interview/financial-analyst", updatedAt: "2026-12-10", changeFrequency: "monthly", priority: 0.75 },
  { path: "/academic-interview", updatedAt: "2026-12-10", changeFrequency: "monthly", priority: 0.75 },
  { path: "/editorial-policy", updatedAt: "2026-12-11", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", updatedAt: "2026-12-11", changeFrequency: "monthly", priority: 0.65 },
  { path: "/legal/privacy", updatedAt: "2026-12-11", changeFrequency: "monthly", priority: 0.5 },
  { path: "/legal/terms", updatedAt: "2026-12-11", changeFrequency: "monthly", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((item) => ({
    url: `${SITE_URL}${item.path}`,
    lastModified: new Date(`${item.updatedAt}T00:00:00.000Z`),
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.updatedAt}T00:00:00.000Z`),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...blogEntries];
}
