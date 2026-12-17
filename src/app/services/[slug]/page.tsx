import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero, Button, IconTile, HeroImage } from "@/components/ui";
import { CtaSection, ServiceCard, PlatformMark } from "@/components/sections";
import { services, getService, cloudPlatforms, relatedServices, serviceEnquiryHref, serviceCategories } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";

const categoryPhotos = {
  software: { src: "/images/photos/engineers.jpg", alt: "Two software engineers writing code at their monitors" },
  ai: { src: "/images/photos/ai.jpg", alt: "A human profile overlaid with a glowing circuit board, representing artificial intelligence" },
  infrastructure: { src: "/images/photos/cloud.jpg", alt: "Network cables connected to servers in a data centre" },
  security: { src: "/images/photos/security.jpg", alt: "A padlock resting on a laptop keyboard, representing cybersecurity" },
} as const;

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.title, description: s.seoDescription, path: `/services/${s.slug}` });
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const Icon = service.icon;
  const others = relatedServices(service);
  const enquireHref = serviceEnquiryHref(service.enquiryOption);
  const category = serviceCategories.find((c) => c.id === service.category);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: category?.title,
    description: service.seoDescription,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    url: `${site.url}/services/${service.slug}`,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }, { label: service.shortTitle }]}
        eyebrow={category?.title}
        visual={<HeroImage {...categoryPhotos[service.category]} priority />}
        title={service.headline ?? service.title}
        lead={service.intro}
      >
        <Button href={enquireHref} size="lg" arrow>
          {service.cta ?? "Request a Consultation"}
        </Button>
        <Button href="/services" variant="secondary" size="lg">
          All Services
        </Button>
      </PageHero>

      <section aria-labelledby="included-title" className="py-16 sm:py-24">
        <div className="container-qp grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <IconTile>
              <Icon aria-hidden className="size-6" strokeWidth={1.8} />
            </IconTile>
            <h2 id="included-title" className="mt-5 text-[28px] leading-tight font-extrabold sm:text-[34px]">
              {service.overview ? "Service Overview" : "What is included"}
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-slate-text">
              {service.overview ?? "Services can be taken individually or combined into an ongoing managed arrangement. The exact scope is agreed with you before any work begins."}
            </p>
            <div className="mt-8 grid gap-4">
              {service.focus.map((f, i) => (
                <Reveal key={f.title} delay={i * 90} from="left" className="rounded-2xl border border-line bg-mist/60 p-5">
                  <h3 className="text-[16.5px] font-bold">{f.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-slate-text">{f.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal from="right" className="card self-start p-7 sm:p-9">
            <h3 className="font-display text-[13px] font-bold tracking-[0.16em] text-electric uppercase">Capabilities</h3>
            <ul className="mt-5 divide-y divide-line">
              {service.capabilities.map((c) => (
                <li key={c} className="flex items-center gap-3 py-3.5 text-[15.5px] font-medium text-navy">
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-royal/[0.08]">
                    <Check aria-hidden className="size-3.5 text-royal" strokeWidth={2.6} />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {service.benefits && (
        <section aria-labelledby="benefits-title" className="border-t border-line bg-mist py-16">
          <div className="container-qp">
            <h2 id="benefits-title" className="text-3xl font-extrabold">Business benefits</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.benefits.map((benefit, i) => (
                <li key={benefit}>
                  <Reveal delay={i * 80} from="zoom" className="card card-glow card-hover flex h-full gap-3 p-5 font-semibold">
                    <Check aria-hidden className="size-5 shrink-0 text-royal" />{benefit}
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {service.slug === "cloud-infrastructure-management" && (
        <section aria-label="Cloud platforms" className="border-t border-line py-12">
          <div className="container-qp flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-mist p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {cloudPlatforms.map((p) => <PlatformMark key={p.id} platform={p} />)}
              </div>
              <p className="max-w-md text-[16px] font-semibold text-navy">
                See what we manage on AWS, Google Cloud and Microsoft Azure, platform by platform.
              </p>
            </div>
            <Button href="/cloud-solutions" arrow>Cloud Solutions</Button>
          </div>
        </section>
      )}

      <section aria-labelledby="related-title" className="border-t border-line py-16 sm:py-24">
        <div className="container-qp">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="related-title" className="text-[26px] font-extrabold sm:text-[32px]">
              Related services
            </h2>
            <Button href="/services" variant="ghost" arrow>
              View all services
            </Button>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <ServiceCard service={s} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaSection
        title={`Ready to talk about ${service.shortTitle}?`}
        lead="Tell us where things stand today and what you would like to change. We will reply with next steps, not a sales script."
        primary={{ label: service.cta ?? "Request a Consultation", href: enquireHref }}
        secondary={null}
      />
    </>
  );
}
