/**
 * "What brings you here?" options on the contact form.
 *
 * Every enquiry goes to site.contact.formRecipients (or CONTACT_TO_EMAIL if set).
 * If a reason's `routeEnv` variable is also set, those inbox(es) get a copy too.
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
