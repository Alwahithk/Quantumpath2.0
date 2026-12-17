import { z } from "zod";
import { enquiryOptions } from "./services";
import { enquiryReasonIds, getEnquiryReason } from "./enquiry";

const freeMailDomains = ["mailinator.com", "guerrillamail.com", "10minutemail.com", "tempmail.com", "yopmail.com"];

const MAX_LINKS = 3;

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long.")
    .refine((v) => !/[\u0000-\u001f\u007f<>]/.test(v), "Name contains characters that aren't allowed.")
    .refine((v) => !/(https?:\/\/|www\.)/i.test(v), "Please enter your name only."),
  email: z
    .string()
    .trim()
    .max(160, "Email is too long.")
    .email("Please enter a valid business email address.")
    .refine((v) => !freeMailDomains.includes(v.split("@")[1]?.toLowerCase() ?? ""), "Please use a permanent email address."),
  company: z
    .string()
    .trim()
    .max(120, "Company name is too long.")
    .refine((v) => !/[\u0000-\u001f\u007f<>]/.test(v), "Company name contains characters that aren't allowed.")
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long.")
    .regex(/^[+()\-.\s\d]*$/, "Phone number can contain digits, spaces and + ( ) - only.")
    .optional()
    .or(z.literal("")),
  reason: z.enum(enquiryReasonIds, { message: "Please tell us what brings you here." }),
  // Required only for reasons that are about a service (checked below).
  service: z.enum(enquiryOptions).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(20, "Please tell us a little more (at least 20 characters).")
    .max(4000, "Message is too long (4,000 characters max).")
    .refine((v) => (v.match(/https?:\/\/|www\./gi)?.length ?? 0) <= MAX_LINKS, `Please include no more than ${MAX_LINKS} links.`),
}).superRefine((d, ctx) => {
  if (getEnquiryReason(d.reason)?.needsService && !d.service) {
    ctx.addIssue({ code: "custom", path: ["service"], message: "Please choose the service you are interested in." });
  }
});

export type ContactInput = z.infer<typeof contactSchema>;
