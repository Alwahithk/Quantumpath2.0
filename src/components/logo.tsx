import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/**
 * Shows the original QuantumPath logo once its file path is set in
 * src/lib/site.ts (site.logo.src). Until then, a plain text wordmark is used.
 */
export function Logo({ onDark = false, onNavigate }: { onDark?: boolean; onNavigate?: () => void }) {
  const src = onDark && site.logo.srcOnDark ? site.logo.srcOnDark : site.logo.src;
  return (
    <Link href="/" onClick={onNavigate} aria-label={`${site.name} home`} className="inline-flex items-center rounded-md">
      {src ? (
        <Image
          src={src}
          alt={site.name}
          width={site.logo.width}
          height={site.logo.height}
          priority={!onDark}
          unoptimized
          className={onDark ? "h-12 w-auto" : "h-8 w-auto sm:h-9 lg:h-10"}
        />
      ) : (
        <span className="flex flex-col leading-none">
          <span className={`font-display text-[21px] font-extrabold tracking-[-0.03em] ${onDark ? "text-white" : "text-navy"}`}>
            Quantum<span className={onDark ? "text-cyan" : "text-royal"}>Path</span>
          </span>
          <span className={`mt-1 text-[9.5px] font-semibold tracking-[0.28em] uppercase ${onDark ? "text-white/60" : "text-slate-text"}`}>
            Digital Solutions
          </span>
        </span>
      )}
    </Link>
  );
}
