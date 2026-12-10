import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/business";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Everyone, including search and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended...), may read public pages.
      { userAgent: "*", allow: "/", disallow: ["/dashboard", "/admin", "/studio", "/api/", "/request-quote/success"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
