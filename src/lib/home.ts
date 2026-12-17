/**
 * Homepage content: hero slides and the "Our approach" points.
 *
 * Slide images live in public/images/hero/. To use a photo instead of the
 * illustration, put the file there (e.g. ai.jpg, ideally 1200×1000 or larger)
 * and change `image.src` below. Keep `image.alt` describing what the picture shows.
 */
export type HeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  /** Part of the title shown in the accent colour */
  highlight: string;
  text: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  image: { src: string; alt: string };
};

export const heroSlides: HeroSlide[] = [
  {
    id: "ai",
    eyebrow: "Generative AI",
    title: "Building custom",
    highlight: "Generative AI solutions.",
    text: "Assistants, document processing and intelligent workflows designed around your data and your business rules.",
    primary: { label: "Explore AI Solutions", href: "/services/generative-ai-development" },
    secondary: { label: "Book a Consultation", href: "/contact?topic=consultation#enquiry" },
    image: { src: "/images/hero/ai.svg", alt: "Illustration of an AI assistant answering questions from business documents" },
  },
  {
    id: "software",
    eyebrow: "Custom software",
    title: "Web and mobile applications,",
    highlight: "built to grow with you.",
    text: "From internal tools to customer-facing products, we design, build and maintain software that fits how you work.",
    primary: { label: "View Software Services", href: "/services" },
    secondary: { label: "Discuss Your Project", href: "/contact#enquiry" },
    image: { src: "/images/hero/software.svg", alt: "Illustration of a web dashboard and a mobile app" },
  },
  {
    id: "cloud",
    eyebrow: "Cloud",
    title: "AWS, Google Cloud and Azure,",
    highlight: "managed end to end.",
    text: "Deployment, access control, monitoring, backups and cost reviews, run by the team that builds your software.",
    primary: { label: "Explore Cloud Solutions", href: "/cloud-solutions" },
    secondary: { label: "Talk to a Cloud Expert", href: "/contact?topic=consultation#enquiry" },
    image: { src: "/images/hero/cloud.svg", alt: "Illustration of connected cloud servers with monitoring charts" },
  },
  {
    id: "security",
    eyebrow: "Managed IT & security",
    title: "Secure, reliable IT",
    highlight: "your team can count on.",
    text: "Vulnerability management, server and email administration and day-to-day IT support for growing businesses.",
    primary: { label: "See Security Services", href: "/services/cybersecurity" },
    secondary: { label: "Request Support", href: "/contact?reason=support#enquiry" },
    image: { src: "/images/hero/security.svg", alt: "Illustration of a shield protecting a network of devices" },
  },
];

export const approach = [
  { title: "Think", text: "We start with your goals and constraints, not a technology, and agree what success looks like." },
  { title: "Create", text: "Short build cycles you can review along the way, with AI, cloud and security built in from day one." },
  { title: "Run", text: "After launch we monitor, maintain and keep improving, so the software keeps paying back." },
];
