import type { MetadataRoute } from "next";
import { content } from "@/data/content";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: content.siteUrl, changeFrequency: "monthly", priority: 1 }];
}
