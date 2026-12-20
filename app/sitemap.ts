import type { MetadataRoute } from "next";
import { SITE_PATHS, SITE_URL } from "@/lib/site";

// Sin NEXT_PUBLIC_SITE_URL no hay direcciones completas que listar.
export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) {
    return [];
  }

  return SITE_PATHS.map((path) => ({
    url: SITE_URL + path,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
