import type { MetadataRoute } from "next";
import { mainNav, site } from "@/lib/site";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = mainNav.map(({ href }) => href);
  return [
    ...pages.map((p) => ({
      url: p === "/" ? site.url : `${site.url}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "/" ? 1 : 0.8,
    })),
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
