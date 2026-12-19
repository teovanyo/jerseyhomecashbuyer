import type { MetadataRoute } from "next";
import { allEntries } from "@/lib/sitemap";

export default function sitemap(): MetadataRoute.Sitemap {
  return allEntries();
}
