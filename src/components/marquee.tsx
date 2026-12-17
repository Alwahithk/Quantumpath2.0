/** A slowly scrolling band of short labels. The second copy is hidden from screen readers. */
export function Marquee({ items, tone = "light" }: { items: readonly string[]; tone?: "light" | "dark" }) {
  const text = tone === "dark" ? "text-white/80" : "text-navy/75";
  const dot = tone === "dark" ? "bg-cyan" : "bg-electric";
  const list = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((item) => (
        <li key={item} className={`flex items-center gap-10 font-display text-[18px] font-extrabold whitespace-nowrap sm:text-[22px] ${text}`}>
          {item}
          <span aria-hidden className={`size-2 rounded-full ${dot}`} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="marquee-track flex w-max">
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}
