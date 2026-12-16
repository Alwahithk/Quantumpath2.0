import Link from "next/link";
import { Globe, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./logo";
import { LinkedInIcon } from "./ui";
import { serviceGroups } from "@/lib/services";
import { mainNav, site, isPlaceholder } from "@/lib/site";



function Pending() {
  return (
    <span className="text-white/70 italic">
      To be confirmed
    </span>
  );
}

export function Footer() {
  const { contact, social } = site;
  return (
    <footer className="relative overflow-hidden bg-navy text-white/75">
      <div aria-hidden className="absolute -top-40 right-[-10%] size-[520px] rounded-full bg-royal/25 blur-3xl" />
      <div className="container-qp relative grid gap-12 pt-16 pb-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo onDark />
          <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed">
            QuantumPath Digital Solutions delivers custom software, AI-powered applications, cloud infrastructure and
            cybersecurity solutions that help businesses innovate, operate securely and grow with confidence.
          </p>
          <p className="mt-4 font-display text-sm font-semibold text-cyan">{site.statement}</p>
        </div>

        <nav aria-label="Quick links">
          <h2 className="font-display text-sm font-bold tracking-wide text-white">Quick Links</h2>
          <ul className="mt-4 space-y-2.5 text-[14.5px]">
            {mainNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-bold tracking-wide text-white">Get in Touch</h2>
          <ul className="mt-4 space-y-3 text-[14.5px]">
            <li className="flex gap-3">
              <Globe aria-hidden className="mt-0.5 size-4 shrink-0 text-cyan" />
              <a href={contact.website} className="transition hover:text-white">
                quantumpath.digital
              </a>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-cyan" />
              {isPlaceholder(contact.email) ? (
                <Pending />
              ) : (
                <a href={`mailto:${contact.email}`} className="transition hover:text-white">
                  {contact.email}
                </a>
              )}
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-cyan" />
              {isPlaceholder(contact.phone) ? (
                <Pending />
              ) : (
                <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="transition hover:text-white">
                  {contact.phone}
                </a>
              )}
            </li>
            <li className="flex gap-3">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-cyan" />
              {isPlaceholder(contact.location) ? <Pending /> : <span>{contact.location}</span>}
            </li>
          </ul>
          <div className="mt-6">
            {social.linkedin ? (
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="QuantumPath on LinkedIn"
                className="inline-flex size-10 items-center justify-center rounded-xl border border-white/15 transition hover:border-white/40 hover:text-white"
              >
                <LinkedInIcon />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 text-[13px] text-white/50">
                <LinkedInIcon className="size-4" /> LinkedIn page coming soon
              </span>
            )}
          </div>
        </div>
        <nav aria-label="Services" className="md:col-span-2 lg:col-span-3 lg:row-start-2">
          <h2 className="font-display text-sm font-bold text-white">Services</h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {serviceGroups.map(({ id, title, services }) => (
              <div key={id}>
                <h3 className="text-sm font-bold text-white">{title}</h3>
                <ul className="mt-2 text-[14.5px]">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link href={`/services/${service.slug}`} className="flex min-h-11 items-center py-1 hover:text-white hover:underline">
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-qp flex flex-col gap-3 py-6 text-[13px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 QuantumPath Digital Solutions. All Rights Reserved.</p>
          <p className="max-w-xl sm:text-right">
            AWS, Google Cloud and Microsoft Azure are trademarks of their respective owners and are referenced only to
            describe the platforms we support.
          </p>
        </div>
      </div>
    </footer>
  );
}
