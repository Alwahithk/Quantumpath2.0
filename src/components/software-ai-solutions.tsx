import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/services";
import { IconTile, SectionHeading } from "./ui";

const featured = [
  { slug: "web-application-development", label: "Explore Web Applications" },
  { slug: "mobile-application-development", label: "Explore Mobile Development" },
  { slug: "generative-ai-development", label: "Explore Generative AI" },
];

export function SoftwareAiSolutions() {
  return (
    <section aria-labelledby="software-ai-title" className="py-16 sm:py-24">
      <div className="container-qp">
        <SectionHeading
          eyebrow="SOFTWARE & AI ENGINEERING"
          title={<span id="software-ai-title">Engineering Intelligent Digital Solutions</span>}
          lead="From business applications to AI-powered platforms, we build technology that solves real business challenges and creates opportunities for growth."
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {services.filter((service) => featured.some(({ slug }) => slug === service.slug)).map(({ slug, shortTitle, summary, icon: Icon }) => (
            <li key={slug} className="card card-hover flex flex-col border-t-4 border-t-royal bg-gradient-to-b from-mist/60 to-white p-6">
              <IconTile><Icon aria-hidden className="size-6" /></IconTile>
              <h3 className="mt-5 text-xl font-extrabold">{shortTitle}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-slate-text">{summary}</p>
              <Link href={`/services/${slug}`} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-royal hover:underline">
                {featured.find((item) => item.slug === slug)?.label}
                <ArrowRight aria-hidden className="size-4 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
