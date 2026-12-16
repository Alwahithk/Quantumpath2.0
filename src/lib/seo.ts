import type { Metadata } from "next";
import { site } from "./site";

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.shortName}`,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: ${site.category}` }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.shortName}`, description, images: ["/opengraph-image"] },
  };
}
