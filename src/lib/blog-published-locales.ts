import type { Locale } from "@/i18n/routing";

/**
 * Locales that publish each blog slug.
 * `blog.ts` checks this map against the markdown files during the build,
 * so a French-only article does not advertise missing translations.
 */
export const publishedBlogLocales: Record<string, readonly Locale[]> = {
  "bilan-thermique-climatisation-local-commercial-rabat": ["fr"],
  "chauffe-eau-villa-marrakech": ["fr"],
  "clim-gainable-multizone-villa-marrakech": ["fr"],
  "clim-gainable-ou-split-mural-villa-rabat": ["fr"],
  "climatisation-bord-de-mer-corrosion-mohammedia": ["fr"],
  "climatisation-gainable-appartement-casablanca": ["fr"],
  "climatisation-gainable-villa-bouskoura": ["fr"],
  "climatisation-gainable-villa-marrakech": ["fr"],
  "climatisation-mohammedia-appartement-villa": ["fr"],
  "climatisation-reversible-chauffage-hiver-tamaris": ["fr"],
  "climatiseur-bruyant-villa-tamaris": ["fr"],
  "climatiseur-fuite-eau-appartement-zenata": ["fr"],
  "climatiseur-ne-refroidit-plus": ["fr"],
  "contrat-maintenance-climatisation-marrakech": ["fr"],
  "depannage-climatisation-rabat": ["fr"],
  "desenfumage-hotel-commerce-marrakech": ["fr"],
  "desenfumage-immeuble-parking-mohammedia": ["fr"],
  "desenfumage-parking-souterrain-residence-bouskoura": ["fr"],
  "entretien-climatisation-hiver-bouskoura": ["fr"],
  "etude-cvc-bureaux-casablanca": ["fr"],
  "etude-cvc-cabinet-medical-bureau-zenata": ["fr"],
  "etude-cvc-villa-neuve-tamaris": ["fr"],
  "extraction-air-atelier-entrepot-mohammedia": ["fr"],
  "extraction-air-cuisine-restaurant-cafe-casablanca": ["fr"],
  "extraction-cuisine-restaurant-zenata": ["fr"],
  "fuite-eau-maison-casablanca": ["fr"],
  "guide-plomberie-villa": ["fr"],
  "humidite-moisissure-appartement-ventilation-zenata": ["fr"],
  "maitrisez-votre-climat": ["fr", "ar", "en"],
  "pression-eau-faible-villa-tamaris": ["fr"],
  "renovation-plomberie-appartement-rabat": ["fr"],
  "ventilation-riad-marrakech": ["fr"],
  "ventilation-salle-de-bain-sans-fenetre-casablanca": ["fr"],
  "ventilation-vmc-villa-rabat": ["fr"],
  "vmc-simple-flux-double-flux-villa-bouskoura": ["fr"],
};
