"use client";

import { FormEvent, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import {
  QUOTE_CITIES,
  QUOTE_FIELD_ERROR,
  QUOTE_PLAN_NOTE,
  QUOTE_PROJECTS,
  QUOTE_SERVICES,
  isAllowedPlan,
  quoteFromFormData,
  quoteWhatsappUrl,
  validateQuote,
  type QuoteField,
  type QuoteService,
} from "@/lib/quote";
import { WHATSAPP_URL } from "@/lib/constants";

type Delivery = "email" | "whatsapp";

const FIELD_ID: Record<QuoteField, string> = {
  name: "quote-name",
  phone: "quote-phone",
  city: "quote-city",
  project: "quote-project",
  service: "quote-service",
  surface: "quote-surface",
  message: "quote-message",
  plan: "quote-plan",
  system: "quote-system",
  rooms: "quote-rooms",
};

const inputClass =
  "mt-1.5 w-full min-h-12 rounded-md border border-brand-silver bg-white px-3 text-base text-brand-ink outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/30";

function openInNewTab(url: string) {
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

const THANKS_PHONE = "+212 660 98 96 98";

type QuoteFormProps = {
  /** Replaces the default title. Service pages use « Demander un Devis ». */
  heading?: string;
  /** Preselects « Service souhaité ». The visitor can still change it. */
  defaultService?: QuoteService;
  /** Defaults to the #devis anchor used by the header. */
  id?: string;
};

export function QuoteForm({ heading = "Formulaire de devis", defaultService, id = "devis" }: QuoteFormProps) {
  const tQuote = useTranslations("Quote");
  const statusId = useId();
  const statusRef = useRef<HTMLParagraphElement>(null);
  const [errors, setErrors] = useState<QuoteField[]>([]);
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<{ delivery: Delivery; url: string } | null>(null);
  const [emailReady, setEmailReady] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/devis", { cache: "no-store" })
      .then((response) => response.json())
      .then((data: { emailConfigured?: boolean }) => {
        if (!cancelled) setEmailReady(Boolean(data.emailConfigured));
      })
      .catch(() => {
        if (!cancelled) setEmailReady(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!result) return;
    statusRef.current?.focus();
  }, [result]);

  function showWhatsapp(url: string) {
    setResult({ delivery: "whatsapp", url });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const quote = quoteFromFormData(data);
    const nextErrors = validateQuote(quote);
    const planEntry = data.get("plan");
    const plan = planEntry instanceof File && planEntry.size > 0 ? planEntry : null;
    const willEmail = emailReady === true;
    if (plan && (willEmail || emailReady === null) && !isAllowedPlan(plan)) {
      nextErrors.push("plan");
    }

    if (nextErrors.length > 0) {
      setErrors(nextErrors);
      const first = document.getElementById(FIELD_ID[nextErrors[0]]);
      first?.focus();
      return;
    }

    setErrors([]);

    if (String(data.get("company") ?? "").trim()) {
      setResult({ delivery: "email", url: "" });
      return;
    }

    if (emailReady === false) {
      const url = quoteWhatsappUrl(quote);
      openInNewTab(url);
      showWhatsapp(url);
      return;
    }

    setPending(true);
    const popup = emailReady === null ? window.open("about:blank", "_blank") : null;
    try {
      const response = await fetch("/api/devis", { method: "POST", body: data });
      let payload: { ok?: boolean; delivery?: Delivery; fields?: QuoteField[] } = {};
      try {
        payload = await response.json();
      } catch {
        payload = {};
      }

      if (!response.ok || !payload.ok) {
        popup?.close();
        if (payload.fields && payload.fields.length > 0) {
          setErrors(payload.fields);
          document.getElementById(FIELD_ID[payload.fields[0]])?.focus();
          return;
        }
        const url = quoteWhatsappUrl(quote);
        if (popup) popup.location.href = url;
        else openInNewTab(url);
        showWhatsapp(url);
        return;
      }

      if (payload.delivery === "whatsapp") {
        const url = quoteWhatsappUrl(quote);
        if (popup) popup.location.href = url;
        else openInNewTab(url);
        showWhatsapp(url);
        return;
      }

      popup?.close();
      setResult({ delivery: "email", url: "" });
    } catch {
      const url = quoteWhatsappUrl(quote);
      if (popup) popup.location.href = url;
      else openInNewTab(url);
      showWhatsapp(url);
    } finally {
      setPending(false);
    }
  }

  const invalid = (field: QuoteField) => errors.includes(field);

  return (
    <section id={id} tabIndex={-1} className="scroll-mt-36 border-t border-brand-silver py-12 outline-none md:py-16">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight text-brand-ink">{heading}</h2>
        <p className="mt-3 text-sm leading-relaxed text-brand-navy/75">
          <LeadMessage text={tQuote("lead")} />
        </p>
        <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">
          Les champs marqués d&apos;une étoile sont obligatoires.
        </p>

        {result ? (
          <div className="mt-8 rounded-md border border-brand-blue/30 bg-[#f4f8fc] p-6">
            <p ref={statusRef} tabIndex={-1} id={statusId} role="status" className="text-base leading-relaxed text-brand-navy outline-none">
              <ThanksMessage text={tQuote("thanks")} />
            </p>
            {result.delivery === "whatsapp" ? (
              <div className="mt-4">
                <p className="text-sm leading-relaxed text-brand-navy/80">{QUOTE_PLAN_NOTE}</p>
                <a
                  href={result.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-12 items-center justify-center rounded-full bg-[#25D366] px-5 text-sm font-semibold text-white"
                >
                  Ouvrir WhatsApp
                </a>
              </div>
            ) : null}
          </div>
        ) : (
          <form className="relative mt-8 grid gap-5 sm:grid-cols-2" noValidate onSubmit={onSubmit}>
            <div aria-hidden="true" className="fixed -left-[10000px] h-px w-px overflow-hidden">
              <label htmlFor="quote-company">Société</label>
              <input id="quote-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            {errors.length > 0 ? (
              <div role="alert" className="rounded-md border border-[#9b1c1c]/30 bg-[#fdf6f6] px-4 py-3 text-sm text-[#9b1c1c] sm:col-span-2">
                Vérifiez les champs indiqués.
              </div>
            ) : null}

            <Field id={FIELD_ID.name} label="Nom et prénom" required error={invalid("name") ? QUOTE_FIELD_ERROR.name : undefined}>
              <input
                id={FIELD_ID.name}
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={120}
                aria-invalid={invalid("name") || undefined}
                aria-describedby={invalid("name") ? `${FIELD_ID.name}-error` : undefined}
                className={inputClass}
              />
            </Field>

            <Field id={FIELD_ID.phone} label="Téléphone / WhatsApp" required error={invalid("phone") ? QUOTE_FIELD_ERROR.phone : undefined}>
              <input
                id={FIELD_ID.phone}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                maxLength={30}
                dir="ltr"
                aria-invalid={invalid("phone") || undefined}
                aria-describedby={invalid("phone") ? `${FIELD_ID.phone}-error` : undefined}
                className={inputClass}
              />
            </Field>

            <Field id={FIELD_ID.city} label="Ville" required error={invalid("city") ? QUOTE_FIELD_ERROR.city : undefined}>
              <select
                id={FIELD_ID.city}
                name="city"
                required
                defaultValue=""
                aria-invalid={invalid("city") || undefined}
                aria-describedby={invalid("city") ? `${FIELD_ID.city}-error` : undefined}
                className={inputClass}
              >
                <option value="">Choisir</option>
                {QUOTE_CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </Field>

            <Field id={FIELD_ID.project} label="Type de projet" required error={invalid("project") ? QUOTE_FIELD_ERROR.project : undefined}>
              <select
                id={FIELD_ID.project}
                name="project"
                required
                defaultValue=""
                aria-invalid={invalid("project") || undefined}
                aria-describedby={invalid("project") ? `${FIELD_ID.project}-error` : undefined}
                className={inputClass}
              >
                <option value="">Choisir</option>
                {QUOTE_PROJECTS.map((project) => (
                  <option key={project} value={project}>
                    {project}
                  </option>
                ))}
              </select>
            </Field>

            <Field id={FIELD_ID.service} label="Service souhaité" required error={invalid("service") ? QUOTE_FIELD_ERROR.service : undefined}>
              <select
                id={FIELD_ID.service}
                name="service"
                required
                defaultValue={defaultService ?? ""}
                aria-invalid={invalid("service") || undefined}
                aria-describedby={invalid("service") ? `${FIELD_ID.service}-error` : undefined}
                className={inputClass}
              >
                <option value="">Choisir</option>
                {QUOTE_SERVICES.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </Field>

            <Field id={FIELD_ID.surface} label="Surface ou nombre de pièces" error={invalid("surface") ? QUOTE_FIELD_ERROR.surface : undefined}>
              <input
                id={FIELD_ID.surface}
                name="surface"
                type="text"
                maxLength={120}
                aria-invalid={invalid("surface") || undefined}
                aria-describedby={invalid("surface") ? `${FIELD_ID.surface}-error` : undefined}
                className={inputClass}
              />
            </Field>

            <Field id={FIELD_ID.message} label="Message" className="sm:col-span-2" error={invalid("message") ? QUOTE_FIELD_ERROR.message : undefined}>
              <textarea
                id={FIELD_ID.message}
                name="message"
                rows={5}
                maxLength={2000}
                aria-invalid={invalid("message") || undefined}
                aria-describedby={invalid("message") ? `${FIELD_ID.message}-error` : undefined}
                className={`${inputClass} min-h-32 py-3`}
              />
            </Field>

            <Field
              id={FIELD_ID.plan}
              label="Joindre un plan"
              className="sm:col-span-2"
              hint="PDF ou image, facultatif."
              error={invalid("plan") ? QUOTE_FIELD_ERROR.plan : undefined}
            >
              <input
                id={FIELD_ID.plan}
                name="plan"
                type="file"
                accept="application/pdf,image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif,.pdf,.jpg,.jpeg,.png,.webp,.gif,.heic,.heif"
                aria-invalid={invalid("plan") || undefined}
                aria-describedby={invalid("plan") ? `${FIELD_ID.plan}-hint ${FIELD_ID.plan}-error` : `${FIELD_ID.plan}-hint`}
                className="mt-1.5 block w-full text-sm text-brand-navy file:me-3 file:min-h-11 file:cursor-pointer file:rounded-md file:border-0 file:bg-brand-navy file:px-4 file:text-sm file:font-semibold file:text-white"
              />
            </Field>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={pending}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand-navy px-6 text-sm font-semibold text-white transition hover:bg-brand-blue disabled:opacity-60 sm:w-auto"
              >
                {pending ? "Envoi…" : "Envoyer ma demande de devis"}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

function LeadMessage({ text }: { text: string }) {
  const [before, after] = text.split("{phone}");
  if (after === undefined) return text;
  return (
    <>
      {before}
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-blue underline-offset-4 hover:underline" dir="ltr">
        {THANKS_PHONE}
      </a>
      {after}
    </>
  );
}

function ThanksMessage({ text }: { text: string }) {
  const [before, after] = text.split(THANKS_PHONE);
  if (after === undefined) return text;
  return (
    <>
      {before}
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-blue underline-offset-4 hover:underline" dir="ltr">
        {THANKS_PHONE}
      </a>
      {after}
    </>
  );
}

function Field({
  id,
  label,
  required,
  hint,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-semibold text-brand-navy">
        {label}
        {required ? (
          <>
            <span aria-hidden="true"> *</span>
            <span className="sr-only"> (obligatoire)</span>
          </>
        ) : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm text-brand-navy/65">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-[#9b1c1c]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
