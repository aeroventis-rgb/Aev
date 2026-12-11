"use client";

import { type CSSProperties, type FormEvent, type MouseEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { WHATSAPP_URL } from "@/lib/constants";
import {
  ESTIMATOR_BESOIN_MAX,
  ESTIMATOR_CITIES,
  ESTIMATOR_PROPERTIES,
  ESTIMATOR_SYSTEMS,
  estimatorWhatsappUrl,
  type EstimatorSystem,
  type EstimatorSystemId,
} from "@/lib/estimator";
import { quoteFromFormData, validateQuote, type QuoteField } from "@/lib/quote";

type Screen = "bien" | "ville" | "systeme" | "surface" | "besoin" | "resume";

const STEP_OF: Record<Screen, 1 | 2 | 3> = {
  bien: 1,
  ville: 1,
  systeme: 2,
  surface: 2,
  besoin: 2,
  resume: 3,
};

const GROUPS: Record<1 | 2 | 3, Screen[]> = {
  1: ["bien", "ville"],
  2: ["systeme", "surface", "besoin"],
  3: ["resume"],
};

const ERROR_TEXT: Record<string, string> = {
  project: "Choisissez un type de bien.",
  city: "Choisissez une ville.",
  system: "Choisissez un système.",
  surface: "Ce texte est trop long.",
  message: "Cette phrase est trop longue.",
  name: "Indiquez votre nom et prénom.",
  phone: "Indiquez un numéro de téléphone ou WhatsApp.",
};

const fieldClass =
  "mt-2 w-full min-h-14 rounded-2xl border border-brand-navy/20 bg-white px-4 text-base text-brand-navy outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/30";

type Props = {
  headingLevel?: "h1" | "h2";
  /** When set, the section can be targeted by a #devis link. */
  anchorId?: string;
  defaultSystem?: EstimatorSystemId | null;
  embedded?: boolean;
};

function panelClass(screen: Screen, current: Screen): string {
  const group = GROUPS[STEP_OF[current]];
  if (!group.includes(screen)) return "hidden";
  if (current === screen) return "block";
  return "hidden sm:block";
}

function cropStyle(id: EstimatorSystemId): CSSProperties | undefined {
  if (id === "split") return { objectFit: "cover", objectPosition: "96% 34%", transform: "scale(2.8)", transformOrigin: "96% 34%" };
  if (id === "unsure") return { objectFit: "contain", objectPosition: "center" };
  return { objectFit: "cover", objectPosition: "center" };
}

export function QuoteEstimator({ headingLevel = "h1", anchorId, defaultSystem = null, embedded = false }: Props) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);
  const [screen, setScreen] = useState<Screen>("bien");
  const [project, setProject] = useState("");
  const [city, setCity] = useState("");
  const [systemId, setSystemId] = useState<EstimatorSystemId | "">(defaultSystem ?? "");
  const [surface, setSurface] = useState("");
  const [besoin, setBesoin] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const system = ESTIMATOR_SYSTEMS.find((item) => item.id === systemId) ?? null;
  const request = {
    project,
    city,
    system: system?.value ?? "",
    surface: surface.trim(),
    besoin: besoin.trim(),
    name: name.trim(),
    phone: phone.trim(),
  };
  const whatsappUrl = estimatorWhatsappUrl(request);
  const step = STEP_OF[screen];
  const Title = headingLevel;
  const Question = headingLevel === "h1" ? "h2" : "h3";

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    headingRef.current?.focus();
  }, [screen, sent]);

  function clearError(field: string) {
    setErrors((current) => current.filter((item) => item !== field));
  }

  function show(next: string[]) {
    setErrors(next);
    if (next[0]) document.getElementById(`estimator-${next[0]}`)?.focus();
  }

  function formData(): FormData {
    const data = new FormData();
    data.set("source", "estimateur");
    data.set("name", request.name);
    data.set("phone", request.phone);
    data.set("city", request.city);
    data.set("project", request.project);
    data.set("surface", request.surface);
    data.set("system", request.system);
    data.set("message", request.besoin);
    data.set("company", company);
    return data;
  }

  function readyToSend(): boolean {
    const fields = validateQuote(quoteFromFormData(formData()));
    if (fields.length > 0) {
      show(fields);
      if (fields.includes("project")) setScreen("bien");
      else if (fields.includes("city")) setScreen("ville");
      else if (fields.includes("system")) setScreen("systeme");
      return false;
    }
    return true;
  }

  function onContinue() {
    const desktop = window.matchMedia("(min-width: 640px)").matches;
    if (desktop) {
      if (step === 1) {
        const next: string[] = [];
        if (!project) next.push("project");
        if (!city) next.push("city");
        if (next.length > 0) {
          show(next);
          return;
        }
        setErrors([]);
        setScreen("systeme");
        return;
      }
      if (!system) {
        show(["system"]);
        return;
      }
      setErrors([]);
      setScreen("resume");
      return;
    }

    if (screen === "bien") {
      if (!project) {
        show(["project"]);
        return;
      }
      setErrors([]);
      setScreen("ville");
      return;
    }
    if (screen === "ville") {
      if (!city) {
        show(["city"]);
        return;
      }
      setErrors([]);
      setScreen("systeme");
      return;
    }
    if (screen === "systeme") {
      if (!system) {
        show(["system"]);
        return;
      }
      setErrors([]);
      setScreen("surface");
      return;
    }
    if (screen === "surface") {
      if (surface.trim().length > 120) {
        show(["surface"]);
        return;
      }
      setErrors([]);
      setScreen("besoin");
      return;
    }
    if (besoin.trim().length > ESTIMATOR_BESOIN_MAX) {
      show(["message"]);
      return;
    }
    setErrors([]);
    setScreen("resume");
  }

  function goToStep(target: 1 | 2 | 3) {
    if (target === 1) {
      setErrors([]);
      setScreen("bien");
      return;
    }
    if (!project || !city) return;
    if (target === 2) {
      setErrors([]);
      setScreen("systeme");
      return;
    }
    if (!system) return;
    setErrors([]);
    setScreen("resume");
  }

  function onWhatsappClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!readyToSend()) {
      event.preventDefault();
      return;
    }
    if (company.trim()) {
      window.setTimeout(() => setSent(true), 0);
      return;
    }
    const body = formData();
    void fetch("/api/devis", { method: "POST", body, keepalive: true }).catch(() => {});
    window.setTimeout(() => setSent(true), 0);
  }

  async function onEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || sent) return;
    if (!readyToSend()) return;
    if (company.trim()) {
      setSent(true);
      return;
    }
    setPending(true);
    setEmailError(false);
    try {
      const response = await fetch("/api/devis", { method: "POST", body: formData() });
      let payload: { ok?: boolean; delivery?: string; fields?: QuoteField[] } = {};
      try {
        payload = await response.json();
      } catch {
        payload = {};
      }
      if (!response.ok || !payload.ok || payload.delivery !== "email") {
        if (payload.fields && payload.fields.length > 0) show(payload.fields);
        else setEmailError(true);
        return;
      }
      setSent(true);
    } catch {
      setEmailError(true);
    } finally {
      setPending(false);
    }
  }

  const invalid = (field: string) => errors.includes(field);

  return (
    <section id={anchorId} tabIndex={-1} className={`scroll-mt-36 outline-none ${embedded ? "pb-36 pt-4 sm:pb-4" : "mx-auto max-w-3xl px-4 pb-40 pt-6 sm:px-6 sm:pb-16 sm:pt-10"}`}>
      <p className="text-sm font-semibold text-brand-blue">AEROVENTIS</p>
      <Title className="mt-2 text-2xl font-semibold tracking-tight text-brand-navy sm:text-3xl">Votre projet en 30 secondes</Title>

      {sent ? (
        <div className="mt-8">
          <Question ref={headingRef} tabIndex={-1} className="text-xl font-semibold text-brand-navy outline-none">
            Merci
          </Question>
          <p role="status" className="mt-3 text-base leading-relaxed text-brand-navy">
            Merci, votre demande est bien reçue. AEROVENTIS vous recontacte au plus vite, du lundi au samedi de 8 h à 19 h. Fermé le dimanche. Pour une réponse immédiate, écrivez-nous sur WhatsApp au{" "}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-blue underline-offset-4 hover:underline" dir="ltr">
              +212 660 98 96 98
            </a>
            .
          </p>
          <p className="mt-4 text-sm leading-relaxed text-brand-navy/80">
            Si vous avez un plan, vous pouvez l&apos;envoyer sur WhatsApp. Ce n&apos;est pas obligatoire.{" "}
            <a
              href={`${WHATSAPP_URL}?text=${encodeURIComponent("Bonjour AEROVENTIS, je vous envoie mon plan.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-blue underline-offset-4 hover:underline"
            >
              Envoyer un plan
            </a>
          </p>
        </div>
      ) : (
        <>
          <ol className="mt-6 grid grid-cols-3 gap-2" aria-label="Étapes">
            {(
              [
                [1, "Mon bien"],
                [2, "Mon besoin"],
                [3, "Mon résumé"],
              ] as const
            ).map(([number, label]) => {
              const current = step === number;
              const done = step > number;
              return (
                <li key={number}>
                  <button
                    type="button"
                    className={`flex min-h-14 w-full flex-col items-center justify-center rounded-2xl px-1 text-xs font-semibold sm:flex-row sm:gap-2 sm:text-sm ${
                      current ? "bg-brand-blue text-white" : done ? "bg-brand-navy text-white" : "bg-white text-brand-navy ring-1 ring-brand-navy/15"
                    }`}
                    aria-current={current ? "step" : undefined}
                    onClick={() => goToStep(number)}
                  >
                    <span aria-hidden>{number}</span>
                    {label}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className={panelClass("bien", screen)}>
            <Question ref={screen === "bien" ? headingRef : undefined} tabIndex={-1} className="mt-8 text-xl font-semibold text-brand-navy outline-none">
              Quel type de bien ?
            </Question>
            <div className="mt-4 grid grid-cols-2 gap-2" role="group" aria-label="Quel type de bien ?">
              {ESTIMATOR_PROPERTIES.map((item) => (
                <button
                  key={item}
                  id={item === "Villa" ? "estimator-project" : undefined}
                  type="button"
                  aria-pressed={project === item}
                  onClick={() => {
                    setProject(item);
                    clearError("project");
                  }}
                  className={choiceClass(project === item)}
                >
                  {item}
                </button>
              ))}
            </div>
            {invalid("project") ? <FieldError id="estimator-project-error">{ERROR_TEXT.project}</FieldError> : null}
          </div>

          <div className={panelClass("ville", screen)}>
            <Question ref={screen === "ville" ? headingRef : undefined} tabIndex={-1} className="mt-8 text-xl font-semibold text-brand-navy outline-none">
              Dans quelle ville ?
            </Question>
            {screen !== "bien" ? (
              <button type="button" onClick={() => setScreen("bien")} className="mt-3 text-sm font-semibold text-brand-blue sm:hidden">
                Retour
              </button>
            ) : null}
            <label htmlFor="estimator-city" className="sr-only">
              Dans quelle ville ?
            </label>
            <select
              id="estimator-city"
              value={city}
              onChange={(event) => {
                setCity(event.target.value);
                clearError("city");
              }}
              className={fieldClass}
              aria-invalid={invalid("city") || undefined}
            >
              <option value="">Choisir une ville</option>
              {ESTIMATOR_CITIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            {invalid("city") ? <FieldError id="estimator-city-error">{ERROR_TEXT.city}</FieldError> : null}
          </div>

          <div className={panelClass("systeme", screen)}>
            <Question ref={screen === "systeme" ? headingRef : undefined} tabIndex={-1} className="mt-8 text-xl font-semibold text-brand-navy outline-none">
              Quel système ?
            </Question>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {ESTIMATOR_SYSTEMS.map((item) => (
                <SystemChoice
                  key={item.id}
                  system={item}
                  selected={systemId === item.id}
                  onSelect={() => {
                    setSystemId(item.id);
                    clearError("system");
                  }}
                />
              ))}
            </div>
            {invalid("system") ? <FieldError id="estimator-system-error">{ERROR_TEXT.system}</FieldError> : null}
          </div>

          <div className={panelClass("surface", screen)}>
            <Question ref={screen === "surface" ? headingRef : undefined} tabIndex={-1} className="mt-8 text-xl font-semibold text-brand-navy outline-none">
              Surface ou nombre de pièces <span className="font-medium text-brand-navy/70">(facultatif)</span>
            </Question>
            <label htmlFor="estimator-surface" className="sr-only">
              Surface ou nombre de pièces
            </label>
            <input
              id="estimator-surface"
              value={surface}
              maxLength={120}
              placeholder="Ex. : villa 180 m2, 4 pièces"
              onChange={(event) => {
                setSurface(event.target.value);
                clearError("surface");
              }}
              className={fieldClass}
              aria-invalid={invalid("surface") || undefined}
            />
            <p className="mt-2 text-sm text-brand-navy/70">La surface sert uniquement à préparer l&apos;étude.</p>
            {invalid("surface") ? <FieldError id="estimator-surface-error">{ERROR_TEXT.surface}</FieldError> : null}
          </div>

          <div className={panelClass("besoin", screen)}>
            <Question ref={screen === "besoin" ? headingRef : undefined} tabIndex={-1} className="mt-8 text-xl font-semibold text-brand-navy outline-none">
              Votre besoin en une phrase <span className="font-medium text-brand-navy/70">(facultatif)</span>
            </Question>
            <label htmlFor="estimator-message" className="sr-only">
              Votre besoin en une phrase
            </label>
            <textarea
              id="estimator-message"
              value={besoin}
              maxLength={ESTIMATOR_BESOIN_MAX}
              rows={3}
              placeholder="Ex. : Remplacer 2 splits dans le salon / Climatiser une villa neuve à Bouskoura"
              onChange={(event) => {
                setBesoin(event.target.value);
                clearError("message");
              }}
              className={`${fieldClass} min-h-28 py-3`}
              aria-invalid={invalid("message") || undefined}
            />
            {invalid("message") ? <FieldError id="estimator-message-error">{ERROR_TEXT.message}</FieldError> : null}
          </div>

          {screen !== "resume" ? (
            <div className="fixed inset-x-0 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-[61] border-t border-brand-navy/10 bg-white px-4 py-3 sm:static sm:inset-auto sm:z-auto sm:mt-6 sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">
              <button
                type="button"
                onClick={onContinue}
                className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-brand-navy px-6 text-base font-semibold text-white sm:hidden"
              >
                {screen === "besoin" ? "Voir mon résumé" : "Continuer"}
              </button>
              <button
                type="button"
                onClick={onContinue}
                className="hidden min-h-14 items-center justify-center rounded-full bg-brand-navy px-6 text-base font-semibold text-white sm:inline-flex"
              >
                {step === 2 ? "Voir mon résumé" : "Continuer"}
              </button>
            </div>
          ) : null}

          {screen === "resume" ? (
            <div>
              <Question ref={headingRef} tabIndex={-1} className="mt-8 text-xl font-semibold text-brand-navy outline-none">
                Mon résumé
              </Question>
              <dl className="mt-4 divide-y divide-brand-navy/10 rounded-2xl border border-brand-navy/15">
                <SummaryRow label="Bien" value={project} onEdit={() => setScreen("bien")} />
                <SummaryRow label="Ville" value={city} onEdit={() => setScreen("ville")} />
                <SummaryRow label="Système" value={system?.value ?? ""} onEdit={() => setScreen("systeme")} />
                <SummaryRow label="Surface / pièces" value={request.surface || "Non précisé"} onEdit={() => setScreen("surface")} />
                <SummaryRow label="Besoin" value={request.besoin || "Non précisé"} onEdit={() => setScreen("besoin")} />
              </dl>

              <form className="mt-8" noValidate onSubmit={onEmail}>
                <h3 className="text-lg font-semibold text-brand-navy">Vos coordonnées</h3>
                <div aria-hidden="true" className="fixed -left-[10000px] h-px w-px overflow-hidden">
                  <label htmlFor="estimator-company">Société</label>
                  <input id="estimator-company" value={company} onChange={(event) => setCompany(event.target.value)} tabIndex={-1} autoComplete="off" />
                </div>

                <label htmlFor="estimator-name" className="mt-4 block text-sm font-semibold text-brand-navy">
                  Nom et prénom
                  <span aria-hidden="true"> *</span>
                </label>
                <input
                  id="estimator-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={120}
                  value={name}
                  aria-invalid={invalid("name") || undefined}
                  onChange={(event) => {
                    setName(event.target.value);
                    clearError("name");
                  }}
                  className={fieldClass}
                />
                {invalid("name") ? <FieldError id="estimator-name-error">{ERROR_TEXT.name}</FieldError> : null}

                <label htmlFor="estimator-phone" className="mt-4 block text-sm font-semibold text-brand-navy">
                  Téléphone / WhatsApp
                  <span aria-hidden="true"> *</span>
                </label>
                <input
                  id="estimator-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  maxLength={30}
                  dir="ltr"
                  value={phone}
                  aria-invalid={invalid("phone") || undefined}
                  onChange={(event) => {
                    setPhone(event.target.value);
                    clearError("phone");
                  }}
                  className={fieldClass}
                />
                {invalid("phone") ? <FieldError id="estimator-phone-error">{ERROR_TEXT.phone}</FieldError> : null}

                {emailError ? (
                  <p role="status" className="mt-4 text-sm font-semibold text-brand-navy">
                    L&apos;e-mail n&apos;a pas abouti. Le bouton WhatsApp envoie la même demande.
                  </p>
                ) : null}

                <div className="mt-6 grid gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onWhatsappClick}
                    className="inline-flex min-h-14 items-center justify-center rounded-full bg-brand-navy px-5 text-center text-base font-semibold text-white"
                  >
                    Envoyer ma demande sur WhatsApp
                  </a>
                  <button
                    type="submit"
                    disabled={pending}
                    className="inline-flex min-h-14 items-center justify-center rounded-full border border-brand-navy bg-white px-5 text-base font-semibold text-brand-navy disabled:opacity-60"
                  >
                    {pending ? "Envoi…" : "Envoyer par e-mail"}
                  </button>
                </div>
              </form>
            </div>
          ) : null}
        </>
      )}
    </section>
  );
}

function choiceClass(selected: boolean): string {
  return `min-h-14 rounded-2xl border px-2 text-center text-sm font-semibold leading-tight sm:px-4 sm:text-base ${
    selected ? "border-brand-blue bg-[#e7f1fb] text-brand-navy ring-2 ring-brand-blue" : "border-brand-navy/15 bg-white text-brand-navy"
  }`;
}

function SummaryRow({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <div className="grid gap-2 px-4 py-3 sm:grid-cols-[11rem_1fr_auto] sm:items-center">
      <dt className="text-sm text-brand-navy/70">{label}</dt>
      <dd className="text-sm font-semibold text-brand-navy">{value}</dd>
      <dd>
        <button type="button" onClick={onEdit} className="min-h-11 text-sm font-semibold text-brand-blue">
          Modifier
        </button>
      </dd>
    </div>
  );
}

function SystemChoice({
  system,
  selected,
  onSelect,
}: {
  system: EstimatorSystem;
  selected: boolean;
  onSelect: () => void;
}) {
  const media = <SystemMedia system={system} />;
  return (
    <article className={`overflow-hidden rounded-2xl border bg-white ${selected ? "border-brand-blue ring-2 ring-brand-blue" : "border-brand-navy/15"}`}>
      {system.href ? (
        <Link href={system.href} className="block">
          {media}
          <span className="block px-4 py-2 text-sm font-semibold text-brand-blue">Voir la page</span>
        </Link>
      ) : (
        media
      )}
      <button
        id={system.id === "split" ? "estimator-system" : undefined}
        type="button"
        aria-pressed={selected}
        onClick={onSelect}
        className="flex min-h-14 w-full flex-col items-start px-4 py-3 text-start"
      >
        <span className="text-base font-semibold text-brand-navy">{system.label}</span>
        {system.caption ? <span className="mt-1 text-sm font-normal leading-snug text-brand-navy/80">{system.caption}</span> : null}
      </button>
    </article>
  );
}

function SystemMedia({ system }: { system: EstimatorSystem }) {
  return (
    <span className="relative block h-44 overflow-hidden bg-white">
      <Image
        src={system.image}
        alt={system.imageAlt}
        width={1200}
        height={675}
        sizes="(max-width: 640px) 100vw, 360px"
        className="h-full w-full max-w-none"
        style={cropStyle(system.id)}
      />
      {system.videoSrc ? (
        <video className="absolute inset-0 h-full w-full object-cover" src={system.videoSrc} muted playsInline loop autoPlay preload="metadata" />
      ) : null}
    </span>
  );
}

function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} className="mt-2 text-sm font-semibold text-brand-navy">
      {children}
    </p>
  );
}
