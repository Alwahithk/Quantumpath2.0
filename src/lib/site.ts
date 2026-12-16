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

  /**
   * Logo: put the original QuantumPath logo file in /public/brand/ and set
   * `src` (e.g. "/brand/quantumpath-logo.svg") with its real width/height.
   * While `src` is empty, a plain text wordmark is shown instead.
   */
  logo: {
    src: "/brand/quantumpath-logo.svg",
    srcOnDark: "/brand/quantumpath-logo-white.svg", // white version for the navy footer
    width: 637,
    height: 132,
  },

  contact: {
    website: "https://quantumpath.digital",
    email: "[INSERT OFFICIAL QUANTUMPATH CONTACT EMAIL]",
    phone: "[INSERT OFFICIAL BUSINESS PHONE]",
    location: "[INSERT VERIFIED BUSINESS LOCATION]",
  },

  social: {
    // Add the official QuantumPath LinkedIn company page URL when available.
    linkedin: "",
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
