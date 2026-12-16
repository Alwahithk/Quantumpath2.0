import Link from "next/link";
import { site } from "@/lib/site";
import { LogoMark, brandColors } from "./logo-mark";

/**
 * Horizontal QuantumPath logo: orbit mark plus the "QuantumPath / Digital
 * Solutions" wordmark, set in live text so it stays sharp at every size.
 */
export function Logo({ onDark = false, onNavigate }: { onDark?: boolean; onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label={`${site.name} home`}
      className="group inline-flex items-center gap-2.5 rounded-md"
    >
      <LogoMark
        className="h-8 w-auto shrink-0 transition-transform duration-500 group-hover:rotate-[8deg] sm:h-9"
        gap={onDark ? brandColors.navy : "#ffffff"}
        nucleus={onDark ? "#ffffff" : brandColors.navy}
      />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[19px] font-extrabold tracking-[-0.035em] sm:text-[21px] ${onDark ? "text-white" : "text-navy"}`}>
          Quantum<span className="text-electric">Path</span>
        </span>
        <span className={`mt-[5px] text-[8.5px] font-semibold tracking-[0.32em] uppercase sm:text-[9px] ${onDark ? "text-white/60" : "text-slate-text"}`}>
          Digital Solutions
        </span>
      </span>
    </Link>
  );
}
