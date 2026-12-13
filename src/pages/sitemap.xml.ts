import type { APIRoute } from "astro";
import { BLOG_POSTS, SITE_URL } from "@/data/blog";

const xmlEscape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export const GET: APIRoute = () => {
  const urls = [
    { loc: `${SITE_URL}/`, lastmod: "2026-12-13", priority: "1.0" },
    { loc: `${SITE_URL}/blog/`, lastmod: "2026-12-13", priority: "0.9" },
    ...BLOG_POSTS.map((post) => ({
      loc: `${SITE_URL}/blog/${post.slug}/`,
      lastmod: post.publishedAt,
      priority: "0.8",
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${xmlEscape(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
