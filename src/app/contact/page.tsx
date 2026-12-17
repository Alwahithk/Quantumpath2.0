import { Suspense } from "react";
import { Globe, Mail, Phone, Clock3, MessagesSquare } from "lucide-react";
import { PageHero, LinkedInIcon } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { FaqSection } from "@/components/faq";
import { faqs } from "@/lib/faqs";
import { site, isPlaceholder } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us: Start Your Software or AI Project",
  description:
    "Discuss your software development, Generative AI, cloud infrastructure, cybersecurity or IT requirements with QuantumPath Digital Solutions.",
  path: "/contact",
});

function Detail({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const pending = isPlaceholder(value);
  return (
    <li className="flex gap-4">
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cyan">
        <Icon aria-hidden className="size-5" />
      </span>
      <div className="min-w-0">
        <p className="text-[13px] font-semibold tracking-wide text-white/55 uppercase">{label}</p>
        {pending ? (
          <p className="mt-0.5 text-[14px] break-words text-white/70 italic">To be confirmed</p>
        ) : href ? (
          <a href={href} className="mt-0.5 block text-[15.5px] font-semibold break-words text-white hover:text-cyan">
            {value}
          </a>
        ) : (
          <p className="mt-0.5 text-[15.5px] font-semibold text-white">{value}</p>
        )}
      </div>
    </li>
  );
}

export default function ContactPage() {
  const { contact, social } = site;
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact Us" }]}
        title="Let's discuss your next digital solution"
        lead="Tell us about your business requirements, software ideas, AI initiatives or technology challenges. Our team will help you explore the right solution for your needs."
      />

      <section id="enquiry" tabIndex={-1} aria-label="Enquiry form and contact details" className="py-16 sm:py-24">
        <div className="container-qp grid gap-8 lg:grid-cols-[1.55fr_1fr]">
          <div className="card p-6 sm:p-10">
            <h2 className="text-[24px] font-extrabold sm:text-[28px]">Send us your requirements</h2>
            <p className="mt-2 mb-8 text-[15.5px] text-slate-text">
              Use this form to request a consultation or ask a question about any of our services.
            </p>
            <Suspense fallback={<div className="h-[560px] animate-pulse rounded-2xl bg-mist" />}>
              <ContactForm />
            </Suspense>
          </div>

          <aside className="relative self-start overflow-hidden rounded-2xl bg-navy p-7 text-white sm:p-9">
            <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-royal/40 blur-3xl" />
            <div className="relative">
              <h2 className="text-[21px] font-extrabold text-white">Contact information</h2>
              <ul className="mt-7 space-y-6">
                <Detail icon={Globe} label="Website" value="quantumpath.digital" href={contact.website} />
                <Detail icon={Mail} label="Email" value={contact.email} href={`mailto:${contact.email}`} />
                <Detail icon={Phone} label={`Phone (${contact.phoneLabel})`} value={contact.phone} href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} />
              </ul>
              <div className="mt-8 border-t border-white/10 pt-7">
                <ul className="space-y-4 text-[14.5px] text-white/75">
                  <li className="flex gap-3">
                    <MessagesSquare aria-hidden className="mt-0.5 size-4.5 shrink-0 text-cyan" />
                    Serving businesses in the US and international markets.
                  </li>
                  <li className="flex gap-3">
                    <Clock3 aria-hidden className="mt-0.5 size-4.5 shrink-0 text-cyan" />
                    Every enquiry is reviewed by our team before we respond.
                  </li>
                </ul>
                {social.linkedin && (
                  <a
                    href={social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-[14.5px] font-semibold text-white hover:text-cyan"
                  >
                    <LinkedInIcon /> Follow us on LinkedIn
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <FaqSection faqs={faqs} />
    </>
  );
}
