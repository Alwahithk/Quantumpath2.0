import { MessageSquare } from "lucide-react";
import { HeroOrbit } from "@/components/hero-orbit";
import { Button, OrbitOutline, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { CapabilityGrid, EngagementModels, ProcessSection, CtaSection, PlatformMark } from "@/components/sections";
import { cloudPlatforms } from "@/lib/services";

const highlights = ["Custom software", "Generative AI", "AWS · Google Cloud · Azure", "Managed IT & security"];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#eef5ff] via-[#f7faff] to-white">
        <div aria-hidden className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_75%_35%,black_15%,transparent_65%)]" />
        <div className="container-qp relative grid items-center gap-12 pt-14 pb-20 sm:pt-20 sm:pb-28 lg:grid-cols-[1.08fr_1fr] lg:gap-8">
          <div className="animate-fade-up">
            <p className="eyebrow">Software · AI · Cloud · Security</p>
            <h1 className="mt-6 text-[36px] leading-[1.05] font-extrabold tracking-[-0.03em] sm:text-[54px] lg:text-[50px] xl:text-[60px]">
              Building intelligent software.{" "}
              <span className="text-electric">Empowering digital transformation.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-slate-text">
              We design, build and run the technology behind growing businesses, from the first line of code to the
              cloud it runs on.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/services" size="lg" arrow>
                Explore Our Solutions
              </Button>
              <Button href="/contact#enquiry" variant="secondary" size="lg">
                <MessageSquare aria-hidden className="size-4" />
                Discuss Your Project
              </Button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] font-semibold text-navy/80">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <span aria-hidden className="size-1.5 rounded-full bg-electric" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="animate-fade-up [animation-delay:120ms]">
            <HeroOrbit />
          </div>
        </div>
      </section>

      {/* WHAT WE DO — the single place the homepage lists services */}
      <section id="services" aria-labelledby="services-title" className="py-20 sm:py-28">
        <div className="container-qp">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <SectionHeading
              align="left"
              eyebrow="What we do"
              title={<span id="services-title">Four practices. One connected partner.</span>}
            />
            <Button href="/services" variant="secondary" arrow className="self-start lg:self-end">
              View All Services
            </Button>
          </div>
          <div className="mt-12">
            <CapabilityGrid />
          </div>
        </div>
      </section>

      {/* WAYS TO WORK */}
      <section aria-labelledby="engage-title" className="border-y border-line bg-mist py-20 sm:py-28">
        <div className="container-qp">
          <SectionHeading
            eyebrow="Ways to work with us"
            title={<span id="engage-title">Wherever you are starting from</span>}
            lead="Most clients come to us with one of three needs. Pick the one closest to yours."
          />
          <div className="mt-12">
            <EngagementModels />
          </div>
        </div>
      </section>

      <ProcessSection />

      {/* CLOUD */}
      <section aria-labelledby="cloud-title" className="relative overflow-hidden bg-navy py-20 text-white sm:py-24">
        <OrbitOutline tone="dark" className="absolute top-1/2 -left-48 w-[720px] -translate-y-1/2" />
        <div className="container-qp relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow text-cyan">Cloud</p>
            <h2 id="cloud-title" className="mt-4 text-[30px] leading-[1.12] font-extrabold text-white sm:text-[40px]">
              Your cloud, run by the same team that builds your software.
            </h2>
            <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-white/70">
              Deployment, access control, monitoring, backups and cost reviews on the platform you already use, or the
              one that fits best.
            </p>
            <Button href="/cloud-solutions" variant="light" arrow className="mt-8">
              Explore Cloud Solutions
            </Button>
          </div>
          <ul className="grid gap-3">
            {cloudPlatforms.map((p, i) => (
              <li key={p.id}>
                <Reveal delay={i * 90}>
                  <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-white/25 hover:bg-white/[0.07]">
                    <PlatformMark platform={p} />
                    <div className="min-w-0">
                      <h3 className="text-[18px] font-extrabold text-white">{p.fullName}</h3>
                      <p className="mt-1 text-[14px] leading-relaxed text-white/65">{p.intro}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-20 sm:pt-28">
        <CtaSection />
      </div>
    </>
  );
}
