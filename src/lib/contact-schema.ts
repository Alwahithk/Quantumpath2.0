import { z } from "zod";
import { enquiryOptions } from "./services";

const freeMailDomains = ["mailinator.com", "guerrillamail.com", "10minutemail.com", "tempmail.com", "yopmail.com"];

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .max(160, "Email is too long.")
    .email("Please enter a valid business email address.")
    .refine((v) => !freeMailDomains.includes(v.split("@")[1]?.toLowerCase() ?? ""), "Please use a permanent email address."),
  company: z.string().trim().max(120, "Company name is too long.").optional().or(z.literal("")),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long.")
    .regex(/^[+()\-.\s\d]*$/, "Phone number can contain digits, spaces and + ( ) - only.")
    .optional()
    .or(z.literal("")),
  service: z.enum(enquiryOptions, { message: "Please choose the service you are interested in." }),
  message: z
    .string()
    .trim()
    .min(20, "Please tell us a little more (at least 20 characters).")
    .max(4000, "Message is too long (4,000 characters max)."),
});

export type ContactInput = z.infer<typeof contactSchema>;
