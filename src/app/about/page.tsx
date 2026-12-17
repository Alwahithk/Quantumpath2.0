import { Flag, Telescope } from "lucide-react";
import { PageHero, Button, HeroImage } from "@/components/ui";
import { CtaSection } from "@/components/sections";
import { LogoMark } from "@/components/logo-mark";
import { site } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { TeamSection } from "@/components/showcase";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us: Software, AI & Cloud Specialists",
  description:
    "Learn how QuantumPath Digital Solutions develops custom software and Generative AI applications and manages cloud infrastructure, cybersecurity and IT.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About Us" }]}
        visual={<HeroImage src="/images/photos/team.jpg" alt="A team of engineers working together around laptops" priority />}
        title="Technology that moves your business forward"
        lead={site.tagline}
      />

      <section aria-labelledby="story-title" className="py-16 sm:py-24">
        <div className="container-qp grid items-start gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 id="story-title" className="mt-4 text-[28px] leading-tight font-extrabold sm:text-[36px]">
              Engineers who stay with the work after launch
            </h2>
            <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-slate-text">
              <p>
                QuantumPath Digital Solutions is a technology company that turns ideas into practical, scalable and
                reliable digital products, and then keeps them running well.
              </p>
              <p>
                We combine modern software engineering, intelligent automation and a business-first way of working.
                That means we ask what you are trying to achieve before we talk about tools.
              </p>
              <p>
                Whether you are launching a new product or looking after critical infrastructure, we work alongside you
                through every stage of your digital transformation.
              </p>
            </div>
            <Button href="/why-quantumpath" variant="ghost" arrow className="mt-6 -ml-4">
              See what makes us different
            </Button>
          </div>

          <div className="relative">
            <LogoMark className="pointer-events-none absolute -top-10 right-0 w-40 lg:-right-6 opacity-[0.07]" />
            <div className="relative grid gap-5">
              <Reveal from="right">
              <article className="card card-glow card-hover p-7 sm:p-8">
                <Flag aria-hidden className="size-6 text-electric" strokeWidth={1.8} />
                <h2 className="mt-4 text-[22px] font-extrabold">Our mission</h2>
                <p className="mt-3 leading-relaxed text-slate-text">
                  To empower businesses through innovative software, artificial intelligence and reliable technology that
                  improve efficiency, accelerate growth and create lasting value.
                </p>
              </article>
              </Reveal>
              <Reveal from="right" delay={120}>
              <article className="card card-glow card-hover p-7 sm:p-8">
                <Telescope aria-hidden className="size-6 text-electric" strokeWidth={1.8} />
                <h2 className="mt-4 text-[22px] font-extrabold">Our vision</h2>
                <p className="mt-3 leading-relaxed text-slate-text">
                  To be the technology partner businesses trust for intelligent, secure and future-ready digital
                  solutions.
                </p>
              </article>
              </Reveal>
              <Reveal from="zoom" delay={220}>
              <p className="rounded-2xl bg-navy px-7 py-5 font-display text-lg font-extrabold text-white">
                {site.statement}
              </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-line bg-mist/50">
        <TeamSection />
      </div>

      <CtaSection
        title="Let's get to know your business."
        lead="A short conversation is the best way to see whether we are the right fit. No obligation, no hard sell."
        secondary={{ label: "Our Services", href: "/services" }}
      />
    </>
  );
}
