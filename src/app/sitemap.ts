import type { MetadataRoute } from "next";
import { indexablePaths, siteOrigin } from "@/lib/site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin;
  if (!origin) return [];

  return indexablePaths.map((path) => ({ url: new URL(path, origin).href }));
}
