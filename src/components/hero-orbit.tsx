import { CloudCog, CodeXml, ShieldCheck, Sparkles } from "lucide-react";
import { brandColors } from "./logo-mark";

/**
 * Homepage hero visual built from the logo's orbit geometry. The four
 * service areas sit on the orbits around the QuantumPath nucleus.
 */
const ORBIT = "M -150 0 A 150 56 0 1 0 150 0 A 150 56 0 1 0 -150 0";

const nodes = [
  { icon: CodeXml, label: "Web & mobile apps", pos: "left-[2%] top-[14%]" },
  { icon: Sparkles, label: "Generative AI", pos: "right-[0%] top-[24%]" },
  { icon: CloudCog, label: "Cloud operations", pos: "left-[6%] bottom-[16%]" },
  { icon: ShieldCheck, label: "Security", pos: "right-[6%] bottom-[8%]" },
];

export function HeroOrbit() {
  return (
    <div className="relative mx-auto aspect-[6/5] w-full max-w-[560px]">
      <svg
        viewBox="-200 -170 400 340"
        className="absolute inset-0 size-full"
        role="img"
        aria-label="QuantumPath connects software, AI, cloud and security around your business"
      >
        <defs>
          <radialGradient id="hero-glow">
            <stop offset="0" stopColor={brandColors.blue} stopOpacity="0.18" />
            <stop offset="1" stopColor={brandColors.blue} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle r="160" fill="url(#hero-glow)" />
        {/* outer guide rings */}
        <g fill="none" stroke={brandColors.blue} strokeOpacity="0.12">
          <ellipse rx="190" ry="72" transform="rotate(35.3)" strokeDasharray="2 6" />
          <ellipse rx="190" ry="72" transform="rotate(-35.3)" strokeDasharray="2 6" />
        </g>
        {/* the logo's two orbits */}
        <g fill="none" stroke={brandColors.blue} strokeWidth="14">
          <ellipse rx="150" ry="56" transform="rotate(35.3)" />
          <ellipse rx="150" ry="56" transform="rotate(-35.3)" />
        </g>
        <circle r="32" fill={brandColors.navy} />
        <circle r="32" fill="none" stroke="white" strokeOpacity="0.25" strokeWidth="1" />
        {/* particles travelling along each orbit */}
        <g transform="rotate(35.3)">
          <g className="orbit-particle" style={{ offsetPath: `path("${ORBIT}")` }}>
            <circle r="15" fill="white" />
            <circle r="10" fill={brandColors.navy} />
          </g>
        </g>
        <g transform="rotate(-35.3)">
          <g className="orbit-particle" style={{ offsetPath: `path("${ORBIT}")`, animationDelay: "-7s", animationDuration: "18s" }}>
            <circle r="11" fill="white" />
            <circle r="7" fill={brandColors.blue} />
          </g>
        </g>
      </svg>

      <ul className="absolute inset-0">
        {nodes.map(({ icon: Icon, label, pos }) => (
          <li
            key={label}
            className={`absolute ${pos} flex items-center gap-2.5 rounded-xl border border-line bg-white/95 py-1.5 pr-3 pl-3 sm:py-2 sm:pr-4 sm:pl-2 shadow-[var(--shadow-card)] backdrop-blur-sm`}
          >
            <span className="hidden size-8 items-center justify-center sm:inline-flex rounded-lg bg-electric/10 text-royal">
              <Icon aria-hidden className="size-4" strokeWidth={2} />
            </span>
            <span className="font-display text-[12px] font-bold text-navy sm:text-[13.5px]">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
