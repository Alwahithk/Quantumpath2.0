import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/ui";
import { JsonLd, faqJsonLd } from "@/components/json-ld";

/** Accessible FAQ list (native details/summary, no JavaScript) with matching FAQPage structured data. */
export function FaqSection({
  faqs,
  title = "Frequently asked questions",
}: {
  faqs: readonly { q: string; a: string }[];
  title?: string;
}) {
  return (
    <section aria-labelledby="faq-title" className="border-t border-line bg-mist py-20 sm:py-24">
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="container-qp">
        <SectionHeading eyebrow="FAQ" title={<span id="faq-title">{title}</span>} />
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-[16.5px] font-bold text-navy transition hover:text-royal [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <ChevronDown aria-hidden className="size-5 shrink-0 text-royal transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-6 pb-6 text-[15.5px] leading-relaxed text-slate-text">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
