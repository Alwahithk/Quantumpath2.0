import type { MetadataRoute } from "next";
import { mainNav, site } from "@/lib/site";
import { services } from "@/lib/services";

// The site is rebuilt whenever content changes, so the build time is an honest "last modified" date.
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = mainNav.map(({ href }) => href);
  return [
    ...pages.map((p) => ({
      url: p === "/" ? site.url : `${site.url}${p}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: p === "/" ? 1 : p === "/services" || p === "/contact" ? 0.9 : 0.8,
    })),
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
