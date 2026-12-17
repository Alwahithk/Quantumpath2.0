import { Check } from "lucide-react";
import { PageHero, Button, IconTile, HeroImage } from "@/components/ui";
import { CtaSection } from "@/components/sections";
import { serviceGroups, serviceEnquiryHref } from "@/lib/services";
import { consultationHref } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/components/reveal";

const description = "We deliver comprehensive software development, artificial intelligence, cloud infrastructure and cybersecurity solutions that help businesses innovate, operate efficiently and grow with confidence.";

export const metadata = pageMetadata({
  title: "Software, AI & Technology Services",
  description:
    "Custom software, Generative AI, cloud infrastructure and cybersecurity services that help businesses innovate, run efficiently and grow with confidence.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Services" }]}
        title="Software, AI and technology services designed around your business" lead={description}
        visual={<HeroImage src="/images/photos/engineers.jpg" alt="Two software engineers writing code at their monitors" priority />}>
        <Button href={consultationHref} size="lg" arrow>Discuss Your Project</Button>
      </PageHero>

      <nav aria-label="Service categories" className="sticky top-[72px] z-30 border-b border-line bg-white/85 backdrop-blur">
        <ul className="container-qp flex gap-2 overflow-x-auto py-3">
          {serviceGroups.map(({ id, title }) => (
            <li key={id} className="shrink-0">
              <a
                href={`#category-${id}`}
                className="inline-flex min-h-10 items-center rounded-full border border-line bg-white px-4 text-[14px] font-semibold text-navy transition hover:border-royal/40 hover:text-royal"
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-qp space-y-20 py-16 sm:py-24">
        {serviceGroups.map(({ id, title, description, services }) => (
          <section key={id} aria-labelledby={`category-${id}`}>
            <Reveal from="left">
              <h2 id={`category-${id}`} className="scroll-mt-40 text-3xl font-extrabold sm:text-[36px]">{title}</h2>
              <p className="mt-3 text-[17px] text-slate-text">{description}</p>
            </Reveal>
            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              {services.map(({ slug, title, summary, icon: Icon, capabilities, enquiryOption }, i) => (
                <Reveal key={slug} delay={i * 90} from="zoom" className="h-full">
                <article id={slug} className="card card-hover card-glow group flex h-full flex-col p-6 sm:p-8">
                  <span className="inline-block transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-4deg]"><IconTile><Icon aria-hidden className="size-6" /></IconTile></span>
                  <h3 className="mt-4 text-xl font-extrabold sm:text-2xl">{title}</h3>
                  <p className="mt-3 text-slate-text">{summary}</p>
                  <ul className="mt-5 flex-1 space-y-2 text-sm">
                    {capabilities.slice(0, 4).map((capability) => (
                      <li key={capability} className="flex gap-2"><Check aria-hidden className="mt-0.5 size-4 shrink-0 text-royal" />{capability}</li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <Button href={`/services/${slug}`} arrow>View Service Details<span className="sr-only"> for {title}</span></Button>
                    <Button href={serviceEnquiryHref(enquiryOption)} variant="secondary">Enquire<span className="sr-only"> about {title}</span></Button>
                  </div>
                </article>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
      <CtaSection
        title="Not sure which service you need?"
        lead="Describe the problem rather than the solution. We will tell you which combination of services fits, and which you can skip."
        secondary={{ label: "Why QuantumPath", href: "/why-quantumpath" }}
      />
    </>
  );
}
