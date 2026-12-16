import Link from "next/link";
import { ArrowRight, Check, Layers, ShieldCheck, Sparkles, CloudCog, Target, CodeXml, Compass, ClipboardList, Wrench, RefreshCw } from "lucide-react";
import type { Service, CloudPlatform } from "@/lib/services";
import { consultationHref } from "@/lib/site";
import { Button, IconTile, SectionHeading } from "./ui";
import { Reveal } from "./reveal";

/* ---------- Credibility strip ---------- */
export function CredibilityStrip() {
  const items = [
    { icon: CodeXml, label: "Custom Software Engineering" },
    { icon: CloudCog, label: "Cloud & Infrastructure Expertise" },
    { icon: Sparkles, label: "AI-Powered Solutions" },
    { icon: ShieldCheck, label: "Security-Focused Development" },
  ];
  return (
    <section aria-label="What we bring" className="relative z-10 -mt-6 sm:-mt-10">
      <div className="container-qp">
        <ul className="grid grid-cols-1 overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)] sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, label }, i) => (
            <li
              key={label}
              className={`flex items-center gap-3.5 px-6 py-5 ${i > 0 ? "border-t border-line sm:border-t-0" : ""} ${
                i % 2 === 1 ? "sm:border-l" : ""
              } ${i >= 2 ? "sm:border-t lg:border-t-0" : ""} ${i > 0 ? "lg:border-l" : ""} border-line`}
            >
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-royal/[0.07] text-royal">
                <Icon aria-hidden className="size-5" />
              </span>
              <span className="font-display text-[14.5px] leading-snug font-bold text-navy">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Service card ---------- */
export function ServiceCard({ service, featured = false }: { service: Service; featured?: boolean }) {
  const Icon = service.icon;
  return (
    <article className={`card card-hover group relative flex h-full flex-col p-7 ${featured ? "lg:p-8" : ""}`}>
      <IconTile>
        <Icon aria-hidden className="size-6" strokeWidth={1.8} />
      </IconTile>
      <h3 className="mt-5 text-[19px] leading-snug font-bold">{service.title}</h3>
      <p className="mt-2.5 text-[15px] leading-relaxed text-slate-text">{service.summary}</p>
      <ul className="mt-5 space-y-2 text-[14px] text-ink/85">
        {service.capabilities.slice(0, 3).map((c) => (
          <li key={c} className="flex gap-2.5">
            <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-electric" />
            {c}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-royal after:absolute after:inset-0 after:rounded-2xl"
        >
          Learn More <span className="sr-only">about {service.title}</span>
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}

/* ---------- Cloud platform mark (text-based, not an official logo) ---------- */
export function PlatformMark({ platform, size = "md" }: { platform: CloudPlatform; size?: "md" | "lg" }) {
  const dims = size === "lg" ? "size-14 text-[17px]" : "size-12 text-[15px]";
  return (
    <span
      aria-hidden
      className={`relative inline-flex ${dims} shrink-0 items-center justify-center rounded-xl border border-line bg-white font-display font-extrabold text-navy`}
    >
      {platform.monogram}
      <span className="absolute inset-x-2.5 bottom-1.5 h-[3px] rounded-full" style={{ background: platform.accent }} />
    </span>
  );
}

export function CloudPlatformCard({ platform, compact = false }: { platform: CloudPlatform; compact?: boolean }) {
  return (
    <article className="card card-hover flex h-full flex-col overflow-hidden">
      <div className="relative border-b border-line bg-gradient-to-br from-mist to-white px-7 pt-7 pb-6">
        <div aria-hidden className="absolute top-0 left-0 h-1 w-full" style={{ background: `linear-gradient(90deg, ${platform.accent}, transparent)` }} />
        <div className="flex items-center gap-4">
          <PlatformMark platform={platform} />
          <div>
            <h3 className="text-[20px] font-extrabold">{platform.name}</h3>
            <p className="text-[13.5px] text-slate-text">{platform.fullName}</p>
          </div>
        </div>
        <p className="mt-4 text-[14.5px] leading-relaxed text-slate-text">{platform.intro}</p>
      </div>
      <ul className="flex-1 divide-y divide-line px-7">
        {platform.areas.map((a) => (
          <li key={a.title} className="py-3.5">
            <p className="flex items-center gap-2 text-[14.5px] font-semibold text-navy">
              <Check aria-hidden className="size-4 text-electric" />
              {a.title}
            </p>
            {!compact && <p className="mt-1 pl-6 text-[13.5px] leading-relaxed text-slate-text">{a.text}</p>}
          </li>
        ))}
      </ul>
      <div className="px-7 pt-2 pb-7">
        <Link
          href={`/contact?service=${encodeURIComponent(platform.enquiryOption)}#enquiry`}
          className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-royal hover:gap-2.5 transition-all"
        >
          Discuss your {platform.name} environment <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </article>
  );
}

/* ---------- Why QuantumPath ---------- */
const differentiators = [
  { icon: CodeXml, title: "End-to-End Software Development", text: "We work with you from discovery and design through development, deployment and maintenance." },
  { icon: Sparkles, title: "AI-Driven Innovation", text: "We scope AI features around practical tasks and how your teams will use the results." },
  { icon: Target, title: "Business-Centric Approach", text: "Requirements and priorities guide the solution and the scope of each engagement." },
  { icon: Layers, title: "Scalable Architecture", text: "We plan for changes in usage, integrations and operations as your business evolves." },
  { icon: ShieldCheck, title: "Security by Design", text: "Security informs application design, configuration and ongoing maintenance." },
  { icon: CloudCog, title: "Complete Technology Partnership", text: "Bring software, cloud infrastructure and IT operations together under an agreed scope." },
  { icon: RefreshCw, title: "Continuous Support", text: "Keep applications and infrastructure maintained as business needs change." },
  { icon: ClipboardList, title: "Modern Engineering Practices", text: "Document decisions, validate changes and plan releases around operational needs." },
];

export function WhyGrid() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {differentiators.map(({ icon: Icon, title, text }, i) => (
        <li key={title}>
          <Reveal delay={i * 60} className="card card-hover h-full p-7">
            <div className="flex items-start justify-between">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-royal/[0.07] text-royal">
                <Icon aria-hidden className="size-5.5" strokeWidth={1.9} />
              </span>
              <span aria-hidden className="font-display text-[13px] font-bold text-line">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-5 text-[18px] font-bold">{title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-text">{text}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

/* ---------- How we work ---------- */
const steps = [
  { n: "01", icon: Compass, title: "Discovery & Consultation", text: "Understand your business objectives, challenges and requirements." },
  { n: "02", icon: ClipboardList, title: "Planning & Architecture", text: "Agree on the solution, technology choices and delivery roadmap." },
  { n: "03", icon: Layers, title: "UI/UX Design", text: "Design accessible user experiences or plan operational workflows, depending on the engagement." },
  { n: "04", icon: Wrench, title: "Development & Integration", text: "Build applications or configure systems and integrate AI, APIs and cloud services as needed." },
  { n: "05", icon: ShieldCheck, title: "Testing & Deployment", text: "Validate functionality, security, performance and reliability before release." },
  { n: "06", icon: RefreshCw, title: "Support & Continuous Improvement", text: "Maintain, monitor and improve the solution as the business grows." },
];

export function ProcessSection() {
  return (
    <section aria-labelledby="process-title" className="py-20 sm:py-28">
      <div className="container-qp">
        <SectionHeading
          eyebrow="How We Work"
          title={<span id="process-title">A clear path from first conversation to ongoing support</span>}
          lead="We tailor these six stages to the work, from building a new application to supporting existing systems."
        />
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(({ n, icon: Icon, title, text }, i) => (
            <li key={n} className="relative">
              <Reveal delay={i * 90} className="card flex h-full gap-4 p-5">
                <span className="relative z-10 inline-flex size-14 shrink-0 items-center justify-center rounded-2xl border border-royal/15 bg-white text-royal shadow-[var(--shadow-card)]">
                  <Icon aria-hidden className="size-6" strokeWidth={1.8} />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[13px] font-extrabold tracking-[0.18em] text-electric">{n}</p>
                  <h3 className="mt-1 text-[19px] font-bold">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-text lg:px-2">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- CTA band ---------- */
export function CtaSection() {
  return (
    <section aria-labelledby="cta-title" className="pb-20 sm:pb-28">
      <div className="container-qp">
        <div className="relative overflow-hidden rounded-3xl bg-navy px-7 py-14 text-center sm:px-14 sm:py-20">
          <div aria-hidden className="grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
          <div aria-hidden className="absolute -top-32 -left-24 size-96 rounded-full bg-royal/40 blur-3xl" />
          <div aria-hidden className="absolute -right-24 -bottom-40 size-96 rounded-full bg-cyan/20 blur-3xl" />
          <div className="relative mx-auto max-w-3xl">
            <h2 id="cta-title" className="text-[28px] leading-tight font-extrabold text-white sm:text-[40px]">
              Have an Idea? Let&apos;s Build Something Intelligent Together.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-white/75">
              Whether you need a custom software application, an AI-powered solution or reliable technology infrastructure,
              QuantumPath Digital Solutions is ready to help turn your vision into reality.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href={consultationHref} variant="light" size="lg" arrow>
                Discuss Your Project
              </Button>
              <Button href="/services" variant="outline-light" size="lg">
                Explore Our Services
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
