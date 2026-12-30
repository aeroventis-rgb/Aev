"use client";

import { type CSSProperties, type FormEvent, type MouseEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { WHATSAPP_URL } from "@/lib/constants";
import {
  ESTIMATOR_CITIES,
  ESTIMATOR_PROPERTIES,
  ESTIMATOR_SYSTEMS,
  estimatorWhatsappUrl,
  type EstimatorSystem,
  type EstimatorSystemId,
} from "@/lib/estimator";
import {
  estimatePower,
  estimateProject,
  formatEstimateRange,
  parsePositiveNumber,
  parseRoomCount,
} from "@/lib/estimator-prices";
import { quoteFromFormData, validateQuote, type QuoteField } from "@/lib/quote";
import { trackEstimateShown, trackFormLeadConversion, trackFormStart, trackFormSubmit } from "@/lib/analytics";

type Screen = "bien" | "systeme" | "surface" | "resultat" | "contact";

const STEP_OF: Record<Screen, 1 | 2 | 3> = {
  bien: 1,
  systeme: 1,
  surface: 1,
  resultat: 2,
  contact: 3,
};

const ERROR_KEY: Record<string, string> = {
  city: "errorCity",
  system: "errorSystem",
  surface: "errorSurface",
  name: "errorName",
  phone: "errorPhone",
};

const PROPERTY_KEY: Record<(typeof ESTIMATOR_PROPERTIES)[number], string> = {
  Villa: "propertyVilla",
  Appartement: "propertyApartment",
  Bureau: "propertyOffice",
  Commerce: "propertyRetail",
  "Immeuble / Projet neuf": "propertyBuilding",
  Autre: "propertyOther",
};

const SYSTEM_LABEL_KEY: Record<EstimatorSystemId, string> = {
  split: "systemSplit",
  multisplit: "systemMultisplit",
  gainable: "systemDucted",
  cassette: "systemCassette",
  vrf: "systemVrf",
  pac: "systemHeatPump",
  ventilation: "systemVentilation",
  entretien: "systemMaintenance",
  unsure: "systemUnsure",
};

const fieldClass =
  "mt-2 w-full min-h-14 rounded-2xl border border-brand-navy/20 bg-white px-4 text-base text-brand-navy outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/30";

type Props = {
  headingLevel?: "h1" | "h2";
  anchorId?: string;
  defaultSystem?: EstimatorSystemId | null;
  embedded?: boolean;
};

function cropStyle(id: EstimatorSystemId): CSSProperties | undefined {
  if (id === "split" || id === "multisplit") return { objectFit: "cover", objectPosition: "96% 34%", transform: "scale(2.8)", transformOrigin: "96% 34%" };
  if (id === "unsure") return { objectFit: "contain", objectPosition: "center" };
  return { objectFit: "cover", objectPosition: "center" };
}

function needsSurface(systemId: EstimatorSystemId | ""): boolean {
  return systemId === "split" || systemId === "multisplit" || systemId === "gainable" || systemId === "cassette" || systemId === "vrf";
}

export function QuoteEstimator({ headingLevel = "h1", anchorId, defaultSystem = null, embedded = false }: Props) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const locale = useLocale();
  const t = useTranslations("Estimator");
  const pathname = usePathname() || "/";
  const originPage = `/${locale}${pathname === "/" ? "" : pathname}`;
  const formStarted = useRef(false);
  const mounted = useRef(false);
  const shownKey = useRef("");
  const [screen, setScreen] = useState<Screen>(defaultSystem ? "surface" : "systeme");
  const [project, setProject] = useState("");
  const [city, setCity] = useState("");
  const [systemId, setSystemId] = useState<EstimatorSystemId | "">(defaultSystem ?? "");
  const [surface, setSurface] = useState("");
  const [rooms, setRooms] = useState("");
  const [maintenance, setMaintenance] = useState<"split" | "gainable" | "">("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const system = ESTIMATOR_SYSTEMS.find((item) => item.id === systemId) ?? null;
  const surfaceValue = parsePositiveNumber(surface);
  const roomValue = parseRoomCount(rooms);
  const estimate = estimateProject({
    system: systemId,
    surface: surfaceValue,
    rooms: roomValue,
    maintenance,
  });
  const rangeLabel = formatEstimateRange(estimate, {
    ttc: t("priceTtc"),
    quote: t("priceQuote"),
    visitQuote: t("priceVisitQuote"),
    perVisit: t("pricePerVisit"),
    perYear: t("pricePerYear"),
  });
  const power = estimate.kind === "range" ? estimatePower({ system: systemId, surface: surfaceValue, rooms: roomValue, maintenance }) : null;
  const powerLabel = power ? formatPowerLabel(power, locale, t) : null;
  const surfaceSummary = [surfaceValue ? `${surfaceValue} m²` : "", roomValue ? `${roomValue} ${t("roomsShort")}` : ""]
    .filter(Boolean)
    .join(", ");
  const request = {
    project,
    city,
    system: system?.value ?? "",
    surface: surfaceSummary,
    besoin: "",
    range: rangeLabel,
    name: name.trim(),
    phone: phone.trim(),
  };
  const whatsappUrl = estimatorWhatsappUrl(request);
  const step = STEP_OF[screen];
  const Title = headingLevel;
  const Question = headingLevel === "h1" ? "h2" : "h3";
  const leadContext = { page: originPage, service: systemId || defaultSystem || "" };

  function markFormStarted() {
    if (formStarted.current) return;
    formStarted.current = true;
    trackFormStart(leadContext);
  }

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    headingRef.current?.focus();
  }, [screen, sent]);

  useEffect(() => {
    if (screen !== "resultat" || !systemId) return;
    const key = `${systemId}|${surfaceSummary}|${rangeLabel}`;
    if (shownKey.current === key) return;
    shownKey.current = key;
    trackEstimateShown({
      system: systemId,
      surface: surfaceSummary || "—",
      range: rangeLabel,
      page: originPage,
    });
  }, [screen, systemId, surfaceSummary, rangeLabel, originPage]);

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
    data.set("surface", surface.trim());
    data.set("rooms", rooms.trim());
    data.set("system", request.system);
    data.set("maintenance", maintenance);
    data.set("range", request.range);
    data.set("message", "");
    data.set("company", company);
    data.set("page", originPage);
    data.set("locale", locale);
    return data;
  }

  function readyToSend(): boolean {
    const fields = validateQuote(quoteFromFormData(formData()));
    if (fields.length > 0) {
      show(fields);
      if (fields.includes("city")) setScreen("contact");
      else if (fields.includes("system")) setScreen("systeme");
      return false;
    }
    return true;
  }

  function goToResult() {
    if (!systemId) {
      show(["system"]);
      setScreen("systeme");
      return;
    }
    if (needsSurface(systemId) && surfaceValue == null) {
      show(["surface"]);
      setScreen("surface");
      return;
    }
    if (systemId === "entretien" && !maintenance) {
      show(["surface"]);
      setScreen("surface");
      return;
    }
    setErrors([]);
    setScreen("resultat");
  }

  function onContinue() {
    if (screen === "bien") {
      setErrors([]);
      setScreen("systeme");
      return;
    }
    if (screen === "systeme") {
      if (!systemId) {
        show(["system"]);
        return;
      }
      setErrors([]);
      setScreen("surface");
      return;
    }
    if (screen === "surface") {
      goToResult();
      return;
    }
    if (screen === "resultat") {
      setErrors([]);
      setScreen("contact");
    }
  }

  function goToStep(target: 1 | 2 | 3) {
    setErrors([]);
    if (target === 1) {
      setScreen("systeme");
      return;
    }
    if (target === 2) {
      goToResult();
      return;
    }
    if (screen === "resultat" || screen === "contact") setScreen("contact");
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
    trackFormSubmit(leadContext);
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
      trackFormSubmit(leadContext);
      trackFormLeadConversion();
      setSent(true);
    } catch {
      setEmailError(true);
    } finally {
      setPending(false);
    }
  }

  const invalid = (field: string) => errors.includes(field);

  return (
    <section id={anchorId} tabIndex={-1} onFocusCapture={markFormStarted} className={`scroll-mt-36 outline-none ${embedded ? "pb-36 pt-4 sm:pb-4" : "mx-auto max-w-3xl px-4 pb-40 pt-6 sm:px-6 sm:pb-16 sm:pt-10"}`}>
      <p className="text-sm font-semibold text-brand-blue">AEROVENTIS</p>
      <Title className="mt-2 text-2xl font-semibold tracking-tight text-brand-navy sm:text-3xl">{t("title")}</Title>

      {sent ? (
        <div className="mt-8">
          <Question ref={headingRef} tabIndex={-1} className="text-xl font-semibold text-brand-navy outline-none">
            {t("thanksTitle")}
          </Question>
          <p role="status" className="mt-3 text-base leading-relaxed text-brand-navy">
            {t("thanks").split("+212 660 98 96 98")[0]}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-blue underline-offset-4 hover:underline" dir="ltr">
              +212 660 98 96 98
            </a>
            {t("thanks").split("+212 660 98 96 98")[1] ?? ""}
          </p>
        </div>
      ) : (
        <>
          <ol className="mt-6 grid grid-cols-3 gap-2" aria-label={t("steps")}>
            {(
              [
                [1, t("stepNeed")],
                [2, t("stepEstimate")],
                [3, t("stepContact")],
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

          {screen === "bien" ? (
            <div>
              <Question ref={headingRef} tabIndex={-1} className="mt-8 text-xl font-semibold text-brand-navy outline-none">
                {t("propertyQuestion")}
              </Question>
              <div className="mt-4 grid grid-cols-2 gap-2" role="group" aria-label={t("propertyQuestion")}>
                {ESTIMATOR_PROPERTIES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={project === item}
                    onClick={() => setProject(item)}
                    className={choiceClass(project === item)}
                  >
                    {t(PROPERTY_KEY[item])}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {screen === "systeme" ? (
            <div>
              <Question ref={headingRef} tabIndex={-1} className="mt-8 text-xl font-semibold text-brand-navy outline-none">
                {t("systemQuestion")}
              </Question>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {ESTIMATOR_SYSTEMS.map((item) => (
                  <SystemChoice
                    key={item.id}
                    system={item}
                    selected={systemId === item.id}
                    label={t(SYSTEM_LABEL_KEY[item.id])}
                    caption={item.id === "gainable" ? t("ductedCaption") : item.id === "unsure" ? t("systemUnsureCaption") : item.caption}
                    viewPage={item.href === "/pompe-a-chaleur-air-eau" ? t("viewHeatPump") : item.href === "/ventilation" ? t("viewVentilation") : t(SYSTEM_LABEL_KEY[item.id])}
                    onSelect={() => {
                      setSystemId(item.id);
                      clearError("system");
                    }}
                  />
                ))}
              </div>
              {invalid("system") ? <FieldError id="estimator-system-error">{t(ERROR_KEY.system)}</FieldError> : null}
            </div>
          ) : null}

          {screen === "surface" ? (
            <div>
              <Question ref={headingRef} tabIndex={-1} className="mt-8 text-xl font-semibold text-brand-navy outline-none">
                {systemId === "entretien" ? t("maintenanceQuestion") : t("surfaceQuestion")}
              </Question>
              <button type="button" onClick={() => setScreen("systeme")} className="mt-3 text-sm font-semibold text-brand-blue">
                {t("back")}
              </button>
              {systemId === "entretien" ? (
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button type="button" aria-pressed={maintenance === "split"} onClick={() => setMaintenance("split")} className={choiceClass(maintenance === "split")}>
                    {t("maintenanceSplit")}
                  </button>
                  <button type="button" aria-pressed={maintenance === "gainable"} onClick={() => setMaintenance("gainable")} className={choiceClass(maintenance === "gainable")}>
                    {t("maintenanceDucted")}
                  </button>
                </div>
              ) : (
                <>
                  <label htmlFor="estimator-surface" className="mt-4 block text-sm font-semibold text-brand-navy">
                    {t("surfaceLabel")}
                    {needsSurface(systemId) ? <span aria-hidden="true"> *</span> : <span className="font-medium text-brand-navy/70"> ({t("optional")})</span>}
                  </label>
                  <input
                    id="estimator-surface"
                    inputMode="decimal"
                    value={surface}
                    placeholder={t("surfacePlaceholder")}
                    onChange={(event) => {
                      setSurface(event.target.value);
                      clearError("surface");
                    }}
                    className={fieldClass}
                    aria-invalid={invalid("surface") || undefined}
                  />
                  <label htmlFor="estimator-rooms" className="mt-4 block text-sm font-semibold text-brand-navy">
                    {t("roomsLabel")} <span className="font-medium text-brand-navy/70">({t("optional")})</span>
                  </label>
                  <input
                    id="estimator-rooms"
                    inputMode="numeric"
                    value={rooms}
                    placeholder={t("roomsPlaceholder")}
                    onChange={(event) => setRooms(event.target.value)}
                    className={fieldClass}
                  />
                  <p className="mt-2 text-sm text-brand-navy/70">{t("surfaceHint")}</p>
                </>
              )}
              {invalid("surface") ? <FieldError id="estimator-surface-error">{t("errorSurfaceNeeded")}</FieldError> : null}
            </div>
          ) : null}

          {screen !== "resultat" && screen !== "contact" ? (
            <div className="fixed inset-x-0 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-[61] border-t border-brand-navy/10 bg-white px-4 py-3 sm:static sm:inset-auto sm:z-auto sm:mt-6 sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">
              <button
                type="button"
                onClick={onContinue}
                className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-brand-navy px-6 text-base font-semibold text-white sm:w-auto"
              >
                {screen === "surface" ? t("seeEstimate") : t("continue")}
              </button>
            </div>
          ) : null}

          {screen === "resultat" ? (
            <div>
              <Question ref={headingRef} tabIndex={-1} className="mt-8 text-xl font-semibold text-brand-navy outline-none">
                {t("estimateTitle")}
              </Question>
              <p className="mt-4 text-3xl font-semibold tracking-tight text-brand-navy" dir="ltr">
                {rangeLabel}
              </p>
              {powerLabel ? (
                <p className="mt-3 text-base font-semibold text-brand-navy" dir="ltr">
                  {powerLabel}
                </p>
              ) : null}
              {power ? (
                <p className="mt-1 text-sm leading-relaxed text-brand-navy/75">{t("estimatePowerRule", { watts: power.wattsPerM2 })}</p>
              ) : null}
              <p className="mt-3 text-sm leading-relaxed text-brand-navy/80">{t("estimateDisclaimer")}</p>
              <dl className="mt-6 divide-y divide-brand-navy/10 rounded-2xl border border-brand-navy/15">
                <SummaryRow label={t("summarySystem")} value={system ? t(SYSTEM_LABEL_KEY[system.id]) : ""} fallback={t("unspecified")} editLabel={t("edit")} onEdit={() => setScreen("systeme")} />
                <SummaryRow label={t("summarySurface")} value={surfaceSummary} fallback={t("unspecified")} editLabel={t("edit")} onEdit={() => setScreen("surface")} />
              </dl>
              <button
                type="button"
                onClick={() => setScreen("contact")}
                className="mt-6 inline-flex min-h-14 w-full items-center justify-center rounded-full bg-brand-navy px-6 text-base font-semibold text-white sm:w-auto"
              >
                {t("askQuote")}
              </button>
            </div>
          ) : null}

          {screen === "contact" ? (
            <div>
              <Question ref={headingRef} tabIndex={-1} className="mt-8 text-xl font-semibold text-brand-navy outline-none">
                {t("contactTitle")}
              </Question>
              <p className="mt-2 text-sm font-semibold text-brand-navy" dir="ltr">
                {rangeLabel}
              </p>
              {powerLabel ? (
                <p className="mt-1 text-sm font-semibold text-brand-navy" dir="ltr">
                  {powerLabel}
                </p>
              ) : null}
              <p className="mt-1 text-sm text-brand-navy/75">{t("estimateDisclaimer")}</p>
              <button type="button" onClick={() => setScreen("resultat")} className="mt-3 text-sm font-semibold text-brand-blue">
                {t("back")}
              </button>

              <form className="mt-4" noValidate onSubmit={onEmail}>
                <div aria-hidden="true" className="fixed -left-[10000px] h-px w-px overflow-hidden">
                  <label htmlFor="estimator-company">{t("honeypot")}</label>
                  <input id="estimator-company" value={company} onChange={(event) => setCompany(event.target.value)} tabIndex={-1} autoComplete="off" />
                </div>

                <label htmlFor="estimator-name" className="mt-4 block text-sm font-semibold text-brand-navy">
                  {t("name")}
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
                {invalid("name") ? <FieldError id="estimator-name-error">{t(ERROR_KEY.name)}</FieldError> : null}

                <label htmlFor="estimator-phone" className="mt-4 block text-sm font-semibold text-brand-navy">
                  {t("phone")}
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
                {invalid("phone") ? <FieldError id="estimator-phone-error">{t(ERROR_KEY.phone)}</FieldError> : null}

                <label htmlFor="estimator-city" className="mt-4 block text-sm font-semibold text-brand-navy">
                  {t("cityQuestion")}
                  <span aria-hidden="true"> *</span>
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
                  <option value="">{t("cityChoose")}</option>
                  {ESTIMATOR_CITIES.map((item) => (
                    <option key={item} value={item}>
                      {item === "Autre" ? t("cityOther") : item}
                    </option>
                  ))}
                </select>
                {invalid("city") ? <FieldError id="estimator-city-error">{t(ERROR_KEY.city)}</FieldError> : null}

                {emailError ? (
                  <p role="status" className="mt-4 text-sm font-semibold text-brand-navy">
                    {t("emailFailed")}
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
                    {t("sendWhatsapp")}
                  </a>
                  <button
                    type="submit"
                    disabled={pending}
                    className="inline-flex min-h-14 items-center justify-center rounded-full border border-brand-navy bg-white px-5 text-base font-semibold text-brand-navy disabled:opacity-60"
                  >
                    {pending ? t("sending") : t("sendEmail")}
                  </button>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-brand-navy/75">{t("privacyNote")}</p>
                <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">{t("responseTime")}</p>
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

function SummaryRow({
  label,
  value,
  fallback,
  editLabel,
  onEdit,
}: {
  label: string;
  value: string;
  fallback: string;
  editLabel: string;
  onEdit: () => void;
}) {
  const shown = value.trim() ? value : fallback;
  return (
    <div className="grid gap-2 px-4 py-3 sm:grid-cols-[11rem_1fr_auto] sm:items-center">
      <dt className="text-sm text-brand-navy/70">{label}</dt>
      <dd className="text-sm font-semibold text-brand-navy">{shown}</dd>
      <dd>
        <button type="button" onClick={onEdit} className="min-h-11 text-sm font-semibold text-brand-blue">
          {editLabel}
        </button>
      </dd>
    </div>
  );
}

function SystemChoice({
  system,
  selected,
  label,
  caption,
  viewPage,
  onSelect,
}: {
  system: EstimatorSystem;
  selected: boolean;
  label: string;
  caption: string;
  viewPage: string;
  onSelect: () => void;
}) {
  const media = <SystemMedia system={system} />;
  return (
    <article className={`overflow-hidden rounded-2xl border bg-white ${selected ? "border-brand-blue ring-2 ring-brand-blue" : "border-brand-navy/15"}`}>
      {system.href ? (
        <Link href={system.href} className="block">
          {media}
          <span className="block px-4 py-2 text-sm font-semibold text-brand-blue">{viewPage}</span>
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
        <span className="text-base font-semibold text-brand-navy">{label}</span>
        {caption ? <span className="mt-1 text-sm font-normal leading-snug text-brand-navy/80">{caption}</span> : null}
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

function formatPowerLabel(
  power: { kw: number; btu: number; unitBtu: number | null; rooms: number | null },
  locale: string,
  t: (key: string, values?: Record<string, string | number>) => string
) {
  const kw = power.kw.toFixed(1).replace(".", locale === "en" ? "." : ",");
  const btu = String(power.btu).replace(/\B(?=(\d{3})+(?!\d))/g, locale === "en" ? "," : " ");
  const base = t("estimatePower", { kw, btu });
  if (power.unitBtu && power.rooms) {
    const unit = String(power.unitBtu).replace(/\B(?=(\d{3})+(?!\d))/g, locale === "en" ? "," : " ");
    return `${base} ${t("estimatePowerRooms", { rooms: power.rooms, unit })}`;
  }
  return base;
}

function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} className="mt-2 text-sm font-semibold text-brand-navy">
      {children}
    </p>
  );
}
