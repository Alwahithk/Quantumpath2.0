import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { CountUp } from "@/components/count-up";
import { infraShowcase, team } from "@/lib/home";

/** AWS and Microsoft Azure infrastructure panels with real photos and scroll-linked motion. */
export function InfraShowcase({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const Title = headingLevel;
  return (
    <section aria-labelledby="infra-title" className="py-20 sm:py-28">
      <div className="container-qp">
        <SectionHeading
          eyebrow="Cloud infrastructure"
          title={<span id="infra-title">AWS and Microsoft infrastructure, built and run properly</span>}
          lead="Whichever platform you are on, our certified engineers design it, secure it and keep it healthy."
        />
        <ul className="mt-14 grid gap-8 lg:grid-cols-2">
          {infraShowcase.map((p, i) => (
            <li key={p.id} className="scroll-panel">
              <Reveal delay={i * 120} from="zoom" className="panel card-glow group flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <div className="scroll-parallax absolute -inset-y-12 inset-x-0">
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      fill
                      sizes="(min-width: 1024px) 560px, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
                  <p className="absolute bottom-5 left-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[12.5px] font-bold tracking-[0.14em] text-white uppercase backdrop-blur">
                    <BadgeCheck aria-hidden className="size-4 text-cyan" />
                    {p.platform}
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-9">
                  <Title className="text-[24px] font-extrabold sm:text-[28px]">{p.title}</Title>
                  <p className="mt-3 text-[16px] leading-relaxed text-slate-text">{p.text}</p>
                  <ul className="mt-6 space-y-2.5 text-[15px] text-ink/85">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5">
                        <Check aria-hidden className="mt-0.5 size-4.5 shrink-0 text-electric" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={p.href}
                    className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-7 text-[15px] font-semibold text-royal transition-all hover:gap-2.5"
                  >
                    Talk to us about {p.platform} <ArrowRight aria-hidden className="size-4" />
                  </Link>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-8 max-w-3xl text-center text-[13px] text-slate-text">
          AWS and Microsoft Azure are trademarks of their respective owners. QuantumPath provides independent management
          services and does not claim an official partner status.
        </p>
      </div>
    </section>
  );
}

/** "A new company. An experienced team." with a photo and a counting experience badge. */
export function TeamSection() {
  return (
    <section aria-labelledby="team-title" className="overflow-hidden py-20 sm:py-28">
      <div className="container-qp grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <Reveal from="left" className="relative">
          <div className="scroll-panel relative overflow-hidden rounded-[32px]">
            <div className="scroll-parallax-slow">
              <Image
                src={team.image.src}
                alt={team.image.alt}
                width={1200}
                height={1000}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-auto w-full scale-110 object-cover"
              />
            </div>
          </div>
          <div className="absolute -right-2 -bottom-6 rounded-2xl bg-navy px-6 py-5 text-white shadow-[0_24px_48px_-20px_rgb(0_26_61/0.6)] sm:-right-6">
            <p className="font-display text-[44px] leading-none font-extrabold">
              <CountUp value={team.years} suffix="+" />
            </p>
            <p className="mt-1.5 text-[13.5px] font-semibold text-white/75">years of field experience</p>
          </div>
        </Reveal>
        <Reveal from="right">
          <SectionHeading align="left" eyebrow={team.eyebrow} title={<span id="team-title">{team.title}</span>} lead={team.lead} />
          <ul className="mt-8 grid gap-3">
            {team.points.map((pt, i) => (
              <li key={pt}>
                <Reveal delay={i * 90} from="right">
                  <div className="card card-glow flex items-center gap-4 p-4">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-royal/[0.08] text-royal">
                      <BadgeCheck aria-hidden className="size-5" />
                    </span>
                    <span className="text-[15.5px] font-semibold text-navy">{pt}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
