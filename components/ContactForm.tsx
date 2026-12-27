"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { form } from "@/content/contact";
import { whatsapp } from "@/content/site";
import { fieldErrors, leadSchema } from "@/lib/validation";
import { whatsappHref } from "@/lib/whatsapp";
import { Button, buttonClass } from "./Button";

type Status = "idle" | "sending" | "success" | "error";

const pick = (value: string | null, options: { value: string }[]) =>
  options.some((o) => o.value === value) ? (value as string) : "";

// Reads ?industry=, ?service= and ?utm_source= (docs/Feature.md F11). Must sit inside <Suspense>.
export function PreselectedContactForm() {
  const params = useSearchParams();
  return (
    <ContactForm
      industry={pick(params.get("industry"), form.industries)}
      service={pick(params.get("service"), form.services)}
      utmSource={params.get("utm_source") ?? undefined}
      initialStatus={params.has("sent") ? "success" : params.has("failed") ? "error" : "idle"}
    />
  );
}

const inputClass =
  "block h-12 w-full rounded-[12px] border border-graphite/70 bg-paper px-4 text-base text-ink placeholder:text-graphite/70 aria-[invalid=true]:border-ember";
const labelClass = "mb-2 block text-sm font-semibold text-ink";

export function ContactForm({
  industry = "",
  service = "",
  utmSource,
  initialStatus = "idle",
}: {
  industry?: string;
  service?: string;
  utmSource?: string;
  initialStatus?: Status; // from ?sent=1 or ?failed=1 after a form posted without JavaScript
}) {
  const [status, setStatus] = useState<Status>(initialStatus);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const data = new FormData(formEl);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const payload = {
      name: text("name"),
      businessName: text("businessName"),
      phone: text("phone"),
      email: text("email"),
      industry: text("industry"),
      service: text("service"),
      message: text("message"),
      consent: data.get("consent") === "on",
      sourcePage: "/contact",
      utmSource,
      company: text("company"),
    };
    // Errors show under their fields; focus moves to the first one so screen readers read it out.
    const showErrors = (fields: Record<string, string>) => {
      setErrors(fields);
      setStatus("idle");
      (formEl.elements.namedItem(Object.keys(fields)[0]) as HTMLElement | null)?.focus();
    };

    // Same schema as the server (docs/Feature.md F11), so most mistakes never leave the browser.
    const parsed = leadSchema.safeParse(payload);
    if (!parsed.success) return showErrors(fieldErrors(parsed.error));

    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) return setStatus("success");
      const body = await res.json().catch(() => null);
      if (res.status === 400 && body?.fields) return showErrors(body.fields);
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-6">
        <p className="text-xl font-semibold text-ink">{form.success}</p>
        <Button href={whatsappHref} external>
          {whatsapp.label}
        </Button>
      </div>
    );
  }

  // Field with its label and the server's error message, if any.
  const field = (name: string, label: string, control: React.ReactNode, optional = false) => (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label} {optional && <span className="font-normal text-graphite">{form.optional}</span>}
      </label>
      {control}
      {errors[name] && (
        <p id={`${name}-error`} className="mt-2 text-sm text-ember">
          {errors[name]}
        </p>
      )}
    </div>
  );
  const aria = (name: string) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    // method="post": if the script hasn't loaded yet, a submit must never put personal data in the URL.
    <form onSubmit={onSubmit} method="post" action="/api/contact" noValidate className="flex flex-col gap-5">
      <h2 className="text-2xl lg:text-[28px]">{form.heading}</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", form.fields.name, <input id="name" name="name" required minLength={2} maxLength={80} autoComplete="name" className={inputClass} {...aria("name")} />)}
        {field(
          "businessName",
          form.fields.businessName,
          <input id="businessName" name="businessName" required minLength={2} maxLength={120} autoComplete="organization" className={inputClass} {...aria("businessName")} />,
        )}
        {field(
          "phone",
          form.fields.phone,
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder={form.fields.phonePlaceholder}
            autoComplete="tel"
            className={inputClass}
            {...aria("phone")}
          />,
        )}
        {field("email", form.fields.email, <input id="email" name="email" type="email" autoComplete="email" className={inputClass} {...aria("email")} />, true)}
        {field(
          "industry",
          form.fields.industry,
          <select id="industry" name="industry" required defaultValue={industry} className={inputClass} {...aria("industry")}>
            <option value="" disabled>
              {form.choose}
            </option>
            {form.industries.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>,
        )}
        {field(
          "service",
          form.fields.service,
          <select id="service" name="service" required defaultValue={service} className={inputClass} {...aria("service")}>
            <option value="" disabled>
              {form.choose}
            </option>
            {form.services.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>,
        )}
      </div>
      {field(
        "message",
        form.fields.message,
        <textarea
          id="message"
          name="message"
          maxLength={1000}
          rows={4}
          placeholder={form.fields.messagePlaceholder}
          className={`${inputClass} h-auto py-3`}
          {...aria("message")}
        />,
        true,
      )}

      {/* Honeypot (docs/API.md): hidden from people, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm">
          <input name="consent" type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-signal" {...aria("consent")} />
          {form.fields.consent}
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-2 text-sm text-ember">
            {errors.consent}
          </p>
        )}
      </div>

      <div aria-live="polite">
        {status === "error" && (
          <p className="mb-4 text-base text-ember">
            {form.error}{" "}
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
              {whatsapp.label}
            </a>
          </p>
        )}
        <button type="submit" disabled={status === "sending"} className={`${buttonClass()} gap-3 disabled:opacity-70`}>
          {status === "sending" && (
            <svg aria-hidden="true" className="size-5 animate-spin motion-reduce:animate-none" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
              <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          )}
          {status === "sending" ? form.sending : form.submit}
        </button>
      </div>
    </form>
  );
}
