import type { Locale } from "@/i18n/routing";

/**
 * Service × city URLs are `/{service}-{city}`.
 * Hubs omit the city. Only routes with their own copy are registered —
 * unpublished combinations must not be generated as a city-name swap.
 */
export const SERVICE_IDS = [
  "climatisation",
  "climatisation-gainable",
  "climatisation-vrf",
  "entretien-climatisation",
  "contrat-entretien",
  "ventilation",
  "extraction",
  "desenfumage",
  "froid-commercial",
  "plomberie",
  "pompe-a-chaleur",
  "chauffage-au-sol",
  "hammam-beldi",
  "traitement-air",
] as const;

export const CITY_IDS = [
  "casablanca",
  "rabat",
  "marrakech",
  "mohammedia",
  "bouskoura",
  "tamaris",
  "zenata",
] as const;

const AREA_LABEL: Record<CityId, string> = {
  casablanca: "Casablanca",
  rabat: "Rabat",
  marrakech: "Marrakech",
  mohammedia: "Mohammedia",
  bouskoura: "Bouskoura",
  tamaris: "Tamaris",
  zenata: "Zenata",
};

export type ServiceId = (typeof SERVICE_IDS)[number];
export type CityId = (typeof CITY_IDS)[number];

export type LandingRoute = {
  slug: string;
  locales: readonly Locale[];
  label: string;
  priority: number;
};

export function cityServiceSlug(service: ServiceId, city: CityId): string {
  return `${service}-${city}`;
}

export const LANDING_ROUTES: readonly LandingRoute[] = [
  { slug: "climatisation", locales: ["fr", "en", "ar"], label: "Climatisation au Maroc", priority: 0.85 },
  {
    slug: "climatisation-gainable",
    locales: ["fr", "en", "ar"],
    label: "Climatisation gainable",
    priority: 0.85,
  },
  {
    slug: "climatisation-vrf",
    locales: ["fr", "en", "ar"],
    label: "Climatisation VRF / DRV",
    priority: 0.84,
  },
  {
    slug: "climatisation-cassette",
    locales: ["fr", "en", "ar"],
    label: "Climatisation cassette",
    priority: 0.84,
  },
  {
    slug: "froid-commercial",
    locales: ["fr", "en", "ar"],
    label: "Froid commercial",
    priority: 0.84,
  },
  {
    slug: "climatisation-casablanca",
    locales: ["fr", "en", "ar"],
    label: "Climatisation Casablanca",
    priority: 0.8,
  },
  {
    slug: "climatisation-gainable-casablanca",
    locales: ["fr", "en", "ar"],
    label: "Climatisation gainable Casablanca",
    priority: 0.8,
  },
  {
    slug: "climatisation-rabat",
    locales: ["fr", "en", "ar"],
    label: "Climatisation Rabat",
    priority: 0.8,
  },
  {
    slug: "climatisation-marrakech",
    locales: ["fr", "en", "ar"],
    label: "Climatisation Marrakech",
    priority: 0.8,
  },
  {
    slug: "entretien-climatisation-casablanca",
    locales: ["fr", "en", "ar"],
    label: "Entretien climatisation Casablanca",
    priority: 0.8,
  },
  {
    slug: "contrat-entretien",
    locales: ["fr", "en", "ar"],
    label: "Contrat d'entretien",
    priority: 0.82,
  },
  { slug: "ventilation", locales: ["fr", "en", "ar"], label: "Ventilation", priority: 0.85 },
  { slug: "plomberie", locales: ["fr", "en", "ar"], label: "Plomberie", priority: 0.85 },
  { slug: "extraction", locales: ["fr", "en", "ar"], label: "Extraction d'air", priority: 0.82 },
  { slug: "desenfumage", locales: ["fr", "en", "ar"], label: "Désenfumage", priority: 0.82 },
  {
    slug: "pompe-a-chaleur-air-eau",
    locales: ["fr", "en", "ar"],
    label: "Pompe à chaleur air-eau",
    priority: 0.84,
  },
  {
    slug: "chauffage-au-sol",
    locales: ["fr", "en", "ar"],
    label: "Chauffage au sol",
    priority: 0.84,
  },
  {
    slug: "hammam-beldi",
    locales: ["fr", "en", "ar"],
    label: "Hammam beldi",
    priority: 0.84,
  },
  {
    slug: "traitement-air",
    locales: ["fr", "en", "ar"],
    label: "Traitement d'air",
    priority: 0.84,
  },
  ...(["mohammedia", "bouskoura", "tamaris", "zenata"] as const).map(
    (city): LandingRoute => ({
      slug: `climatisation-${city}`,
      locales: ["fr", "en", "ar"],
      label: `Climatisation ${AREA_LABEL[city]}`,
      priority: 0.78,
    })
  ),
  ...CITY_IDS.flatMap((city): LandingRoute[] => [
    {
      slug: `ventilation-${city}`,
      locales: ["fr", "en", "ar"],
      label: `Ventilation ${AREA_LABEL[city]}`,
      priority: 0.74,
    },
    {
      slug: `plomberie-${city}`,
      locales: ["fr", "en", "ar"],
      label: `Plomberie ${AREA_LABEL[city]}`,
      priority: city === "casablanca" || city === "rabat" || city === "marrakech" ? 0.8 : 0.74,
    },
  ]),
];
