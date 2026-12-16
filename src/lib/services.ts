import type { LucideIcon } from "lucide-react";
import {
  CodeXml,
  Smartphone,
  Sparkles,
  CloudCog,
  Workflow,
  ScanSearch,
  MailCheck,
  LifeBuoy,
  ServerCog,
} from "lucide-react";

export const serviceCategories = [
  { id: "software", title: "Software Development", description: "Build and maintain digital products and websites.", icon: CodeXml },
  { id: "ai", title: "AI & Automation", description: "Build intelligent applications and streamline business workflows.", icon: Workflow },
  { id: "infrastructure", title: "Cloud & IT Infrastructure", description: "Run and support the systems your business depends on.", icon: CloudCog },
  { id: "security", title: "Cybersecurity", description: "Manage vulnerabilities and improve infrastructure reliability.", icon: ScanSearch },
] as const;

export type ServiceCategory = (typeof serviceCategories)[number]["id"];

export type Service = {
  category: ServiceCategory;
  headline?: string;
  overview?: string;
  benefits?: readonly string[];
  cta?: string;
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  /** One-line summary for cards */
  summary: string;
  /** Opening paragraph on the detail page */
  intro: string;
  /** Everything included */
  capabilities: string[];
  /** Three focus points shown on the detail page */
  focus: { title: string; text: string }[];
  /** Matching value in the contact form's service list */
  enquiryOption: (typeof enquiryOptions)[number];
  seoDescription: string;
};

export const services: Service[] = [
  {
    slug: "web-application-development",
    title: "Custom Web Application Development",
    shortTitle: "Web Applications",
    icon: CodeXml,
    category: "software",
    headline: "Transform Your Business with Powerful Web Applications",
    summary: "Custom, scalable and secure applications designed around your business operations.",
    intro: "We design and develop web applications tailored to business requirements, from internal management workflows to customer-facing experiences.",
    overview: "We combine modern software engineering and user-centred design to build applications that can evolve with your business.",
    capabilities: ["Business web applications","Internal and customer-facing workflows","Application integration and maintenance"],
    benefits: ["Improved operational efficiency","Centralized business information","Better customer experiences"],
    cta: "Discuss Your Software Requirements",
    focus: [],
    enquiryOption: "Custom Web Application Development",
    seoDescription: "Custom, scalable and secure applications designed around your business operations.",
  },
  {
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    shortTitle: "Mobile Applications",
    icon: Smartphone,
    category: "software",
    headline: "Bring Your Business to Your Customers' Fingertips",
    summary: "Intuitive mobile solutions that connect businesses, employees and customers.",
    intro: "We build mobile applications that help businesses reach customers, streamline operations and deliver services on the go.",
    overview: "From discovery and design through development and deployment, we align the experience with user needs and business goals.",
    capabilities: ["Customer-facing mobile experiences","Mobile workflows for employees","Application integration and ongoing support"],
    benefits: ["Greater business reach","Improved accessibility to services","Streamlined mobile operations"],
    cta: "Build Your Mobile Application",
    focus: [],
    enquiryOption: "Mobile Application Development",
    seoDescription: "Intuitive mobile solutions that connect businesses, employees and customers.",
  },
  {
    slug: "generative-ai-development",
    title: "Generative AI & Intelligent Software Development",
    shortTitle: "Generative AI Software",
    icon: Sparkles,
    category: "ai",
    headline: "Build Smarter Software with the Power of Artificial Intelligence",
    summary: "Intelligent applications powered by modern AI, large language models and advanced automation.",
    intro: "We help businesses integrate Generative AI and large language models into software for practical business needs.",
    overview: "We work with you to define AI features for a new product or existing application, including how people will review and use the results.",
    capabilities: ["Generative AI features in business applications","Language-based interfaces for software","Intelligent search and access to business knowledge","Integration of AI features into existing software"],
    benefits: ["Improved access to business knowledge","Less time spent on repetitive work","Faster information processing"],
    cta: "Explore AI-Powered Solutions",
    focus: [],
    enquiryOption: "Generative AI & Intelligent Software Development",
    seoDescription: "Intelligent applications powered by modern AI, large language models and advanced automation.",
  },
  {
    slug: "website-development",
    category: "software",
    title: "Website Development & Management",
    shortTitle: "Website Development",
    icon: CodeXml,
    summary:
      "Professional business websites designed, built and maintained to give visitors a fast, clear experience that supports growth.",
    intro:
      "We design, develop and maintain professional business websites that deliver excellent user experiences and support business growth. Whether you need a new site, a modern rebuild or a team to look after the one you have, we handle the full lifecycle, from first wireframe to hosting, backups and ongoing updates.",
    capabilities: [
      "Business website development",
      "Custom website development",
      "Website redesign and modernization",
      "Website maintenance and updates",
      "Website performance optimization",
      "Hosting and deployment management",
      "Website backups and availability monitoring",
    ],
    focus: [
      { title: "Built for your audience", text: "Clear structure, responsive layouts and accessible design so visitors find what they need on any device." },
      { title: "Fast and dependable", text: "Performance tuning, sensible hosting choices and monitoring that keep the site quick and available." },
      { title: "Looked after long term", text: "Content updates, software patches and backups handled on a schedule agreed with you." },
    ],
    enquiryOption: "Website Development",
    seoDescription:
      "Business and custom website development, redesign, maintenance, performance optimization, hosting and monitoring from QuantumPath Digital Solutions.",
  },
  {
    slug: "cloud-infrastructure-management",
    category: "infrastructure",
    title: "Cloud Infrastructure Management",
    shortTitle: "Cloud Management",
    icon: CloudCog,
    summary:
      "Deployment, management, monitoring and optimization of cloud environments on AWS, Google Cloud and Microsoft Azure.",
    intro:
      "We help businesses deploy, manage, monitor and optimize their cloud environments across the three major platforms: AWS, Google Cloud Platform and Microsoft Azure. From an initial migration to day-to-day administration, we keep infrastructure secure, observable and cost-aware.",
    capabilities: [
      "Cloud infrastructure setup and management",
      "Cloud migration and deployment",
      "Virtual machine and server management",
      "Cloud monitoring and optimization",
      "Identity and access management",
      "Cloud security configuration",
      "Backup and disaster recovery",
      "Infrastructure maintenance",
      "Cloud cost optimization",
    ],
    focus: [
      { title: "Multi-cloud coverage", text: "One team supporting workloads on AWS, Google Cloud and Microsoft Azure, together or separately." },
      { title: "Secure by configuration", text: "Least-privilege access, hardened networking and backup policies set up from the start." },
      { title: "Spend under control", text: "Right-sizing, scheduling and regular reviews so you pay for what you actually use." },
    ],
    enquiryOption: "Cloud Infrastructure Management",
    seoDescription:
      "Cloud infrastructure management for AWS, Google Cloud and Microsoft Azure: migration, monitoring, IAM, security configuration, backup, disaster recovery and cost optimization.",
  },
  {
    slug: "automation-ai-solutions",
    category: "ai",
    title: "Automation & AI Solutions",
    shortTitle: "Automation & AI",
    icon: Workflow,
    summary:
      "Workflow optimization and application integration that reduce repetitive work and improve day-to-day operations.",
    intro:
      "We help organizations reduce manual work through automation and intelligent technology solutions. We map how work actually flows through your business, then connect your applications and automate the repetitive steps, using AI-assisted workflows where they genuinely add value.",
    capabilities: [
      "Business process automation",
      "Workflow automation",
      "IT operations automation",
      "Administrative task automation",
      "AI-assisted business workflows",
      "Integration between business applications",
      "Automated operational reporting",
      "Automation of repetitive operational tasks",
    ],
    focus: [
      { title: "Process first", text: "We document the current workflow before automating it, so the result fits how your team works." },
      { title: "Connected applications", text: "Data moves between your business tools automatically instead of being re-keyed by hand." },
      { title: "Operational visibility", text: "Automate routine reporting and use AI-assisted steps where they fit an established workflow." },
    ],
    enquiryOption: "Automation & AI Solutions",
    seoDescription:
      "Business process and workflow automation, IT operations automation, application integration and AI-assisted business workflows.",
  },
  {
    slug: "cybersecurity",
    category: "security",
    title: "Cybersecurity & Vulnerability Management",
    shortTitle: "Cybersecurity",
    icon: ScanSearch,
    summary:
      "Vulnerability assessment, configuration reviews, hardening and patching that make security part of everyday IT operations.",
    intro:
      "Security is an essential part of every business's technology environment. As a security-conscious technology management partner, we identify weaknesses, fix configuration gaps and keep systems patched, so protection is built into how your environment is run rather than added as an afterthought.",
    capabilities: [
      "Vulnerability assessment and management",
      "Security configuration reviews",
      "Server security hardening",
      "Cloud security reviews",
      "Access and permission management",
      "Firewall and network security configuration",
      "Security patch management",
      "Endpoint and system security",
      "Backup and recovery planning",
      "Security monitoring and remediation support",
    ],
    focus: [
      { title: "Find the gaps", text: "Structured assessments and configuration reviews across servers, cloud accounts and endpoints." },
      { title: "Close them properly", text: "Prioritized remediation: hardening, patching and permission clean-up, tracked to completion." },
      { title: "Stay ready", text: "Ongoing monitoring plus tested backup and recovery plans for when something does go wrong." },
    ],
    enquiryOption: "Cybersecurity",
    seoDescription:
      "Vulnerability assessment and management, security configuration reviews, server hardening, patch management, firewall configuration and security monitoring.",
  },
  {
    slug: "managed-it-support",
    category: "infrastructure",
    title: "Managed IT & System Support",
    shortTitle: "Managed IT Support",
    icon: LifeBuoy,
    summary:
      "Dependable system administration, troubleshooting and remote support for Windows and Linux environments.",
    intro:
      "We provide businesses with dependable technical support and operational assistance. Our engineers take care of system administration, user access, software and devices, and respond when something needs fixing, so your team can stay focused on its work.",
    capabilities: [
      "IT system administration",
      "Server administration",
      "Windows and Linux system support",
      "User and access management",
      "Software installation and configuration",
      "Infrastructure troubleshooting",
      "System maintenance and monitoring",
      "Device and endpoint management",
      "Remote technical support",
    ],
    focus: [
      { title: "One point of contact", text: "A single team that knows your environment across systems, users and devices." },
      { title: "Proactive maintenance", text: "Routine checks and monitoring that catch issues before they interrupt work." },
      { title: "Remote by default", text: "Fast remote assistance for troubleshooting, configuration and user requests." },
    ],
    enquiryOption: "Managed IT Support",
    seoDescription:
      "Managed IT and system support: system and server administration, Windows and Linux support, endpoint management, troubleshooting and remote technical support.",
  },
  {
    slug: "business-email-collaboration",
    category: "infrastructure",
    title: "Business Email & Collaboration Management",
    shortTitle: "Email Management",
    icon: MailCheck,
    summary:
      "Setup, migration and administration of Google Workspace, Microsoft 365 and Zoho Mail, with email authentication done right.",
    intro:
      "We help organizations manage professional business email systems and collaboration platforms. From first setup and migration to everyday user administration, we keep mail flowing, mailboxes organized and your domain protected with correctly configured SPF, DKIM and DMARC.",
    capabilities: [
      "Business email setup and administration",
      "Google Workspace management",
      "Microsoft 365 administration",
      "Zoho Mail management",
      "Email migration and configuration",
      "SPF, DKIM and DMARC configuration",
      "Email security and deliverability support",
      "User and mailbox management",
      "Shared mailboxes and group management",
      "Email backup and administration",
    ],
    focus: [
      { title: "Platform expertise", text: "Day-to-day administration across Google Workspace, Microsoft 365 and Zoho Mail." },
      { title: "Mail that arrives", text: "Domain authentication and deliverability checks that keep messages out of spam folders." },
      { title: "Smooth migrations", text: "Planned moves between providers with mailboxes, aliases and groups carried across." },
    ],
    enquiryOption: "Business Email Management",
    seoDescription:
      "Business email and collaboration management: Google Workspace, Microsoft 365 and Zoho Mail administration, migration, SPF/DKIM/DMARC and deliverability.",
  },
  {
    slug: "server-infrastructure-security",
    category: "security",
    title: "Server & Infrastructure Security",
    shortTitle: "Server Security",
    icon: ServerCog,
    summary:
      "Secure, well-maintained Linux, Windows and cloud servers: hardened, patched, monitored and backed up.",
    intro:
      "We provide secure and reliable server and infrastructure management. Whether your servers run on-premises or in the cloud, we harden them, keep them patched, control who can access them and watch their health and performance.",
    capabilities: [
      "Linux and Windows server management",
      "Cloud server administration",
      "Server hardening",
      "Firewall configuration",
      "Security updates and patching",
      "Infrastructure monitoring",
      "Backup management",
      "Access control and identity protection",
      "Server performance optimization",
    ],
    focus: [
      { title: "Hardened baselines", text: "Servers configured to a documented security baseline and kept to it." },
      { title: "Patched and monitored", text: "Scheduled updates with health, capacity and availability monitoring." },
      { title: "Controlled access", text: "Identity protection and access controls that limit who can reach critical systems." },
    ],
    enquiryOption: "Server Management",
    seoDescription:
      "Linux, Windows and cloud server management with hardening, firewall configuration, patching, monitoring, backup and access control.",
  },
];

export const serviceGroups = serviceCategories.map((category) => ({
  ...category,
  services: services.filter((service) => service.category === category.id),
}));

export function serviceEnquiryHref(option: Service["enquiryOption"]) {
  return `/contact?service=${encodeURIComponent(option)}#enquiry`;
}

const relatedCategories: Record<ServiceCategory, readonly ServiceCategory[]> = {
  software: ["software", "ai", "infrastructure"],
  ai: ["ai", "software", "infrastructure"],
  infrastructure: ["infrastructure", "security", "software"],
  security: ["security", "infrastructure", "software"],
};

export function relatedServices(service: Service) {
  return relatedCategories[service.category]
    .flatMap((category) => services.filter((item) => item.category === category && item.slug !== service.slug))
    .slice(0, 3);
}

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const enquiryOptions = [
  "Custom Web Application Development",
  "Mobile Application Development",
  "Generative AI & Intelligent Software Development",
  "Cloud Infrastructure Management",
  "Website Development",
  "Website Management",
  "AWS Cloud Management",
  "Google Cloud Management",
  "Microsoft Azure Management",
  "Automation & AI Solutions",
  "Cybersecurity",
  "Business Email Management",
  "Managed IT Support",
  "Server Management",
  "Other",
] as const;

export type CloudPlatform = {
  id: "aws" | "gcp" | "azure";
  name: string;
  fullName: string;
  monogram: string;
  accent: string;
  enquiryOption: (typeof enquiryOptions)[number];
  intro: string;
  areas: { title: string; text: string }[];
};

const area = (infra: string, deploy: string, security: string, monitor: string, backup: string, optimize: string) => [
  { title: "Infrastructure management", text: infra },
  { title: "Deployment & configuration", text: deploy },
  { title: "Security & access management", text: security },
  { title: "Monitoring & maintenance", text: monitor },
  { title: "Backup & recovery", text: backup },
  { title: "Optimization & ongoing support", text: optimize },
];

export const cloudPlatforms: CloudPlatform[] = [
  {
    id: "aws",
    name: "AWS",
    fullName: "Amazon Web Services",
    monogram: "AWS",
    accent: "#FF9900",
    enquiryOption: "AWS Cloud Management",
    intro: "Administration of AWS accounts and workloads, from compute and networking to identity, storage and cost.",
    areas: area(
      "EC2 instances, VPC networking, storage and supporting services set up and administered.",
      "Repeatable deployments and environment configuration for applications and websites.",
      "IAM users, roles and policies, security groups and account-level security settings.",
      "CloudWatch-based monitoring, alerting and routine maintenance of running resources.",
      "Snapshot and backup policies with documented, tested restore procedures.",
      "Right-sizing, reserved capacity reviews and continuing technical support."
    ),
  },
  {
    id: "gcp",
    name: "Google Cloud",
    fullName: "Google Cloud Platform",
    monogram: "GCP",
    accent: "#4285F4",
    enquiryOption: "Google Cloud Management",
    intro: "Management of Google Cloud projects, from Compute Engine and networking to IAM, storage and billing.",
    areas: area(
      "Compute Engine VMs, VPC networks, Cloud Storage and project structure administered.",
      "Configured, consistent deployments across development and production projects.",
      "Cloud IAM roles, service accounts, firewall rules and organization policies.",
      "Cloud Monitoring and Logging dashboards, alerts and scheduled maintenance.",
      "Persistent disk snapshots and storage backups with recovery planning.",
      "Committed-use and sizing reviews, cost visibility and ongoing support."
    ),
  },
  {
    id: "azure",
    name: "Microsoft Azure",
    fullName: "Microsoft Azure",
    monogram: "Az",
    accent: "#0078D4",
    enquiryOption: "Microsoft Azure Management",
    intro: "Administration of Azure subscriptions and resources, closely aligned with Microsoft 365 and Entra ID environments.",
    areas: area(
      "Virtual machines, virtual networks, storage accounts and resource groups administered.",
      "Structured deployments and configuration across subscriptions and environments.",
      "Microsoft Entra ID, role-based access control and network security groups.",
      "Azure Monitor metrics, alerts and planned maintenance of resources.",
      "Azure Backup policies and recovery planning for critical workloads.",
      "Cost Management reviews, resource right-sizing and continuing support."
    ),
  },
];
