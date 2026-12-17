import { site } from "@/lib/site";

/** Renders structured data. "<" is escaped so text can never close the script tag early. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** BreadcrumbList matching the visible breadcrumb trail (Home is added first). */
export function breadcrumbJsonLd(crumbs: { label: string; href?: string }[]) {
  const trail = [{ label: "Home", href: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      // The current page (last crumb) has no link, which schema.org allows.
      ...(c.href ? { item: c.href === "/" ? site.url : `${site.url}${c.href}` } : {}),
    })),
  };
}

/** FAQPage for questions that are visible on the same page. */
export function faqJsonLd(faqs: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
