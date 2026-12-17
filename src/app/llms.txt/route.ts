import { site } from "@/lib/site";
import { services, serviceCategories, cloudPlatforms } from "@/lib/services";
import { faqs } from "@/lib/faqs";

/**
 * /llms.txt: a plain-text summary of the site for AI assistants and AI search
 * (see llmstxt.org). Generated from the same data as the pages, so it never drifts.
 */
export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.tagline} Contact: ${site.contact.email} · ${site.contact.phone} (${site.contact.phoneLabel}).`,
    "",
    "## Main pages",
    `- [Home](${site.url}/): overview of our software, AI, cloud and security practices`,
    `- [Services](${site.url}/services): every service we offer`,
    `- [Cloud Solutions](${site.url}/cloud-solutions): ${cloudPlatforms.map((p) => p.fullName).join(", ")} management`,
    `- [Why QuantumPath](${site.url}/why-quantumpath): our approach`,
    `- [About Us](${site.url}/about)`,
    `- [Contact Us](${site.url}/contact): enquiry form and frequently asked questions`,
    "",
    ...serviceCategories.flatMap((c) => [
      `## ${c.title}`,
      ...services.filter((s) => s.category === c.id).map((s) => `- [${s.title}](${site.url}/services/${s.slug}): ${s.summary}`),
      "",
    ]),
    "## FAQ",
    ...faqs.flatMap((f) => [`- ${f.q}`, `  ${f.a}`]),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
