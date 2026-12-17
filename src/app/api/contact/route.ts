import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { getMailConfig, getTransporter, recipientsFor } from "@/lib/mail/mailer";
import { getEnquiryReason } from "@/lib/enquiry";
import { adminNotification, customerAcknowledgement, oneLine, type EnquiryMeta } from "@/lib/mail/templates";

// Nodemailer needs Node's net/tls modules: this route must not run on the Edge runtime.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Two SMTP sends can take a few seconds; give the Vercel function headroom.
export const maxDuration = 30;

/* ---------- simple in-memory rate limit (per server instance) ---------- */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_IP = 5;
const MAX_PER_EMAIL = 3;
const hits = new Map<string, number[]>();

function rateLimited(key: string, max: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > max;
}

async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret, response: token, remoteip: ip });
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json().catch(() => ({}))) as { success?: boolean };
    return data.success === true;
  } catch (err) {
    console.error("[contact] Turnstile verification failed", err);
    return false;
  }
}

const json = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status });

export async function POST(req: Request) {
  // Same-origin check
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      /* malformed origin */
    }
    if (originHost !== host) return json({ ok: false, error: "Invalid request origin." }, 403);
  }

  if (!(req.headers.get("content-type") ?? "").includes("application/json")) {
    return json({ ok: false, error: "Invalid request." }, 415);
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(`ip:${ip}`, MAX_PER_IP)) {
    return json({ ok: false, error: "Too many messages from this connection. Please wait a few minutes and try again." }, 429);
  }

  let body: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 20_000) throw new Error("too large");
    const parsedBody: unknown = JSON.parse(text);
    if (!parsedBody || typeof parsedBody !== "object" || Array.isArray(parsedBody)) throw new Error("not an object");
    body = parsedBody as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Spam checks: honeypot filled, or submitted faster than a person could type.
  const honeypot = typeof body.website === "string" ? body.website : "";
  const elapsed = typeof body.elapsedMs === "number" ? body.elapsedMs : 0;
  if (honeypot.trim() !== "" || elapsed < 3000) {
    return json({ ok: false, error: "Your message looks automated. Please wait a moment and try again." }, 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;
    return json({ ok: false, error: "Please correct the highlighted fields.", fieldErrors }, 422);
  }
  const d = parsed.data;

  // Also limit per recipient, so the acknowledgement can't be used to flood one address.
  if (rateLimited(`email:${d.email.toLowerCase()}`, MAX_PER_EMAIL)) {
    return json({ ok: false, error: "We've already received several messages from this email address. We'll be in touch soon." }, 429);
  }

  if (!(await verifyTurnstile(String(body.turnstileToken ?? ""), ip))) {
    return json({ ok: false, error: "Spam check failed. Please complete the verification and try again." }, 400);
  }

  const { config, missing } = getMailConfig();
  if (!config) {
    console.error(`[contact] Email delivery is not configured. Missing: ${missing.join(", ")}`);
    return json(
      {
        ok: false,
        error:
          "Our online form isn't connected yet, so your message was not sent. Please reach out to us directly using the contact details on this page.",
      },
      503
    );
  }

  const meta: EnquiryMeta = {
    requestType: getEnquiryReason(d.reason)?.label ?? "General enquiry",
    isConsultation: d.reason === "consultation",
    submittedAt: new Date(),
    ip,
    userAgent: oneLine(req.headers.get("user-agent") ?? "").slice(0, 300),
    referer: oneLine(req.headers.get("referer") ?? "").slice(0, 300),
  };
  const transporter = getTransporter(config);
  const customerName = oneLine(d.fullName).replace(/["<>]/g, "");
  // Each "What brings you here?" choice goes to its own inbox (see src/lib/enquiry.ts).
  const recipients = recipientsFor(d.reason, config);

  // 1) Admin notification. This is the step that matters: if it fails, tell the visitor.
  try {
    const mail = adminNotification(d, meta);
    await transporter.sendMail({
      from: config.from,
      to: recipients,
      replyTo: { name: customerName, address: d.email },
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
    });
  } catch (err) {
    console.error("[contact] Admin notification failed:", describeSmtpError(err));
    return json({ ok: false, error: "We couldn't send your message right now. Please try again in a few minutes." }, 502);
  }

  // 2) Acknowledgement to the visitor. The enquiry is already delivered, so a failure here is logged, not shown.
  try {
    const mail = customerAcknowledgement(d, meta);
    await transporter.sendMail({
      from: config.from,
      to: { name: customerName, address: d.email },
      replyTo: recipients[0],
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
      headers: { "Auto-Submitted": "auto-replied", "X-Auto-Response-Suppress": "All" },
    });
  } catch (err) {
    console.error("[contact] Acknowledgement email failed:", describeSmtpError(err));
  }

  return json({ ok: true });
}

/** Logs enough to diagnose SMTP problems without ever printing credentials. */
function describeSmtpError(err: unknown) {
  if (err && typeof err === "object") {
    const e = err as { code?: string; responseCode?: number; command?: string; message?: string };
    return { code: e.code, responseCode: e.responseCode, command: e.command, message: e.message };
  }
  return String(err);
}

export function GET() {
  return json({ ok: false, error: "Method not allowed." }, 405);
}
