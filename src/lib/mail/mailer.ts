/**
 * Server-only SMTP mailer (Zoho Mail via Nodemailer).
 *
 * Import this only from route handlers / server code. It reads secrets from
 * environment variables and must never be bundled into a client component.
 */
import nodemailer, { type Transporter } from "nodemailer";
import { site } from "@/lib/site";
import { getEnquiryReason } from "@/lib/enquiry";

export type MailConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  /** "Name <address>" used as the From header. The address must be the SMTP user (or an alias Zoho allows). */
  from: string;
  /** Inbox(es) that receive new-enquiry notifications. */
  adminTo: string[];
};

const splitAddresses = (v: string | undefined) =>
  (v ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

/** Reads SMTP settings from the environment. Returns null (and the names of missing variables) when incomplete. */
export function getMailConfig(): { config: MailConfig | null; missing: string[] } {
  const host = process.env.SMTP_HOST?.trim() ?? "";
  const user = process.env.SMTP_USER?.trim() ?? "";
  const pass = process.env.SMTP_PASS ?? "";
  const missing = [
    !host && "SMTP_HOST",
    !user && "SMTP_USER",
    !pass && "SMTP_PASS",
  ].filter(Boolean) as string[];
  if (missing.length) return { config: null, missing };

  const port = Number(process.env.SMTP_PORT || 465);
  // Port 465 = implicit TLS; 587 = STARTTLS. SMTP_SECURE overrides if set.
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
  const fromName = (process.env.MAIL_FROM_NAME || site.name).replace(/["\r\n<>]/g, "");
  const fromEnv = splitAddresses(process.env.CONTACT_TO_EMAIL);
  const adminTo = fromEnv.length ? fromEnv : [...site.contact.formRecipients];

  return {
    config: { host, port, secure, user, pass, from: `"${fromName}" <${user}>`, adminTo },
    missing: [],
  };
}

/**
 * Who receives an enquiry: always the main recipients (site.contact.formRecipients, or
 * CONTACT_TO_EMAIL if set), plus the reason's own inbox(es) if configured (e.g. CONTACT_TO_SUPPORT).
 */
export function recipientsFor(reasonId: string, config: MailConfig): string[] {
  const envName = getEnquiryReason(reasonId)?.routeEnv;
  const routed = envName ? splitAddresses(process.env[envName]) : [];
  const seen = new Set<string>();
  return [...config.adminTo, ...routed].filter((a) => {
    const key = a.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// Reused across warm invocations of the same serverless instance. Not pooled:
// on Vercel each invocation may be frozen afterwards, so a plain connection per send is safer.
let cached: { key: string; transporter: Transporter } | null = null;

export function getTransporter(config: MailConfig): Transporter {
  const key = `${config.host}:${config.port}:${config.secure}:${config.user}`;
  if (cached?.key === key) return cached.transporter;
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    requireTLS: !config.secure, // never fall back to plain text on 587
    auth: { user: config.user, pass: config.pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    tls: { minVersion: "TLSv1.2", servername: config.host },
  });
  cached = { key, transporter };
  return transporter;
}
