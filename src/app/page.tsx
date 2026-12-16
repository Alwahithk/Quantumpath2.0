import Link from "next/link";
import { SoftwareAiSolutions } from "@/components/software-ai-solutions";
import { TechnologyStack } from "@/components/technology-stack";
import { ArrowRight, Check, MessageSquare } from "lucide-react";
import { HeroIllustration } from "@/components/hero-illustration";
import { Button, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import {
  CredibilityStrip,
  WhyGrid,
  ProcessSection,
  CtaSection,
  PlatformMark,
} from "@/components/sections";
import { serviceGroups, cloudPlatforms } from "@/lib/services";
import { FocusAreas } from "@/components/focus-areas";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#eef3ff] via-[#f7f9ff] to-white">
        <div aria-hidden className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_30%,black_25%,transparent_70%)]" />
        <div aria-hidden className="absolute -top-40 -right-40 size-[620px] rounded-full bg-electric/10 blur-3xl" />
        <div className="container-qp relative grid items-center gap-12 pt-14 pb-24 sm:pt-20 sm:pb-32 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div className="animate-fade-up">
            <p className="eyebrow">
              <span className="size-1.5 rounded-full bg-cyan" aria-hidden />
              YOUR SOFTWARE, AI &amp; TECHNOLOGY PARTNER
            </p>
            <h1 className="mt-6 text-[34px] leading-[1.06] font-extrabold sm:text-[52px] lg:text-[58px]">
              Building Intelligent Software.{" "}
              <span className="bg-gradient-to-r from-royal to-electric bg-clip-text text-transparent">
                Empowering Digital Transformation.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-[17.5px] leading-relaxed text-slate-text">
              We design, develop and manage innovative digital solutions — from custom web and mobile applications
              to Generative AI-powered software, cloud infrastructure and cybersecurity. Helping businesses innovate,
              automate and grow with confidence.
            </p>
            <div className="mt-9 flex flex-col flex-wrap gap-3 sm:flex-row">
              <Button href="#services" size="lg" arrow>
                Explore Our Solutions
              </Button>
              <Button href="/contact#enquiry" variant="secondary" size="lg">
                <MessageSquare aria-hidden className="size-4" />
                Discuss Your Project
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[600px] animate-fade-up [animation-delay:120ms]">
            <HeroIllustration />
          </div>
        </div>
      </section>

      <CredibilityStrip />

      <SoftwareAiSolutions />

      <section id="services" aria-labelledby="services-title" className="border-y border-line bg-mist py-16 sm:py-24">
        <div className="container-qp">
          <SectionHeading
            title={<span id="services-title">Complete Technology Solutions for Your Business</span>}
            lead="From software development and artificial intelligence to cloud infrastructure and cybersecurity, we provide integrated technology solutions designed around your business needs."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {serviceGroups.map(({ id, title, description, icon: Icon, services }) => (
              <section key={id} className="card p-6">
                <Icon aria-hidden className="size-6 text-royal" />
                <h3 className="mt-4 text-xl font-extrabold">{title}</h3>
                <p className="mt-2 text-slate-text">{description}</p>
                <ul className="mt-4 divide-y divide-line">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link href={`/services/${service.slug}`} className="flex min-h-11 items-center justify-between gap-3 py-2 font-semibold text-royal hover:underline">
                        {service.title}<ArrowRight aria-hidden className="size-4 shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <div className="mt-8 text-center"><Button href="/services" size="lg" arrow>View All Services</Button></div>
        </div>
      </section>

      <TechnologyStack />

      {/* CLOUD */}
      <section aria-labelledby="cloud-title" className="relative overflow-hidden bg-navy py-20 text-white sm:py-28">
        <div aria-hidden className="grid-bg absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div aria-hidden className="absolute top-1/3 -left-40 size-[520px] rounded-full bg-royal/35 blur-3xl" />
        <div className="container-qp relative">
          <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="eyebrow border-white/15 bg-white/5 text-cyan">Cloud Solutions</p>
              <h2 id="cloud-title" className="mt-4 text-[30px] leading-[1.12] font-extrabold text-white sm:text-[42px]">
                One Technology Partner. Three Major Cloud Platforms.
              </h2>
            </div>
            <p className="text-[17px] leading-relaxed text-white/70">
              Deploy software and AI applications on infrastructure designed to scale. We manage cloud access,
              monitoring, backups and cost to support secure business operations across all three platforms.
            </p>
          </div>

          <ul className="mt-14 grid gap-5 lg:grid-cols-3">
            {cloudPlatforms.map((p, i) => (
              <li key={p.id}>
                <Reveal delay={i * 90} className="h-full">
                  <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition duration-300 hover:border-white/25 hover:bg-white/[0.07]">
                    <div className="flex items-center gap-4">
                      <PlatformMark platform={p} />
                      <div>
                        <h3 className="text-[20px] font-extrabold text-white">{p.name}</h3>
                        <p className="text-[13.5px] text-white/60">{p.fullName}</p>
                      </div>
                    </div>
                    <ul className="mt-6 grid gap-2.5 text-[14.5px] text-white/80">
                      {p.areas.map((a) => (
                        <li key={a.title} className="flex gap-2.5">
                          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-cyan" />
                          {a.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
            <p className="max-w-2xl text-[13.5px] text-white/50">
              QuantumPath provides independent management services for these platforms. Platform names are trademarks of
              their respective owners.
            </p>
            <Button href="/cloud-solutions" variant="light" arrow>
              Explore Cloud Solutions
            </Button>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section aria-labelledby="why-title" className="bg-mist py-20 sm:py-28">
        <div className="container-qp">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <SectionHeading
              align="left"
              eyebrow="Why Choose QuantumPath"
              title={<span id="why-title">Your Technology. Our Expertise. Your Business Growth.</span>}
            />
            <Button href="/why-quantumpath" variant="secondary" arrow className="self-start lg:self-end">
              Why QuantumPath
            </Button>
          </div>
          <div className="mt-12">
            <WhyGrid />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section aria-labelledby="about-title" className="py-20 sm:py-28">
        <div className="container-qp grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="About QuantumPath"
              title={<span id="about-title">Technology That Moves Your Business Forward.</span>}
            />
            <div className="mt-5 space-y-4 text-[16.5px] leading-relaxed text-slate-text">
              <p>
                QuantumPath Digital Solutions is a technology-driven company delivering innovative software, artificial
                intelligence and digital infrastructure solutions. We help businesses transform ideas into practical,
                scalable and reliable digital experiences through modern software engineering, intelligent automation
                and business-focused technology strategies.
              </p>
            </div>
            <Button href="/about" variant="ghost" arrow className="mt-6 -ml-4">
              More about us
            </Button>
          </div>
          <FocusAreas />
        </div>
      </section>

      <div className="border-t border-line" />
      <ProcessSection />
      <CtaSection />
    </>
  );
}
