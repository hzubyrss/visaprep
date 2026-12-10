import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { SITE_URL } from "@/lib/site";

const STATIC_ROUTES = [
  "",
  "/visa-interview",
  "/visa-interview/usa",
  "/visa-interview/usa/b1-b2",
  "/visa-interview/usa/f1",
  "/visa-interview/uk",
  "/visa-interview/canada",
  "/visa-interview/schengen",
  "/job-interview",
  "/job-interview/software-engineer",
  "/job-interview/nurse",
  "/job-interview/digital-marketing",
  "/job-interview/financial-analyst",
  "/academic-interview",
  "/other-interviews",
  "/blog",
  "/how-it-works",
  "/pricing",
  "/downloads",
  "/guides",
  "/faqs",
  "/contact",
  "/demo",
  "/legal/privacy",
  "/legal/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency:
      route === "" || route === "/pricing" || route === "/blog" ? "weekly" : "monthly",
    priority:
      route === ""
        ? 1.0
        : route.startsWith("/visa-interview")
          ? 0.9
          : route.startsWith("/job-interview") || route === "/academic-interview" || route === "/blog"
            ? 0.85
            : route.startsWith("/legal")
              ? 0.4
              : 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...blogEntries];
}
