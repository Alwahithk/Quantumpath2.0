/**
 * "What brings you here?" options on the contact form.
 *
 * Each reason is emailed to the inbox(es) in its `routeEnv` environment variable
 * (comma-separated). If that variable is empty, it falls back to CONTACT_TO_EMAIL,
 * then to the site's main address. Set these in .env.local / your host's settings.
 */
export const enquiryReasons = [
  { id: "project", label: "Start a new project", needsService: true, routeEnv: "CONTACT_TO_SALES" },
  { id: "consultation", label: "Book a free consultation", needsService: true, routeEnv: "CONTACT_TO_SALES" },
  { id: "support", label: "Support for an existing system", needsService: true, routeEnv: "CONTACT_TO_SUPPORT" },
  { id: "partnership", label: "Partnership", needsService: false, routeEnv: "CONTACT_TO_PARTNERSHIPS" },
  { id: "careers", label: "Careers", needsService: false, routeEnv: "CONTACT_TO_CAREERS" },
  { id: "other", label: "Something else", needsService: false, routeEnv: "CONTACT_TO_EMAIL" },
] as const;

export type EnquiryReason = (typeof enquiryReasons)[number];
export type EnquiryReasonId = EnquiryReason["id"];

export const enquiryReasonIds = enquiryReasons.map((r) => r.id) as [EnquiryReasonId, ...EnquiryReasonId[]];

export const getEnquiryReason = (id: string) => enquiryReasons.find((r) => r.id === id);
