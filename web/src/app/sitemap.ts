import type { MetadataRoute } from "next";

import { PRODUCT_URL } from "@/lib/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/verify"].map((path) => ({ url: new URL(path, PRODUCT_URL).href }));
}
