import { WHATSAPP_URL } from "@/lib/constants";
import {
  ESTIMATOR_BESOIN_MAX,
  ESTIMATOR_CITIES,
  ESTIMATOR_PROPERTIES,
  ESTIMATOR_SYSTEM_VALUES,
  ESTIMATOR_SYSTEMS,
  estimatorRequestLines,
  estimatorServiceName,
} from "@/lib/estimator";
import {
  estimateProject,
  formatEstimateRange,
  parsePositiveNumber,
  parseRoomCount,
} from "@/lib/estimator-prices";
import type { ServiceId } from "@/lib/landings/slugs";

/** Cities published on the contact page, plus Autre. */
export const QUOTE_CITIES = [
  "Casablanca",
  "Mohammedia",
  "Bouskoura",
  "Tamaris",
  "Zenata",
  "Rabat",
  "Marrakech",
  "Autre",
] as const;

export const QUOTE_PROJECTS = [
  "Villa",
  "Appartement",
  "Bureau",
  "Commerce",
  "Immeuble / Projet neuf",
  "Autre",
] as const;

/** Services the site actually publishes. The multi-split system is labeled VRF / DRV, as in the navigation. */
export const QUOTE_SERVICES = [
  "Climatisation",
  "VRF / DRV",
  "Ventilation",
  "Extraction d'air",
  "Désenfumage",
  "Traitement d'air",
  "Pompe à chaleur air-eau",
  "Chauffage au sol",
  "Plomberie",
  "Hammam beldi",
  "Maintenance & SAV",
] as const;

export type QuoteService = (typeof QUOTE_SERVICES)[number];

/** Maps every published trade, including city pages, onto the quote form's service list. */
const QUOTE_SERVICE_BY_ID: Record<ServiceId, QuoteService> = {
  climatisation: "Climatisation",
  "climatisation-gainable": "Climatisation",
  "climatisation-vrf": "VRF / DRV",
  "entretien-climatisation": "Maintenance & SAV",
  "contrat-entretien": "Maintenance & SAV",
  ventilation: "Ventilation",
  extraction: "Extraction d'air",
  desenfumage: "Désenfumage",
  "froid-commercial": "Climatisation",
  plomberie: "Plomberie",
  "pompe-a-chaleur": "Pompe à chaleur air-eau",
  "chauffage-au-sol": "Chauffage au sol",
  "hammam-beldi": "Hammam beldi",
  "traitement-air": "Traitement d'air",
};

export function quoteServiceFor(serviceId: ServiceId): QuoteService {
  return QUOTE_SERVICE_BY_ID[serviceId];
}

export const QUOTE_PLAN_NOTE = "Le plan peut être envoyé dans la conversation WhatsApp.";

export const MAX_PLAN_BYTES = 4 * 1024 * 1024;

const PLAN_EXT = /\.(pdf|jpe?g|png|webp|gif|heic|heif)$/i;
const PLAN_MIME = new Set([
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/heic",
  "image/heif",
]);

export type QuoteField =
  | "name"
  | "phone"
  | "city"
  | "project"
  | "service"
  | "surface"
  | "message"
  | "plan"
  | "system"
  | "rooms";

export type QuoteInput = {
  name: string;
  phone: string;
  city: string;
  project: string;
  service: string;
  surface: string;
  message: string;
  /** "estimateur" for the 3-step page. Empty for the contact form. */
  source: string;
  system: string;
  rooms: string;
  range: string;
  /** Path of the page that sent the request, such as /fr/contact. */
  page: string;
  locale: string;
  originService: string;
};

export const QUOTE_FIELD_ERROR: Record<QuoteField, string> = {
  name: "Indiquez votre nom et prénom.",
  phone: "Indiquez un numéro de téléphone ou WhatsApp.",
  city: "Choisissez une ville.",
  project: "Choisissez un type de projet.",
  service: "Choisissez un service.",
  surface: "Ce texte est trop long.",
  message: "Ce message est trop long.",
  plan: "Le fichier doit être un PDF ou une image de 4 Mo maximum.",
  system: "Choisissez un système.",
  rooms: "Indiquez un nombre de pièces, ou laissez le champ vide.",
};

function oneLine(value: string): string {
  return value.replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim();
}

function asChoice<T extends readonly string[]>(value: string, choices: T): T[number] | "" {
  return (choices as readonly string[]).includes(value) ? value : "";
}

export function quoteFromFormData(form: FormData): QuoteInput {
  const source = oneLine(String(form.get("source") ?? "")) === "estimateur" ? "estimateur" : "";
  const system = source ? asChoice(oneLine(String(form.get("system") ?? "")), ESTIMATOR_SYSTEM_VALUES) : "";
  const rooms = source ? oneLine(String(form.get("rooms") ?? "")) : "";
  const maintenanceRaw = source ? oneLine(String(form.get("maintenance") ?? "")) : "";
  const maintenance = maintenanceRaw === "split" || maintenanceRaw === "gainable" ? maintenanceRaw : "";
  const systemId = ESTIMATOR_SYSTEMS.find((item) => item.value === system)?.id ?? "";
  const computed = source
    ? formatEstimateRange(
        estimateProject({
          system: systemId,
          surface: parsePositiveNumber(oneLine(String(form.get("surface") ?? ""))),
          rooms: parseRoomCount(rooms),
          maintenance,
        }),
        {
          ttc: "DH TTC",
          quote: "Sur devis",
          visitQuote: "Sur devis après visite",
          perVisit: "/ visite",
          perYear: "/ an",
        }
      )
    : "";
  const cityRaw = oneLine(String(form.get("city") ?? ""));
  const projectRaw = oneLine(String(form.get("project") ?? ""));
  const originService = asChoice(oneLine(String(form.get("originService") ?? "")), QUOTE_SERVICES);
  const chosenService = source
    ? asChoice(estimatorServiceName(system), QUOTE_SERVICES)
    : asChoice(oneLine(String(form.get("service") ?? "")), QUOTE_SERVICES);
  return {
    name: oneLine(String(form.get("name") ?? "")),
    phone: oneLine(String(form.get("phone") ?? "")),
    city: source ? asChoice(cityRaw, ESTIMATOR_CITIES) : asChoice(cityRaw, QUOTE_CITIES),
    project: source ? asChoice(projectRaw, ESTIMATOR_PROPERTIES) : asChoice(projectRaw, QUOTE_PROJECTS),
    service: chosenService || originService,
    surface: oneLine(String(form.get("surface") ?? "")),
    message: String(form.get("message") ?? "").replace(/\0/g, "").trim(),
    source,
    system,
    rooms,
    range: computed,
    page: oneLine(String(form.get("page") ?? "")).slice(0, 200),
    locale: oneLine(String(form.get("locale") ?? "")).slice(0, 8),
    originService,
  };
}

function validateContactQuote(input: QuoteInput): QuoteField[] {
  const errors: QuoteField[] = [];
  if (input.name.length < 2 || input.name.length > 120) errors.push("name");
  const digits = input.phone.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15 || input.phone.length > 30) errors.push("phone");
  if (!input.city) errors.push("city");
  if (input.surface.length > 120) errors.push("surface");
  if (input.message.length > 2000) errors.push("message");
  return errors;
}

function validateEstimatorQuote(input: QuoteInput): QuoteField[] {
  const errors: QuoteField[] = [];
  if (input.name.length < 2 || input.name.length > 120) errors.push("name");
  const digits = input.phone.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15 || input.phone.length > 30) errors.push("phone");
  if (!input.city) errors.push("city");
  if (input.surface.length > 120) errors.push("surface");
  if (input.message.length > ESTIMATOR_BESOIN_MAX) errors.push("message");
  return errors;
}

export function validateQuote(input: QuoteInput): QuoteField[] {
  if (input.source === "estimateur") return validateEstimatorQuote(input);
  return validateContactQuote(input);
}

export function isAllowedPlan(file: { name: string; type: string; size: number }): boolean {
  if (file.size <= 0 || file.size > MAX_PLAN_BYTES) return false;
  const type = file.type.toLowerCase();
  if (PLAN_MIME.has(type)) return true;
  if ((type === "" || type === "application/octet-stream") && PLAN_EXT.test(file.name)) return true;
  return false;
}

function quoteLines(input: QuoteInput): string[] {
  const lines = [
    `Nom et prénom : ${input.name}`,
    `Téléphone / WhatsApp : ${input.phone}`,
    `Ville : ${input.city}`,
  ];
  if (input.project) lines.push(`Type de projet : ${input.project}`);
  if (input.service) lines.push(`Service souhaité : ${input.service}`);
  if (input.surface) lines.push(`Surface ou nombre de pièces : ${input.surface}`);
  if (input.message) lines.push(`Message : ${input.message}`);
  lines.push(`Page d'origine : ${input.page || "—"}`, `Langue : ${input.locale || "—"}`);
  return lines;
}

export function quoteEmailSubject(input: QuoteInput): string {
  if (input.source === "estimateur") {
    return input.system
      ? `Demande de devis - ${input.system} à ${input.city}`
      : `Demande de devis - ${input.city}`;
  }
  const service = input.service ? ` — ${input.service}` : "";
  return `Demande de devis — ${input.name} — ${input.city}${service}`;
}

export function quoteEmailText(input: QuoteInput, planName: string | null): string {
  if (input.source === "estimateur") {
    return [
      "Demande de devis via le site AEROVENTIS",
      "",
      "Bonjour AEROVENTIS, je demande un devis via votre site.",
      ...estimatorRequestLines({
        project: input.project,
        city: input.city,
        system: input.system,
        surface: input.rooms ? `${input.surface}${input.surface ? ", " : ""}${input.rooms} pièces` : input.surface,
        besoin: input.message,
        range: input.range,
        name: input.name,
        phone: input.phone,
      }),
      `Page d'origine : ${input.page || "—"}`,
      `Langue : ${input.locale || "—"}`,
      "Merci de me recontacter - www.aeroventis.ma",
      `Plan joint : ${planName ?? "non"}`,
    ].join("\n");
  }
  return [
    "Nouvelle demande de devis — site AEROVENTIS",
    "",
    ...quoteLines(input),
    `Plan joint : ${planName ?? "non"}`,
  ].join("\n");
}

/** wa.me link whose text contains every field. The plan itself cannot travel in the URL. */
export function quoteWhatsappUrl(input: QuoteInput): string {
  const lines = [
    "Bonjour AEROVENTIS, je souhaite un devis.",
    "",
    ...quoteLines(input),
    "",
    QUOTE_PLAN_NOTE,
  ];
  let text = lines.join("\n");
  let url = `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
  if (url.length > 1800) {
    text = `${text.slice(0, 500)}\n…\n${QUOTE_PLAN_NOTE}`;
    url = `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
  }
  return url;
}
