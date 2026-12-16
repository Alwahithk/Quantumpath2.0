import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* ---------- simple in-memory rate limit (per server instance) ---------- */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const data = (await res.json().catch(() => ({}))) as { success?: boolean };
  return data.success === true;
}

export async function POST(req: Request) {
  // Same-origin check
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403 });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many messages from this connection. Please wait a few minutes and try again." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 20_000) throw new Error("too large");
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Spam checks: honeypot filled, or submitted faster than a person could type.
  const honeypot = typeof body.website === "string" ? body.website : "";
  const elapsed = typeof body.elapsedMs === "number" ? body.elapsedMs : 0;
  if (honeypot.trim() !== "" || elapsed < 3000) {
    return NextResponse.json(
      { ok: false, error: "Your message looks automated. Please wait a moment and try again." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;
    return NextResponse.json({ ok: false, error: "Please correct the highlighted fields.", fieldErrors }, { status: 422 });
  }

  if (!(await verifyTurnstile(String(body.turnstileToken ?? ""), ip))) {
    return NextResponse.json({ ok: false, error: "Spam check failed. Please complete the verification and try again." }, { status: 400 });
  }

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  // Enquiries go to the official inbox unless overridden in the hosting environment.
  const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || site.contact.email;
  const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || "QuantumPath Website <website@quantumpath.digital>";
  if (!RESEND_API_KEY) {
    console.error("[contact] Email delivery is not configured: set RESEND_API_KEY.");
    return NextResponse.json(
      {
        ok: false,
        error:
          "Our online form isn't connected yet, so your message was not sent. Please reach out to us directly using the contact details on this page.",
      },
      { status: 503 }
    );
  }

  const d = parsed.data;
  const isConsultation = body.topic === "consultation";
  const rows: [string, string][] = [
    ["Name", d.fullName],
    ["Email", d.email],
    ["Company", d.company || "-"],
    ["Phone", d.phone || "-"],
    ["Service", d.service],
    ["Request type", isConsultation ? "Consultation" : "General enquiry"],
  ];
  const html = `
    <h2 style="font-family:Arial,sans-serif;color:#001A3D">New website enquiry</h2>
    <table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#3F536D">${k}</td><td style="padding:4px 0"><strong>${escapeHtml(v)}</strong></td></tr>`).join("")}
    </table>
    <p style="font-family:Arial,sans-serif;font-size:14px;color:#3F536D;margin-top:16px">Message</p>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(d.message)}</p>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${d.message}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
        reply_to: d.email,
        subject: `${isConsultation ? "Consultation request" : "Website enquiry"}: ${d.service} – ${d.fullName}`,
        html,
        text,
      }),
    });
    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
      throw new Error("send failed");
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: "We couldn't send your message right now. Please try again in a few minutes." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}

export function GET() {
  return NextResponse.json({ ok: false, error: "Method not allowed." }, { status: 405 });
}
