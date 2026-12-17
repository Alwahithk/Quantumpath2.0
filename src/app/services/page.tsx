import { Check } from "lucide-react";
import { PageHero, Button, IconTile } from "@/components/ui";
import { CtaSection } from "@/components/sections";
import { serviceGroups, serviceEnquiryHref } from "@/lib/services";
import { consultationHref } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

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
        title="Software, AI and technology services designed around your business" lead={description}>
        <Button href={consultationHref} size="lg" arrow>Discuss Your Project</Button>
      </PageHero>

      <div className="container-qp space-y-14 py-16 sm:py-24">
        {serviceGroups.map(({ id, title, description, services }) => (
          <section key={id} aria-labelledby={`category-${id}`}>
            <h2 id={`category-${id}`} className="text-3xl font-extrabold">{title}</h2>
            <p className="mt-3 text-slate-text">{description}</p>
            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              {services.map(({ slug, title, summary, icon: Icon, capabilities, enquiryOption }) => (
                <article id={slug} key={slug} className="card flex flex-col p-6 sm:p-8">
                  <IconTile><Icon aria-hidden className="size-6" /></IconTile>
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
