"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type PointerEvent, type KeyboardEvent, type MouseEvent } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui";
import type { HeroSlide } from "@/lib/home";

const INTERVAL_MS = 6500;
const SWIPE_THRESHOLD = 60;

/**
 * Homepage hero carousel: autoplay, swipe (touch and mouse), arrow keys, dots and pause.
 * Autoplay stops while hovered or focused, and never runs for visitors who prefer reduced motion.
 */
export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [dragX, setDragX] = useState(0);
  const drag = useRef<{ x: number; y: number; id: number; horizontal: boolean | null } | null>(null);
  const dragged = useRef(false);

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const playing = !stopped && !hovering && !focused && !reducedMotion && dragX === 0 && count > 1;

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(next, INTERVAL_MS);
    return () => window.clearTimeout(t);
  }, [playing, next]);

  /* ---------- swipe ---------- */
  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId, horizontal: null };
    dragged.current = false;
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (d.horizontal === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      d.horizontal = Math.abs(dx) > Math.abs(dy);
      if (d.horizontal) e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (d.horizontal) {
      dragged.current = true;
      // Resist past the first and last slide
      const atEdge = (index === 0 && dx > 0) || (index === count - 1 && dx < 0);
      setDragX(atEdge ? dx / 3 : dx);
    }
  }

  function endDrag(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (dragX <= -SWIPE_THRESHOLD) go(Math.min(index + 1, count - 1));
    else if (dragX >= SWIPE_THRESHOLD) go(Math.max(index - 1, 0));
    setDragX(0);
  }

  // A swipe that ends on a link must not also follow it.
  function onClickCapture(e: MouseEvent) {
    if (dragged.current) {
      e.preventDefault();
      e.stopPropagation();
      dragged.current = false;
    }
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
      onKeyDown={onKeyDown}
      className="relative overflow-hidden bg-gradient-to-b from-[#eef5ff] via-[#f7faff] to-white"
    >
      <div aria-hidden className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_75%_35%,black_15%,transparent_65%)]" />

      <div
        className="relative touch-pan-y select-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
      >
        <div
          aria-live={playing ? "off" : "polite"}
          className={`flex ${dragX === 0 ? "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none" : ""}`}
          style={{ transform: `translateX(calc(${-index * 100}% + ${dragX}px))` }}
        >
          {slides.map((s, i) => {
            const active = i === index;
            const Heading = i === 0 ? "h1" : "h2";
            return (
              <div
                key={s.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}: ${s.eyebrow}`}
                aria-hidden={!active}
                inert={!active}
                className="w-full shrink-0"
              >
                <div className="container-qp grid items-center gap-10 pt-12 pb-8 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pt-20 lg:pb-10">
                  <div className={active ? "animate-fade-up" : "opacity-0"}>
                    <p className="eyebrow">{s.eyebrow}</p>
                    <Heading className="mt-6 text-[34px] leading-[1.06] font-extrabold tracking-[-0.03em] sm:text-[50px] xl:text-[58px]">
                      {s.title} <span className="text-electric">{s.highlight}</span>
                    </Heading>
                    <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-slate-text">{s.text}</p>
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                      <Button href={s.primary.href} size="lg" arrow draggable={false}>
                        {s.primary.label}
                      </Button>
                      <Button href={s.secondary.href} variant="secondary" size="lg" draggable={false}>
                        {s.secondary.label}
                      </Button>
                    </div>
                  </div>
                  <div className={active ? "animate-fade-up [animation-delay:120ms]" : "opacity-0"}>
                    <Image
                      src={s.image.src}
                      alt={s.image.alt}
                      width={600}
                      height={500}
                      priority={i === 0}
                      unoptimized={s.image.src.endsWith(".svg")}
                      draggable={false}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="mx-auto h-auto w-full max-w-[560px] rounded-[28px] shadow-[0_30px_60px_-30px_rgb(0_26_61/0.45)]"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {count > 1 && (
        <div className="container-qp relative flex items-center justify-between gap-4 pb-14 sm:pb-20">
          <div className="flex items-center gap-2">
            {slides.map((s, i) => {
              const active = i === index;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show slide ${i + 1}: ${s.eyebrow}`}
                  aria-current={active ? "true" : undefined}
                  className="group flex h-11 items-center"
                >
                  <span
                    className={`relative block h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                      active ? "w-12 bg-royal/20" : "w-6 bg-navy/15 group-hover:bg-navy/30"
                    }`}
                  >
                    {active && (
                      <span
                        key={`${index}-${playing}`}
                        className={`absolute inset-0 origin-left rounded-full bg-royal ${playing ? "animate-slide-progress" : ""}`}
                        style={{ animationDuration: `${INTERVAL_MS}ms` }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setStopped((v) => !v)}
              aria-label={stopped ? "Start automatic slide show" : "Stop automatic slide show"}
              className="ml-2 inline-flex size-11 items-center justify-center rounded-full text-navy/70 transition hover:bg-royal/[0.06] hover:text-royal"
            >
              {stopped ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
            </button>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-white text-navy shadow-[var(--shadow-card)] transition hover:border-royal/40 hover:text-royal"
            >
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-white text-navy shadow-[var(--shadow-card)] transition hover:border-royal/40 hover:text-royal"
            >
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
