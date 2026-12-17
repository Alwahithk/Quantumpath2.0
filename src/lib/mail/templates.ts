import type { ContactInput } from "@/lib/contact-schema";
import { site } from "@/lib/site";

export type EnquiryMeta = {
  /** Label of the "What brings you here?" choice */
  requestType: string;
  isConsultation: boolean;
  submittedAt: Date;
  ip: string;
  userAgent: string;
  referer: string;
};

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Strips characters that have no place in a one-line header value. */
export const oneLine = (s: string) => s.replace(/[\r\n\t\u0000-\u001f\u007f]+/g, " ").trim();

const font = "font-family:Arial,Helvetica,sans-serif";
const NAVY = "#001A3D";
const ROYAL = "#0062D6";
const MUTED = "#3F536D";

function layout(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#F4F7FB">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:12px;border:1px solid #E3E9F2">
    <tr><td style="padding:24px 28px;border-bottom:3px solid ${ROYAL}">
      <div style="${font};font-size:18px;font-weight:bold;color:${NAVY}">${escapeHtml(site.name)}</div>
    </td></tr>
    <tr><td style="padding:28px">
      <h1 style="${font};font-size:20px;color:${NAVY};margin:0 0 16px">${escapeHtml(title)}</h1>
      ${body}
    </td></tr>
    <tr><td style="padding:16px 28px;border-top:1px solid #E3E9F2;${font};font-size:12px;color:${MUTED}">
      ${escapeHtml(site.name)} · <a href="${site.url}" style="color:${ROYAL}">${escapeHtml(site.url.replace(/^https?:\/\//, ""))}</a>
    </td></tr>
  </table></body></html>`;
}

function rowsHtml(rows: [string, string][]) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="${font};font-size:14px;border-collapse:collapse;width:100%">
    ${rows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:6px 16px 6px 0;color:${MUTED};vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:6px 0;color:${NAVY}"><strong>${escapeHtml(v)}</strong></td></tr>`
      )
      .join("")}
  </table>`;
}

/** Notification to the QuantumPath inbox, with every submitted field. */
export function adminNotification(d: ContactInput, meta: EnquiryMeta) {
  const submitted = meta.submittedAt.toUTCString();
  const rows: [string, string][] = [
    ["Name", d.fullName],
    ["Email", d.email],
    ["Company", d.company || "-"],
    ["Phone", d.phone || "-"],
    ["What brings them here", meta.requestType],
    ["Service", d.service || "-"],
    ["Submitted", submitted],
  ];
  const techRows: [string, string][] = [
    ["IP address", meta.ip],
    ["Page", meta.referer || "-"],
    ["Browser", meta.userAgent || "-"],
  ];

  const subject = oneLine(
    `${meta.isConsultation ? "Consultation request" : "New website enquiry"} [${meta.requestType}]${d.service ? `: ${d.service}` : ""} – ${d.fullName}`
  ).slice(0, 200);

  const html = layout(
    meta.isConsultation ? "New consultation request" : "New website enquiry",
    `${rowsHtml(rows)}
     <p style="${font};font-size:14px;color:${MUTED};margin:20px 0 6px">Message</p>
     <div style="${font};font-size:14px;line-height:1.55;color:${NAVY};white-space:pre-wrap;background:#F4F7FB;border-radius:8px;padding:14px 16px">${escapeHtml(d.message)}</div>
     <p style="${font};font-size:13px;color:${MUTED};margin:20px 0 0">Reply to this email to respond to ${escapeHtml(d.fullName)} directly.</p>
     <p style="${font};font-size:12px;color:${MUTED};margin:20px 0 6px">Technical details</p>
     <div style="font-size:12px">${rowsHtml(techRows)}</div>`
  );

  const text = [
    meta.isConsultation ? "New consultation request" : "New website enquiry",
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Message:",
    d.message,
    "",
    "---",
    ...techRows.map(([k, v]) => `${k}: ${v}`),
  ].join("\n");

  return { subject, html, text };
}

/**
 * Acknowledgement to the visitor. It deliberately does NOT repeat the free-text
 * message: anyone can type someone else's address into the form, and echoing
 * arbitrary text would let spammers use our mailbox to relay their content.
 */
export function customerAcknowledgement(d: ContactInput, meta: EnquiryMeta) {
  const firstName = oneLine(d.fullName).split(" ")[0] || "there";
  const subject = `We've received your ${meta.isConsultation ? "consultation request" : "enquiry"} – ${site.shortName}`;
  const summary: [string, string][] = [
    ["Enquiry", meta.requestType],
    ...(d.service ? ([["Service", d.service]] as [string, string][]) : []),
    ["Received", meta.submittedAt.toUTCString()],
  ];

  const html = layout(
    `Thank you, ${firstName}`,
    `<p style="${font};font-size:15px;line-height:1.6;color:${NAVY};margin:0 0 14px">
       Thanks for contacting ${escapeHtml(site.name)}. This is an automatic confirmation that we've received your
       ${meta.isConsultation ? "consultation request" : "enquiry"}.
     </p>
     <p style="${font};font-size:15px;line-height:1.6;color:${NAVY};margin:0 0 20px">
       A member of our team will review your requirements and get back to you shortly. If you need to add anything,
       simply reply to this email.
     </p>
     ${rowsHtml(summary)}
     <p style="${font};font-size:14px;line-height:1.6;color:${MUTED};margin:24px 0 0">
       Kind regards,<br/>The ${escapeHtml(site.shortName)} team<br/>
       <a href="mailto:${site.contact.email}" style="color:${ROYAL}">${site.contact.email}</a> · ${escapeHtml(site.contact.phone)}
     </p>
     <p style="${font};font-size:12px;line-height:1.5;color:${MUTED};margin:24px 0 0">
       You received this message because this email address was entered in the contact form on ${escapeHtml(site.url.replace(/^https?:\/\//, ""))}.
       If that wasn't you, you can ignore this email.
     </p>`
  );

  const text = [
    `Thank you, ${firstName}`,
    "",
    `Thanks for contacting ${site.name}. This is an automatic confirmation that we've received your ${
      meta.isConsultation ? "consultation request" : "enquiry"
    }.`,
    "A member of our team will review your requirements and get back to you shortly. If you need to add anything, simply reply to this email.",
    "",
    ...summary.map(([k, v]) => `${k}: ${v}`),
    "",
    "Kind regards,",
    `The ${site.shortName} team`,
    `${site.contact.email} · ${site.contact.phone}`,
    "",
    `You received this message because this email address was entered in the contact form on ${site.url.replace(/^https?:\/\//, "")}. If that wasn't you, you can ignore this email.`,
  ].join("\n");

  return { subject, html, text };
}
