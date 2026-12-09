import type { MetadataRoute } from "next";

import { PRODUCT_URL } from "@/lib/brand";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/app$", "/app/", "/auth/", "/field$", "/field/", "/invite/", "/s/"],
    },
    sitemap: `${PRODUCT_URL}/sitemap.xml`,
  };
}
