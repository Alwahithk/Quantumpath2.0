/**
 * Homepage content: hero slides and the "Our approach" points.
 *
 * Photos live in public/images/photos/ (free-licence photos from Unsplash, cropped 6:5).
 * To swap one, replace the file or change `image.src`, and keep `image.alt` describing the picture.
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
    image: { src: "/images/photos/ai.jpg", alt: "A human profile overlaid with a glowing circuit board, representing artificial intelligence" },
  },
  {
    id: "software",
    eyebrow: "Custom software",
    title: "Web and mobile applications,",
    highlight: "built to grow with you.",
    text: "From internal tools to customer-facing products, we design, build and maintain software that fits how you work.",
    primary: { label: "View Software Services", href: "/services" },
    secondary: { label: "Discuss Your Project", href: "/contact#enquiry" },
    image: { src: "/images/photos/engineers.jpg", alt: "Two software engineers writing code at their monitors" },
  },
  {
    id: "cloud",
    eyebrow: "Cloud",
    title: "AWS, Google Cloud and Azure,",
    highlight: "managed end to end.",
    text: "Deployment, access control, monitoring, backups and cost reviews, run by the team that builds your software.",
    primary: { label: "Explore Cloud Solutions", href: "/cloud-solutions" },
    secondary: { label: "Talk to a Cloud Expert", href: "/contact?topic=consultation#enquiry" },
    image: { src: "/images/photos/cloud.jpg", alt: "Network cables connected to servers in a data centre" },
  },
  {
    id: "security",
    eyebrow: "Managed IT & security",
    title: "Secure, reliable IT",
    highlight: "your team can count on.",
    text: "Vulnerability management, server and email administration and day-to-day IT support for growing businesses.",
    primary: { label: "See Security Services", href: "/services/cybersecurity" },
    secondary: { label: "Request Support", href: "/contact?reason=support#enquiry" },
    image: { src: "/images/photos/security.jpg", alt: "A padlock resting on a laptop keyboard, representing cybersecurity" },
  },
];

export const approach = [
  { title: "Think", text: "We start with your goals and constraints, not a technology, and agree what success looks like." },
  { title: "Create", text: "Short build cycles you can review along the way, with AI, cloud and security built in from day one." },
  { title: "Run", text: "After launch we monitor, maintain and keep improving, so the software keeps paying back." },
];

/** AWS and Microsoft Azure infrastructure showcase (home page and Cloud Solutions). */
export const infraShowcase = [
  {
    id: "aws",
    platform: "Amazon Web Services",
    title: "AWS infrastructure",
    text: "EC2, VPC networking, S3, RDS and IAM set up to a documented standard, then monitored, patched and cost-reviewed every month.",
    points: ["Landing zones and VPC design", "Auto-scaling and load balancing", "Backups, recovery and CloudWatch alerts"],
    image: { src: "/images/photos/aws-infra.jpg", alt: "Aisle of server racks in a data centre" },
    href: "/contact?service=AWS%20Cloud%20Management#enquiry",
  },
  {
    id: "azure",
    platform: "Microsoft Azure",
    title: "Microsoft Azure & 365 infrastructure",
    text: "Azure virtual machines, networking, Entra ID and Microsoft 365 administered securely, with policies, monitoring and recovery in place.",
    points: ["Resource groups, VNets and policies", "Entra ID, MFA and conditional access", "Azure Monitor, Backup and Site Recovery"],
    image: { src: "/images/photos/azure-infra.jpg", alt: "Server cabinets connected with blue network cabling" },
    href: "/contact?service=Microsoft%20Azure%20Management#enquiry",
  },
] as const;

/** "Our team" message, as described by QuantumPath. Keep these claims accurate. */
export const team = {
  eyebrow: "Our team",
  title: "A new company. An experienced team.",
  lead: "QuantumPath is new, but the people behind it are not. Your projects are handled by professional, certified engineers who have spent 5+ years in the field building software and running cloud infrastructure.",
  points: [
    "Certified engineers for cloud, infrastructure and security",
    "5+ years of hands-on field experience",
    "AWS and Microsoft Azure environments built and managed",
  ],
  image: { src: "/images/photos/team.jpg", alt: "A team of engineers working together around laptops" },
  years: 5,
} as const;
