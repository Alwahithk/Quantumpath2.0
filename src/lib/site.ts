/**
 * Central site configuration.
 *
 * Contact details below are placeholders on purpose. Replace them with the
 * verified official values before launch. While a value still starts with "[",
 * it is shown as "to be confirmed" text and is never turned into a link.
 */
export const site = {
  name: "QuantumPath Digital Solutions",
  shortName: "QuantumPath",
  category: "Software Development, AI & IT Solutions",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://quantumpath.digital").replace(/\/$/, ""),
  tagline: "Empowering Businesses Through Technology and Innovation.",
  statement: "Connecting Ideas. Delivering Impact.",
  description:
    "QuantumPath Digital Solutions delivers custom web applications, mobile applications, Generative AI software, cloud infrastructure, automation and cybersecurity solutions for businesses.",

  /** Full logo artwork (used for structured data and sharing). */
  logo: {
    src: "/brand/quantumpath-logo.png",
    width: 600,
    height: 520,
  },

  contact: {
    website: "https://quantumpath.digital",
    email: "info@quantumpath.digital",
    phone: "+1 407-214-6700",
    phoneLabel: "US",
    /** Every contact-form submission is emailed to all of these (CONTACT_TO_EMAIL overrides). */
    formRecipients: ["wahith@quantumpath.digital", "ajaykishore@quantumpath.digital"],
  },

  social: {
    linkedin: "https://www.linkedin.com/company/quantumpathdigital/",
  },
} as const;

export const isPlaceholder = (value: string) => !value || value.trim().startsWith("[");

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Cloud Solutions", href: "/cloud-solutions" },
  { label: "Why QuantumPath", href: "/why-quantumpath" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const consultationHref = "/contact?topic=consultation#enquiry";
