"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { Testimonial } from "@/lib/testimonials";

/** One quote at a time, with arrows, dots and swipe. Not autoplaying, so people can read at their own pace. */
export function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  const count = items.length;
  const go = (i: number) => setIndex(((i % count) + count) % count);

  const onDown = (e: PointerEvent) => (start.current = e.clientX);
  const onUp = (e: PointerEvent) => {
    if (start.current === null) return;
    const dx = e.clientX - start.current;
    start.current = null;
    if (dx < -50) go(index + 1);
    else if (dx > 50) go(index - 1);
  };

  return (
    <div aria-roledescription="carousel" aria-label="Client testimonials" className="mx-auto max-w-3xl">
      <div className="overflow-hidden touch-pan-y select-none" onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => (start.current = null)}>
        <div
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {items.map((t, i) => (
            <figure
              key={`${t.name}-${i}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== index}
              className="w-full shrink-0 px-1"
            >
              <div className="card p-8 text-center sm:p-12">
                <Quote aria-hidden className="mx-auto size-9 text-electric" />
                <blockquote className="mt-6 text-[19px] leading-relaxed font-medium text-navy sm:text-[21px]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-7">
                  <p className="font-display text-[16px] font-extrabold text-navy">{t.name}</p>
                  <p className="mt-0.5 text-[14px] text-slate-text">
                    {t.role}, {t.company}
                  </p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
      {count > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous testimonial" className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white text-navy transition hover:text-royal">
            <ChevronLeft aria-hidden className="size-5" />
          </button>
          {items.map((t, i) => (
            <button
              key={`${t.name}-dot-${i}`}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show testimonial ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              className="flex h-11 items-center"
            >
              <span className={`block h-1.5 rounded-full transition-all ${i === index ? "w-8 bg-royal" : "w-4 bg-navy/15"}`} />
            </button>
          ))}
          <button type="button" onClick={() => go(index + 1)} aria-label="Next testimonial" className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white text-navy transition hover:text-royal">
            <ChevronRight aria-hidden className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}
