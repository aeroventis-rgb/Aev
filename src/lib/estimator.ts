import { WHATSAPP_URL } from "@/lib/constants";
import type { ServiceId } from "@/lib/landings/slugs";

/** Step 1 choices. Same words as the detailed quote form. */
export const ESTIMATOR_PROPERTIES = [
  "Villa",
  "Appartement",
  "Bureau",
  "Commerce",
  "Immeuble / Projet neuf",
  "Autre",
] as const;

/** Step 1 city dropdown. "Autre" is a valid choice. */
export const ESTIMATOR_CITIES = [
  "Casablanca",
  "Mohammedia",
  "Bouskoura",
  "Tamaris",
  "Zenata",
  "Rabat",
  "Marrakech",
  "Autre",
] as const;

export const ESTIMATOR_BESOIN_MAX = 500;

export type EstimatorSystemId =
  | "split"
  | "multisplit"
  | "gainable"
  | "cassette"
  | "vrf"
  | "pac"
  | "ventilation"
  | "entretien"
  | "unsure";

export type EstimatorSystem = {
  id: EstimatorSystemId;
  /** Button label. */
  label: string;
  /** Value sent in the WhatsApp message and the email. */
  value: string;
  caption: string;
  image: string;
  imageAlt: string;
  /**
   * Owner video, as a public path such as "/videos/gainable.mp4".
   * Null keeps the still image in the media slot.
   */
  videoSrc: string | null;
  /** Service page for the media slot. Null when the slot is only a video placeholder. */
  href: "/pompe-a-chaleur-air-eau" | "/ventilation" | null;
  service: "Climatisation" | "VRF / DRV" | "Pompe à chaleur air-eau" | "Ventilation" | "Maintenance & SAV";
};

export const ESTIMATOR_SYSTEMS: readonly EstimatorSystem[] = [
  {
    id: "split",
    label: "Split mural",
    value: "Split mural",
    caption: "",
    image: "/brand/13-unites-exterieures.webp?v=20261231b",
    imageAlt: "Groupe extérieur de climatisation",
    videoSrc: null,
    href: null,
    service: "Climatisation",
  },
  {
    id: "multisplit",
    label: "Multi-split",
    value: "Multi-split",
    caption: "",
    image: "/brand/13-unites-exterieures.webp?v=20261231b",
    imageAlt: "Groupe extérieur de climatisation",
    videoSrc: null,
    href: null,
    service: "Climatisation",
  },
  {
    id: "gainable",
    label: "Gainable",
    value: "Gainable",
    caption:
      "Le confort invisible : aucune unité apparente, l'air frais est diffusé par une fente discrète dans le faux plafond, pièce par pièce.",
    image: "/home/illustration-climatisation.webp",
    imageAlt: "Fente de soufflage dans un faux plafond",
    videoSrc: null,
    href: null,
    service: "Climatisation",
  },
  {
    id: "cassette",
    label: "Cassette",
    value: "Cassette",
    caption: "",
    image: "/home/illustration-diffuseur-cassette.webp",
    imageAlt: "Cassette de climatisation au plafond",
    videoSrc: null,
    href: null,
    service: "Climatisation",
  },
  {
    id: "vrf",
    label: "VRF / DRV",
    value: "VRF / DRV",
    caption: "",
    image: "/home/illustration-realisation-toiture.webp",
    imageAlt: "Groupes extérieurs de climatisation en toiture",
    videoSrc: null,
    href: null,
    service: "VRF / DRV",
  },
  {
    id: "pac",
    label: "Pompe à chaleur air-eau",
    value: "Pompe à chaleur air-eau",
    caption: "",
    image: "/services/pac-air-eau-1.webp",
    imageAlt: "Pompe à chaleur air-eau",
    videoSrc: null,
    href: "/pompe-a-chaleur-air-eau",
    service: "Pompe à chaleur air-eau",
  },
  {
    id: "ventilation",
    label: "Ventilation / Traitement d'air",
    value: "Ventilation / Traitement d'air",
    caption: "",
    image: "/home/illustration-ventilation.webp",
    imageAlt: "Réseau de gaines de ventilation",
    videoSrc: null,
    href: "/ventilation",
    service: "Ventilation",
  },
  {
    id: "entretien",
    label: "Entretien & SAV",
    value: "Entretien & SAV",
    caption: "",
    image: "/home/illustration-maintenance.webp",
    imageAlt: "Contrôle d'un groupe de climatisation",
    videoSrc: null,
    href: null,
    service: "Maintenance & SAV",
  },
  {
    id: "unsure",
    label: "Je ne sais pas",
    value: "AEROVENTIS me conseille",
    caption: "AEROVENTIS me conseille",
    image: "/aeroventis-logo.png?v=20261231b",
    imageAlt: "AEROVENTIS",
    videoSrc: null,
    href: null,
    service: "Climatisation",
  },
];

const SYSTEM_BY_SERVICE: Partial<Record<ServiceId, EstimatorSystemId>> = {
  climatisation: "split",
  "climatisation-gainable": "gainable",
  "climatisation-vrf": "vrf",
  "entretien-climatisation": "entretien",
  "contrat-entretien": "entretien",
  ventilation: "ventilation",
  "traitement-air": "ventilation",
  "pompe-a-chaleur": "pac",
};

export function estimatorSystemFor(serviceId: ServiceId): EstimatorSystemId | null {
  return SYSTEM_BY_SERVICE[serviceId] ?? null;
}

export function estimatorSystemById(id: string): EstimatorSystem | null {
  return ESTIMATOR_SYSTEMS.find((item) => item.id === id) ?? null;
}

export const ESTIMATOR_SYSTEM_VALUES = ESTIMATOR_SYSTEMS.map((item) => item.value);

export function estimatorServiceName(systemValue: string): string {
  return ESTIMATOR_SYSTEMS.find((item) => item.value === systemValue)?.service ?? "";
}

export type EstimatorRequest = {
  project: string;
  city: string;
  system: string;
  surface: string;
  besoin: string;
  range: string;
  name: string;
  phone: string;
};

/** Lines shared by WhatsApp and the quote email. Empty optional fields are left out. */
export function estimatorRequestLines(input: EstimatorRequest): string[] {
  const lines = [`Ville : ${input.city}`];
  if (input.project) lines.unshift(`Bien : ${input.project}`);
  if (input.system) lines.push(`Système : ${input.system}`);
  if (input.surface) lines.push(`Surface / pièces : ${input.surface}`);
  if (input.range) lines.push(`Estimation indicative : ${input.range}`);
  if (input.besoin) lines.push(`Besoin : ${input.besoin}`);
  lines.push(`Nom : ${input.name}`, `Téléphone : ${input.phone}`);
  return lines;
}

export function estimatorWhatsappText(input: EstimatorRequest): string {
  return [
    "Bonjour AEROVENTIS, je demande un devis via votre site.",
    ...estimatorRequestLines(input),
    "Merci de me recontacter - www.aeroventis.ma",
  ].join("\n");
}

/** wa.me link. encodeURIComponent turns newlines into %0A and encodes accents. */
export function estimatorWhatsappUrl(input: EstimatorRequest): string {
  let text = estimatorWhatsappText(input);
  let url = `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
  if (url.length > 1800 && input.besoin) {
    const shorter = { ...input, besoin: `${input.besoin.slice(0, 180)}…` };
    text = estimatorWhatsappText(shorter);
    url = `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
  }
  return url;
}
