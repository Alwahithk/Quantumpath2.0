import Link from "next/link";
import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { JsonLd, breadcrumbJsonLd } from "@/components/json-ld";

type ButtonProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "ghost" | "light" | "outline-light";
  size?: "md" | "lg";
  arrow?: boolean;
};

const variants = {
  primary:
    "bg-royal text-white shadow-[0_8px_20px_-8px_rgb(0_98_214/0.6)] hover:bg-royal-700 hover:shadow-[0_10px_24px_-8px_rgb(0_98_214/0.7)]",
  secondary: "border border-line bg-white text-navy hover:border-royal/40 hover:text-royal",
  ghost: "text-royal hover:bg-royal/[0.06]",
  light: "bg-white text-navy hover:bg-mist",
  "outline-light": "border border-white/30 text-white hover:bg-white/10",
};

export function Button({ variant = "primary", size = "md", arrow, className = "", children, ...props }: ButtonProps) {
  const sizes = size === "lg" ? "min-h-12 px-5 py-2 text-[15px] sm:px-6" : "min-h-11 px-4 py-2 text-sm";
  return (
    <Link
      {...props}
      className={`group inline-flex items-center justify-center gap-2 rounded-xl text-center font-semibold transition duration-200 ${sizes} ${variants[variant]} ${className}`}
    >
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2";
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag className={`mt-4 text-[30px] leading-[1.12] font-extrabold sm:text-[40px] ${Tag === "h1" ? "lg:text-[50px]" : ""}`}>
        {title}
      </Tag>
      {lead && <p className={`mt-4 text-[17px] leading-relaxed text-slate-text ${center ? "mx-auto max-w-2xl" : ""}`}>{lead}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  visual,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs: { label: string; href?: string }[];
  children?: ReactNode;
  /** Optional illustration shown beside the text on large screens (below it on phones). */
  visual?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <NetworkBackdrop />
      <div aria-hidden className="absolute -top-48 -right-32 size-[560px] rounded-full bg-royal/40 blur-3xl" />
      <div aria-hidden className="absolute -bottom-56 -left-40 size-[460px] rounded-full bg-electric/20 blur-3xl" />
      <div className="container-qp relative pt-10 pb-16 sm:pt-14 sm:pb-24">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-[13px] text-white/60">
            {[{ label: "Home", href: "/" }, ...crumbs].map((c, i, arr) => (
              <li key={c.label} className="flex items-center gap-1">
                {c.href && i < arr.length - 1 ? (
                  <Link href={c.href} className="hover:text-cyan">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-medium text-white">
                    {c.label}
                  </span>
                )}
                {i < arr.length - 1 && <ChevronRight aria-hidden className="size-3.5 opacity-50" />}
              </li>
            ))}
          </ol>
        </nav>
        <div className={`mt-8 ${visual ? "grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14" : ""}`}>
          <div className="max-w-3xl animate-fade-up">
            {eyebrow && <p className="eyebrow text-cyan">{eyebrow}</p>}
            <h1 className="mt-4 text-[34px] leading-[1.07] font-extrabold tracking-[-0.03em] text-white sm:text-[48px] lg:text-[54px]">
              {title}
            </h1>
            {lead && <p className="mt-5 max-w-2xl text-[17.5px] leading-relaxed text-white/75">{lead}</p>}
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </div>
          {visual && (
            <div className="animate-fade-up [animation-delay:150ms]">
              <div className="scroll-parallax-slow">{visual}</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Rounded illustration with a soft glow, for page heroes and feature rows. */
export function HeroImage({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      <div aria-hidden className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-electric/40 to-cyan/10 blur-2xl" />
      <Image
        src={src}
        alt={alt}
        width={600}
        height={500}
        priority={priority}
        unoptimized={src.endsWith(".svg")}
        sizes="(min-width: 1024px) 45vw, 100vw"
        className="relative h-auto w-full rounded-[28px] ring-1 ring-white/10"
      />
    </div>
  );
}

/** Faint, slowly animated network of lines and nodes behind dark heroes. */
const netNodes: [number, number][] = [
  [80, 90], [260, 40], [420, 150], [610, 70], [820, 130], [1010, 60], [1160, 170],
  [140, 300], [360, 340], [560, 280], [760, 360], [960, 300], [1140, 380],
];
const netLinks: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [0, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [2, 9], [4, 10], [6, 12],
];

export function NetworkBackdrop() {
  return (
    <svg aria-hidden viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full opacity-60">
      <g stroke="rgb(108 180 255 / 0.28)" strokeWidth="1.2">
        {netLinks.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            className="net-line"
            x1={netNodes[a][0]}
            y1={netNodes[a][1]}
            x2={netNodes[b][0]}
            y2={netNodes[b][1]}
          />
        ))}
      </g>
      {netNodes.map(([x, y], i) => (
        <circle key={i} className="net-node" cx={x} cy={y} r="3.5" fill="#6cb4ff" style={{ animationDelay: `${(i % 5) * 0.6}s` }} />
      ))}
    </svg>
  );
}

/** Thin outline of the logo's two orbits, used as a quiet background motif. */
export function OrbitOutline({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const stroke = tone === "dark" ? "rgb(255 255 255 / 0.10)" : "rgb(10 124 255 / 0.14)";
  return (
    <svg aria-hidden viewBox="0 0 240 190" className={className} fill="none">
      <g transform="translate(120 95)" stroke={stroke} strokeWidth="1.2">
        <ellipse rx="112" ry="42" transform="rotate(35.3)" />
        <ellipse rx="112" ry="42" transform="rotate(-35.3)" />
      </g>
    </svg>
  );
}

export function IconTile({ children, tone = "royal" }: { children: ReactNode; tone?: "royal" | "cyan" | "navy" }) {
  const tones = {
    royal: "bg-electric/[0.09] text-royal ring-electric/15",
    cyan: "bg-cyan/15 text-royal ring-cyan/25",
    navy: "bg-navy text-white ring-navy",
  };
  return (
    <span className={`inline-flex size-12 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function LinkedInIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}
