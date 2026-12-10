import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/business";
import { AI_BOTS } from "@/lib/ai-bots";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Search engines (Google, Bing...) may index public pages.
      { userAgent: "*", allow: "/", disallow: ["/dashboard", "/admin", "/studio", "/api/", "/request-quote/success"] },
      // AI crawlers are not allowed anywhere (also enforced in proxy.ts).
      { userAgent: [...AI_BOTS], disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
