import Link from "next/link";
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
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-[#eef5ff] to-white">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <div aria-hidden className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black_20%,transparent_65%)]" />
      <OrbitOutline className="pointer-events-none absolute top-1/2 -right-40 hidden w-[620px] -translate-y-1/2 lg:block" />
      <div className="container-qp relative pt-12 pb-16 sm:pt-16 sm:pb-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-[13px] text-slate-text">
            {[{ label: "Home", href: "/" }, ...crumbs].map((c, i, arr) => (
              <li key={c.label} className="flex items-center gap-1">
                {c.href && i < arr.length - 1 ? (
                  <Link href={c.href} className="hover:text-royal">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-medium text-navy">
                    {c.label}
                  </span>
                )}
                {i < arr.length - 1 && <ChevronRight aria-hidden className="size-3.5 opacity-50" />}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-8 max-w-3xl animate-fade-up">
          <SectionHeading as="h1" align="left" eyebrow={eyebrow} title={title} lead={lead} />
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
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
