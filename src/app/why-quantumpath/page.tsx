import { X, Check } from "lucide-react";
import { PageHero, Button, SectionHeading, HeroImage } from "@/components/ui";
import { WhyGrid, CtaSection } from "@/components/sections";
import { consultationHref } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/components/reveal";

export const metadata = pageMetadata({
  title: "Why Choose QuantumPath for Software & AI",
  description:
    "Explore QuantumPath’s approach to end-to-end software engineering, AI, scalable architecture, security, cloud operations and ongoing support.",
  path: "/why-quantumpath",
});

const comparison = [
  { without: "Separate teams for applications, infrastructure and IT support", with: "A shared plan for software, cloud operations and ongoing support" },
  { without: "Security handled after an incident", with: "Security built into configuration and routine maintenance" },
  { without: "Recommendations driven by tools or platforms", with: "Recommendations driven by your operational requirements" },
  { without: "Knowledge spread across contractors and inboxes", with: "Documented processes supported by AI-assisted workflows" },
];

export default function WhyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Why QuantumPath" }]}
        visual={<HeroImage src="/images/photos/meeting.jpg" alt="A client meeting around a table with laptops" priority />}
        title="Your technology. Our expertise. Your business growth."
        lead="Bring software engineering, AI development, cloud infrastructure and ongoing IT support together under one delivery plan."
      >
        <Button href={consultationHref} size="lg" arrow>
          Discuss Your Project
        </Button>
      </PageHero>

      <section aria-labelledby="differentiators" className="py-16 sm:py-24">
        <div className="container-qp">
          <SectionHeading align="left" eyebrow="What we bring" title={<span id="differentiators">Six commitments on every engagement</span>} />
          <div className="mt-10">
            <WhyGrid />
          </div>
        </div>
      </section>

      <section aria-labelledby="difference-title" className="border-y border-line bg-mist py-16 sm:py-24">
        <div className="container-qp">
          <SectionHeading
            eyebrow="The Difference"
            title={<span id="difference-title">What changes with one technology partner</span>}
          />
          <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
            <ul className="divide-y divide-line">
              {comparison.map((row, i) => (
                <li key={row.with}>
                <Reveal delay={i * 90} from={i % 2 ? "right" : "left"} className="grid sm:grid-cols-2">
                  <div className="px-5 py-4">
                    <p className="flex items-center gap-2 text-sm font-bold text-navy"><X aria-hidden className="size-4" />Fragmented IT</p>
                    <p className="mt-2 text-sm text-slate-text">{row.without}</p>
                  </div>
                  <div className="bg-mist px-5 py-4 sm:border-l sm:border-line">
                    <p className="flex items-center gap-2 text-sm font-bold text-royal"><Check aria-hidden className="size-4" />With QuantumPath</p>
                    <p className="mt-2 text-sm text-slate-text">{row.with}</p>
                  </div>
                </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaSection
        title="See how this would work for you."
        lead="Bring a current project or a problem you are stuck on, and we will walk you through how we would approach it."
        secondary={null}
      />
    </>
  );
}
