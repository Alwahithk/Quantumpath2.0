"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Script from "next/script";
import { useSearchParams } from "next/navigation";
import { LoaderCircle, CircleCheck, Info, Send } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { enquiryOptions } from "@/lib/services";
import { enquiryReasons, getEnquiryReason, type EnquiryReasonId } from "@/lib/enquiry";

type Errors = Partial<Record<keyof ContactInput, string>>;
type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success" }
  | { state: "error"; message: string };

const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

declare global {
  interface Window {
    turnstile?: {
      render: (element: HTMLElement, options: { sitekey: string; theme: "light"; size: "compact" }) => string;
      remove: (id: string) => void;
      reset: (id: string) => void;
    };
  }
}

export function ContactForm() {
  const params = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const challengeRef = useRef<HTMLDivElement>(null);
  const challengeId = useRef<string | null>(null);
  const [challengeReady, setChallengeReady] = useState(false);
  const startedAt = useRef<number>(Date.now());
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [service, setService] = useState<string>("");
  const [reason, setReason] = useState<EnquiryReasonId | "">("");
  const [msgLength, setMsgLength] = useState(0);

  useEffect(() => {
    const requested = params.get("service");
    const validService = requested && (enquiryOptions as readonly string[]).includes(requested) ? requested : "";
    setService(validService);
    // Preselect the reason from ?reason=, the older ?topic=consultation, or a service deep link.
    const requestedReason = getEnquiryReason(params.get("reason") ?? params.get("topic") ?? "")?.id;
    setReason(requestedReason ?? (validService ? "project" : ""));
    startedAt.current = Date.now();
  }, [params]);

  const needsService = getEnquiryReason(reason)?.needsService ?? false;
  const sent = status.state === "success";

  useEffect(() => {
    const widget = window.turnstile;
    if (!turnstileKey || !challengeReady || sent || !challengeRef.current || !widget) return;
    const id = widget.render(challengeRef.current, { sitekey: turnstileKey, theme: "light", size: "compact" });
    challengeId.current = id;
    return () => {
      widget.remove(id);
      challengeId.current = null;
    };
  }, [challengeReady, sent]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.state === "submitting") return;
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries()) as Record<string, string>;

    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactInput;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      const first = Object.keys(next)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus({ state: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          website: raw.website ?? "", // honeypot
          elapsedMs: Date.now() - startedAt.current,
          turnstileToken: raw["cf-turnstile-response"] ?? "",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Errors };
      if (res.ok && data.ok) {
        setStatus({ state: "success" });
        formRef.current?.reset();
        setService("");
        setReason("");
        setMsgLength(0);
        return;
      }
      if (data.fieldErrors) setErrors(data.fieldErrors);
      setStatus({
        state: "error",
        message: data.error || "Something went wrong while sending your message. Please try again shortly.",
      });
      if (challengeId.current !== null) window.turnstile?.reset(challengeId.current);
    } catch {
      if (challengeId.current !== null) window.turnstile?.reset(challengeId.current);
      setStatus({
        state: "error",
        message: "We couldn't reach the server. Please check your connection and try again.",
      });
    }
  }

  if (status.state === "success") {
    return (
      <div role="status" className="flex flex-col items-center rounded-2xl border border-emerald-200 bg-emerald-50/60 px-6 py-14 text-center">
        <CircleCheck aria-hidden className="size-12 text-emerald-600" strokeWidth={1.6} />
        <h3 className="mt-4 text-[22px] font-extrabold">Thank you, your message has been sent.</h3>
        <p className="mt-2 max-w-md text-[15.5px] text-slate-text">
          A member of the QuantumPath team will review your requirements and get back to you.
        </p>
        <button
          type="button"
          onClick={() => {
            startedAt.current = Date.now();
            setStatus({ state: "idle" });
          }}
          className="mt-6 text-[15px] font-semibold text-royal hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  const fieldError = (name: keyof ContactInput) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1.5 text-[13.5px] font-medium text-red-600">
        {errors[name]}
      </p>
    ) : null;

  const aria = (name: keyof ContactInput) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const submitting = status.state === "submitting";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-busy={submitting} className="grid gap-5 sm:grid-cols-2">
      <fieldset className="sm:col-span-2" aria-describedby={errors.reason ? "reason-error" : undefined}>
        <legend className="mb-2.5 block text-[14px] font-semibold text-navy">
          What brings you here? <span className="text-red-600" aria-hidden>*</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {enquiryReasons.map((r) => (
            <label
              key={r.id}
              className={`cursor-pointer rounded-full border px-4 py-2.5 text-[14px] font-semibold transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-electric/20 ${
                reason === r.id
                  ? "border-royal bg-royal text-white"
                  : "border-line bg-white text-navy hover:border-royal/40 hover:text-royal"
              }`}
            >
              <input
                type="radio"
                name="reason"
                value={r.id}
                checked={reason === r.id}
                onChange={() => setReason(r.id)}
                className="sr-only"
                required
              />
              {r.label}
            </label>
          ))}
        </div>
        {fieldError("reason")}
        {reason === "consultation" && (
          <p className="mt-3 rounded-xl bg-royal/[0.06] px-4 py-3 text-[14.5px] text-navy">
            Share a few details below and we&apos;ll get back to you to arrange a time.
          </p>
        )}
      </fieldset>

      <div>
        <label htmlFor="fullName" className="mb-1.5 block text-[14px] font-semibold text-navy">
          Full Name <span className="text-red-600" aria-hidden>*</span>
        </label>
        <input id="fullName" name="fullName" type="text" autoComplete="name" required className="field" {...aria("fullName")} />
        {fieldError("fullName")}
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-[14px] font-semibold text-navy">
          Business Email <span className="text-red-600" aria-hidden>*</span>
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required className="field" {...aria("email")} />
        {fieldError("email")}
      </div>

      <div>
        <label htmlFor="company" className="mb-1.5 block text-[14px] font-semibold text-navy">
          Company Name
        </label>
        <input id="company" name="company" type="text" autoComplete="organization" className="field" {...aria("company")} />
        {fieldError("company")}
      </div>

      <div>
        <label htmlFor="phone" className="mb-1.5 block text-[14px] font-semibold text-navy">
          Phone Number
        </label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className="field" {...aria("phone")} />
        {fieldError("phone")}
      </div>

      {needsService && (
      <div className="sm:col-span-2">
        <label htmlFor="service" className="mb-1.5 block text-[14px] font-semibold text-navy">
          Service Interested In <span className="text-red-600" aria-hidden>*</span>
        </label>
        <select
          id="service"
          name="service"
          required
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%234A5873%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-11"
          {...aria("service")}
        >
          <option value="" disabled>
            Select a service
          </option>
          {enquiryOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        {fieldError("service")}
      </div>
      )}

      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-1.5 block text-[14px] font-semibold text-navy">
          Project Requirements / Message <span className="text-red-600" aria-hidden>*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          maxLength={4000}
          onChange={(e) => setMsgLength(e.target.value.length)}
          placeholder="Tell us what you would like to achieve and any timelines."
          className="field resize-y"
          {...aria("message")}
        />
        <div className="flex justify-between">
          <span>{fieldError("message")}</span>
          <span className="mt-1.5 text-[12.5px] text-slate-text" aria-hidden>
            {msgLength}/4000
          </span>
        </div>
      </div>

      {/* Honeypot: hidden from people, often filled by bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {turnstileKey && (
        <div className="sm:col-span-2">
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" onReady={() => setChallengeReady(true)} />
          <div ref={challengeRef} />
        </div>
      )}

      {status.state === "error" && (
        <div role="alert" className="flex gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-[14.5px] text-red-800 sm:col-span-2">
          <Info aria-hidden className="mt-0.5 size-4.5 shrink-0" />
          <p>{status.message}</p>
        </div>
      )}

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-slate-text">
          Fields marked <span className="text-red-600">*</span> are required. We only use your details to respond to
          your enquiry.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-royal px-7 text-[15px] font-semibold text-white shadow-[0_8px_20px_-8px_rgb(0_98_214/0.6)] transition hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <>
              <LoaderCircle aria-hidden className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send Enquiry <Send aria-hidden className="size-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
