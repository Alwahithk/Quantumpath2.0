import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  CodeXml,
  Compass,
  ClipboardList,
  Wrench,
  RefreshCw,
  Rocket,
  Hammer,
  LifeBuoy,
} from "lucide-react";
import type { Service, CloudPlatform } from "@/lib/services";
import { serviceGroups } from "@/lib/services";
import { consultationHref } from "@/lib/site";
import { Button, IconTile, OrbitOutline, SectionHeading } from "./ui";
import { Reveal } from "./reveal";

/* ---------- Home: one overview of every service area ---------- */
export function CapabilityGrid() {
  // Wide cards on the outside corners give the grid an asymmetric, editorial rhythm.
  const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];
  return (
    <ul className="grid gap-5 lg:grid-cols-12">
      {serviceGroups.map(({ id, title, description, icon: Icon, services }, i) => (
        <li key={id} className={spans[i]}>
          <Reveal delay={i * 70} className="card card-hover card-glow group flex h-full flex-col p-7 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <IconTile>
                <Icon aria-hidden className="size-6" strokeWidth={1.8} />
              </IconTile>
              <span aria-hidden className="font-display text-[13px] font-bold tracking-[0.18em] text-slate-text/60">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-6 text-[22px] font-extrabold">{title}</h3>
            <p className="mt-2 text-[15.5px] leading-relaxed text-slate-text">{description}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-mist/60 px-3.5 text-[14px] font-semibold text-navy transition hover:border-electric/40 hover:bg-white hover:text-royal"
                  >
                    {service.shortTitle}
                    <ArrowUpRight aria-hidden className="size-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Home: ways to work together ---------- */
const engagements = [
  {
    icon: Rocket,
    title: "Build something new",
    text: "Take a web app, mobile app or AI feature from first idea to launch, with design, engineering and hosting planned together.",
    points: ["Discovery workshop", "Prototype before full build", "Launch and handover plan"],
    href: "/contact?topic=consultation#enquiry",
    cta: "Start a new project",
  },
  {
    icon: Hammer,
    title: "Improve what you have",
    text: "Modernise an existing application, move it to the cloud, or connect the tools your team already relies on.",
    points: ["Code and infrastructure review", "Phased improvements", "No big-bang rewrites"],
    href: "/contact?topic=consultation#enquiry",
    cta: "Talk about modernisation",
  },
  {
    icon: LifeBuoy,
    title: "Keep it running",
    text: "Hand over the day-to-day: monitoring, patching, backups, user support and security upkeep under an agreed scope.",
    points: ["Agreed response times", "Scheduled maintenance", "Regular status reports"],
    href: "/contact?service=Managed%20IT%20Support#enquiry",
    cta: "Ask about ongoing support",
  },
];

export function EngagementModels() {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {engagements.map(({ icon: Icon, title, text, points, href, cta }, i) => (
        <li key={title}>
          <Reveal delay={i * 80} from="zoom" className="card-glow flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]">
            <Icon aria-hidden className="size-7 text-electric" strokeWidth={1.7} />
            <h3 className="mt-5 text-[20px] font-extrabold">{title}</h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-slate-text">{text}</p>
            <ul className="mt-5 space-y-2 border-t border-line pt-5 text-[14.5px] text-ink/85">
              {points.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-electric" />
                  {p}
                </li>
              ))}
            </ul>
            <Link href={href} className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-6 text-[14.5px] font-semibold text-royal hover:gap-2.5 transition-all">
              {cta} <ArrowRight aria-hidden className="size-4" />
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Service card ---------- */
export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <article className="card card-hover card-glow group relative flex h-full flex-col p-7">
      <IconTile>
        <Icon aria-hidden className="size-6" strokeWidth={1.8} />
      </IconTile>
      <h3 className="mt-5 text-[19px] leading-snug font-bold">{service.title}</h3>
      <p className="mt-2.5 text-[15px] leading-relaxed text-slate-text">{service.summary}</p>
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

/** Platform card: what we actually manage on that provider (the shared lifecycle is shown once, elsewhere). */
export function CloudPlatformCard({ platform }: { platform: CloudPlatform }) {
  return (
    <article className="card card-hover card-glow flex h-full flex-col">
      <div aria-hidden className="h-1 w-full" style={{ background: platform.accent }} />
      <div className="px-7 pt-7">
        <div className="flex items-center gap-4">
          <PlatformMark platform={platform} />
          <div>
            <h3 className="text-[20px] font-extrabold">{platform.name}</h3>
            <p className="text-[13.5px] text-slate-text">{platform.fullName}</p>
          </div>
        </div>
        <p className="mt-5 text-[15px] leading-relaxed text-slate-text">{platform.intro}</p>
      </div>
      <ul className="mt-5 flex-1 space-y-3 border-t border-line px-7 pt-5 text-[14.5px] leading-relaxed text-ink/85">
        {platform.areas.map((a) => (
          <li key={a.title} className="flex gap-2.5">
            <Check aria-hidden className="mt-1 size-4 shrink-0 text-electric" />
            <span>
              <span className="sr-only">{a.title}: </span>
              {a.text}
            </span>
          </li>
        ))}
      </ul>
      <div className="px-7 pt-5 pb-7">
        <Link
          href={`/contact?service=${encodeURIComponent(platform.enquiryOption)}#enquiry`}
          className="inline-flex min-h-11 items-center gap-1.5 text-[14.5px] font-semibold text-royal hover:gap-2.5 transition-all"
        >
          Discuss your {platform.name} environment <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </article>
  );
}

/* ---------- Why QuantumPath ---------- */
const differentiators = [
  { icon: CodeXml, title: "One team, start to finish", text: "Discovery, design, engineering, hosting and support stay with the same people, so nothing is lost in handover." },
  { icon: Sparkles, title: "Practical AI", text: "AI features are scoped around a real task, your data and how your staff will use the result, not around hype." },
  { icon: Target, title: "Business-led decisions", text: "Your objectives and budget set the scope. We recommend tools after we understand the problem." },
  { icon: Layers, title: "Built to grow", text: "Architecture planned for more users, new integrations and changing operations from day one." },
  { icon: ShieldCheck, title: "Security by design", text: "Access, configuration and patching are part of every build and every maintenance cycle." },
  { icon: RefreshCw, title: "Support that continues", text: "After launch we monitor, maintain and improve, with priorities reviewed with you on a regular schedule." },
];

export function WhyGrid() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {differentiators.map(({ icon: Icon, title, text }, i) => (
        <li key={title} className="bg-white">
          <Reveal delay={i * 60} className="h-full p-7 sm:p-8">
            <Icon aria-hidden className="size-6 text-electric" strokeWidth={1.8} />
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
  { icon: Compass, title: "Discover", text: "Understand your goals, users, constraints and what success looks like." },
  { icon: ClipboardList, title: "Plan", text: "Agree the solution, technology choices, milestones and budget." },
  { icon: Layers, title: "Design", text: "Shape the user experience or the operational workflow before building." },
  { icon: Wrench, title: "Build", text: "Develop and integrate in short cycles you can review along the way." },
  { icon: ShieldCheck, title: "Launch", text: "Test for function, security and performance, then release with a rollback plan." },
  { icon: RefreshCw, title: "Improve", text: "Monitor, maintain and keep improving once real users arrive." },
];

export function ProcessSection() {
  return (
    <section aria-labelledby="process-title" className="py-20 sm:py-28">
      <div className="container-qp">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="How we work"
            title={<span id="process-title">Six steps from first call to continuous improvement</span>}
          />
          <p className="max-w-sm text-[15.5px] leading-relaxed text-slate-text">
            The same rhythm applies whether we are building a new product or taking over an existing system.
          </p>
        </div>
        <ol className="relative mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
          <div aria-hidden className="absolute top-6 right-0 left-0 hidden h-px bg-gradient-to-r from-electric/50 via-electric/20 to-transparent lg:block" />
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="relative">
              <Reveal delay={i * 80}>
                <span className="relative z-10 inline-flex size-12 items-center justify-center rounded-full border border-electric/25 bg-white text-royal shadow-[var(--shadow-card)]">
                  <Icon aria-hidden className="size-5" strokeWidth={1.9} />
                </span>
                <p className="mt-5 font-display text-[12px] font-bold tracking-[0.18em] text-electric">
                  STEP {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-1 text-[18px] font-bold">{title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-slate-text">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- CTA band (each page passes its own wording) ---------- */
export function CtaSection({
  title = "Have an idea? Let's build something intelligent together.",
  lead = "Tell us what you want to achieve. We will come back with practical options, a rough plan and the questions worth answering first.",
  primary = { label: "Discuss Your Project", href: consultationHref },
  secondary = { label: "Explore Our Services", href: "/services" },
}: {
  title?: string;
  lead?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <section aria-labelledby="cta-title" className="pb-20 sm:pb-28">
      <div className="container-qp">
        <div className="relative overflow-hidden rounded-3xl bg-navy px-7 py-14 sm:px-14 sm:py-16">
          <OrbitOutline tone="dark" className="absolute -top-24 -right-24 w-[560px] opacity-90" />
          <div aria-hidden className="absolute -bottom-40 -left-24 size-96 rounded-full bg-electric/25 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_auto] lg:items-center">
            <div>
              <h2 id="cta-title" className="text-[28px] leading-tight font-extrabold text-white sm:text-[38px]">
                {title}
              </h2>
              <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-white/75">{lead}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button href={primary.href} variant="light" size="lg" arrow>
                {primary.label}
              </Button>
              {secondary && (
                <Button href={secondary.href} variant="outline-light" size="lg">
                  {secondary.label}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
