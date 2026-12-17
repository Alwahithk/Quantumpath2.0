import { Suspense } from "react";
import { HeroSlider } from "@/components/hero-slider";
import { TestimonialSlider } from "@/components/testimonial-slider";
import { ContactForm } from "@/components/contact-form";
import { Button, OrbitOutline, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { CapabilityGrid, EngagementModels, ProcessSection, CtaSection } from "@/components/sections";
import { cloudPlatforms, serviceCategories, services } from "@/lib/services";
import { approach, heroSlides } from "@/lib/home";
import { CountUp } from "@/components/count-up";
import { Marquee } from "@/components/marquee";
import { InfraShowcase, TeamSection } from "@/components/showcase";
import { testimonials } from "@/lib/testimonials";

const capabilityBand = [
  "Web applications",
  "Mobile apps",
  "Generative AI",
  "AWS",
  "Microsoft Azure",
  "Google Cloud",
  "Microsoft 365",
  "Cybersecurity",
  "Automation",
  "Managed IT support",
];

// Counted from the site's own data, so the numbers stay true as services change.
const stats: { value: number; suffix?: string; label: string; text: string }[] = [
  { value: serviceCategories.length, label: "Practices", text: "Software, AI, cloud and security under one roof." },
  { value: services.length, label: "Services", text: "From web and mobile apps to managed IT support." },
  { value: cloudPlatforms.length, label: "Cloud platforms", text: "AWS, Google Cloud and Microsoft Azure." },
  { value: 5, suffix: "+", label: "Years of experience", text: "Hands-on field experience our certified engineers bring." },
];

export default function HomePage() {
  return (
    <>
      <HeroSlider slides={heroSlides} />

      <div className="border-y border-line bg-white py-6">
        <Marquee items={capabilityBand} />
      </div>

      {/* ABOUT + APPROACH + STATS */}
      <section aria-labelledby="about-title" className="py-20 sm:py-28">
        <div className="container-qp grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <SectionHeading
              align="left"
              eyebrow="About us"
              title={<span id="about-title">Dedicated to your success, from idea to everyday operations.</span>}
              lead="QuantumPath brings software engineering, Generative AI, cloud and security together in one team, so you have a single partner who understands the whole picture."
            />
            <ol className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {approach.map((a, i) => (
                <li key={a.title}>
                  <Reveal delay={i * 90}>
                    <div className="card h-full p-5">
                      <p className="font-display text-[12px] font-bold tracking-[0.18em] text-electric">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 text-[19px] font-extrabold">{a.title}</h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-slate-text">{a.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
            <Button href="/about" variant="secondary" arrow className="mt-8">
              More About Us
            </Button>
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-navy p-8 text-white sm:p-10">
            <OrbitOutline tone="dark" className="absolute -top-28 -right-28 w-[460px] opacity-80" />
            <dl className="relative grid grid-cols-2 gap-x-6 gap-y-10">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 90} from="zoom">
                  <div>
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <span className="block font-display text-[46px] leading-none font-extrabold text-white sm:text-[56px]">
                        <CountUp value={s.value} suffix={s.suffix} />
                      </span>
                      <span className="mt-3 block text-[15px] font-semibold text-white" aria-hidden>
                        {s.label}
                      </span>
                      <span className="mt-1 block text-[13.5px] leading-relaxed text-white/65">{s.text}</span>
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <TeamSection />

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
      <section aria-labelledby="engage-title" className="py-6 sm:py-10">
        <div className="container-qp">
          <div className="panel scroll-panel bg-mist px-5 py-16 sm:px-12 sm:py-20">
          <SectionHeading
            eyebrow="Ways to work with us"
            title={<span id="engage-title">Wherever you are starting from</span>}
            lead="Most clients come to us with one of three needs. Pick the one closest to yours."
          />
          <div className="mt-12">
            <EngagementModels />
          </div>
          </div>
        </div>
      </section>

      <ProcessSection />

      <InfraShowcase />
      <div className="-mt-10 pb-20 text-center sm:pb-28">
        <Button href="/cloud-solutions" variant="secondary" arrow>
          All cloud platforms, including Google Cloud
        </Button>
      </div>

      {testimonials.length > 0 && (
        <section aria-labelledby="testimonials-title" className="bg-mist py-20 sm:py-28">
          <div className="container-qp">
            <SectionHeading
              eyebrow="Testimonials"
              title={<span id="testimonials-title">What our clients say</span>}
            />
            <div className="mt-12">
              <TestimonialSlider items={testimonials} />
            </div>
          </div>
        </section>
      )}

      {/* QUICK ENQUIRY */}
      <section id="enquiry" tabIndex={-1} aria-labelledby="home-enquiry-title" className="py-20 sm:py-28">
        <div className="container-qp grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Get in touch"
              title={<span id="home-enquiry-title">Let&apos;s talk about what you need.</span>}
              lead="Choose what you need and send us a few details. Your message goes straight to the right person on our team."
            />
          </div>
          <div className="card p-6 sm:p-10">
            <Suspense fallback={<div className="h-[560px] animate-pulse rounded-2xl bg-mist" />}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
