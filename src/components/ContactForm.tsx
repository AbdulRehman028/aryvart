"use client";
import { useState, useSyncExternalStore } from "react";
import type { Brand, Locale } from "@/content";
import { contactInterests, getHome, getMessages } from "@/content";
import { PolicyLink } from "./policy/PolicyLink";
import { Select } from "./ring/Select";

const values: readonly string[] = contactInterests;
const subscribe = () => () => {};

export function ContactForm({
  brand = "aryvart",
  locale,
  initialInterest = "",
  product = "",
  plan = "",
  loading = false,
}: {
  brand?: Brand;
  locale: Locale;
  initialInterest?: string;
  product?: string;
  plan?: string;
  /** Locks the placeholder copy, so nothing typed is lost when it is replaced. */
  loading?: boolean;
}) {
  void brand;
  const t = getMessages(locale);
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(data),
          consent: data.get("consent") === "on",
        }),
      });
      if (!response.ok) {
        setError(response.status === 503 ? t.unavailable : t.failure);
        setStatus("error");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setError(t.failure);
      setStatus("error");
    }
  }
  return (
    <form
      className="contact-form"
      onSubmit={submit}
      method="post"
      action="/api/contact"
    >
      <noscript>
        <p className="form-error">
          {locale === "fr"
            ? "Activez JavaScript pour envoyer une demande."
            : "Enable JavaScript to send an enquiry."}
        </p>
      </noscript>
      <fieldset disabled={loading}>
        <p className="form-note">{t.required}</p>
        <div className="form-grid">
          <label>
            {t.name}
            <input
              autoComplete="name"
              name="name"
              required
              minLength={2}
              maxLength={100}
            />
          </label>
          <label>
            {t.email}
            <input
              autoComplete="email"
              name="email"
              type="email"
              required
              maxLength={254}
            />
          </label>
        </div>
        <div className="form-grid">
          <label>
            {t.organisation}
            <input
              autoComplete="organization"
              name="company"
              required
              minLength={2}
              maxLength={160}
            />
          </label>
          <Select
            label={t.interest}
            name="interest"
            placeholder={t.select}
            hint={getHome(locale).selectHint}
            options={values.map((value, index) => ({
              value,
              label: t.options[index],
            }))}
            initial={values.includes(initialInterest) ? initialInterest : ""}
          />
        </div>
        <label>
          {t.message}
          <textarea
            name="message"
            rows={plan ? 12 : 5}
            required
            minLength={20}
            maxLength={4000}
            defaultValue={
              plan ||
              (product
                ? locale === "fr"
                  ? `Je souhaite en savoir plus sur ${product}. `
                  : `I would like to learn more about ${product}. `
                : "")
            }
          />
        </label>
        <div className="honeypot" aria-hidden="true">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <label className="checkbox-label">
          <input type="checkbox" name="consent" required />
          <span>
            {t.consentStart}{" "}
            <PolicyLink policy="privacy" locale={locale}>
              {t.privacy}
            </PolicyLink>{" "}
            {t.consentAnd}{" "}
            <PolicyLink policy="terms" locale={locale}>
              {t.terms}
            </PolicyLink>
            {t.consentEnd}
          </span>
        </label>
        <button
          className="button"
          type="submit"
          disabled={!hydrated || status === "sending"}
        >
          {status === "sending" ? t.sending : t.send}
        </button>
      </fieldset>
      <div aria-live="polite" aria-atomic="true">
        {status === "success" && (
          <p className="form-success" role="status">
            {t.success}
          </p>
        )}
        {status === "error" && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
