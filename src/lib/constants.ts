export const PHONE_DISPLAY = "06 60 98 96 98";
export const PHONE_E164 = "+212660989698";
/** Public inbox. Quote notifications go here unless QUOTE_TO_EMAIL is set. */
export const CONTACT_EMAIL = "contact@aeroventis.ma";
export const WHATSAPP_URL = "https://wa.me/212660989698";
export const WHATSAPP_DEVIS_URL = `${WHATSAPP_URL}?text=${encodeURIComponent("Bonjour AEROVENTIS, je souhaite un devis.")}`;
export const QR_CONTACT_URL = WHATSAPP_URL;

/** Official lockup: AV monogram, wordmark, motto, and the four highlighted trades. */
export const BRAND_LOGO_SRC = "/aeroventis-logo.png?v=20261231b";

/**
 * Horizontal header lockup:
 * AV mark, AEROVENTIS wordmark, « CLIMATISATION • VENTILATION • PLOMBERIE », and « MAÎTRISEZ VOTRE CONFORT. ».
 * The four trade icons stay on the square lockup; they are unreadable at header size.
 */
export const BRAND_HEADER_LOGO_SRC = "/aeroventis-logo-horizontal.png?v=20261231b";
export const BRAND_HEADER_LOGO_WIDTH = 1265;
export const BRAND_HEADER_LOGO_HEIGHT = 292;

/** Mark and wordmark from the current lockup. EN/AR render the translated lines as text under this file. */
export const BRAND_HEADER_LOGO_CLEARED_SRC = "/aeroventis-logo-horizontal-wordmark.png?v=20261231c";
export const BRAND_HEADER_LOGO_CLEARED_WIDTH = 1265;
export const BRAND_HEADER_LOGO_CLEARED_HEIGHT = 292;

/** Square lockup with the AV mark and AEROVENTIS, used where the full pictogram logo is too small to read. */
export const BRAND_FOOTER_LOGO_SRC = "/aeroventis-logo-square.png?v=20261231c";
export const BRAND_FOOTER_LOGO_WIDTH = 975;
export const BRAND_FOOTER_LOGO_HEIGHT = 698;

export const HEADER_TAGLINE: Record<"en" | "ar", string> = {
  en: "AIR CONDITIONING • VENTILATION • PLUMBING",
  ar: "التكييف • التهوية • السباكة",
};

export const HEADER_BASELINE: Record<"en" | "ar", string> = {
  en: "MASTER YOUR COMFORT.",
  ar: "تحكّم في راحتك.",
};

/** Same official file in the hero panel. The wider offer (extraction, désenfumage, plomberie) is in the page copy. */
export const BRAND_HERO_POSTER_SRC = "/aeroventis-logo.png?v=20261231b";

/**
 * Partner marks already used on the site, as sharp SVGs in `public/partners`.
 * Width and height match each file's viewBox so the lockups keep their real proportions.
 */
export const PARTNERS = [
  { id: "daikin", name: "Daikin", logo: "/partners/daikin.svg", width: 300, height: 65 },
  { id: "mitsubishi", name: "Mitsubishi Electric", logo: "/partners/mitsubishi.svg", width: 794, height: 242 },
  { id: "lg", name: "LG", logo: "/partners/lg.svg", width: 600, height: 275 },
  { id: "samsung", name: "Samsung", logo: "/partners/samsung.svg", width: 1576, height: 256 },
  { id: "carrier", name: "Carrier", logo: "/partners/carrier.svg", width: 709, height: 285 },
  { id: "midea", name: "Midea", logo: "/partners/midea.svg", width: 3228, height: 1242 },
  { id: "ciat", name: "CIAT", logo: "/partners/ciat.svg", width: 275, height: 138 },
  { id: "fitco", name: "Fitco", logo: "/partners/fitco.svg", width: 422, height: 142 },
  { id: "rtec", name: "RTEC", logo: "/partners/rtec.svg", width: 700, height: 214 },
] as const;

/** Hero backdrop and the homepage plan illustration. Brand slides live in `brand-slides.ts`. */
export const IMAGES = {
  heroVilla: "/hero-background.webp",
  /** Stock floor-plan photo. An illustration, not a client's plan or an AEROVENTIS job site. */
  planIllustration: "/plan-illustration.webp",
} as const;

/**
 * Owner-supplied homepage illustrations (villa hero, service-card bands, diffuser
 * column, réalisations strip). Not identified AEROVENTIS job sites.
 */
export const HOME_ILLUSTRATIONS = {
  hero: "/realisations/bahia-golf-beach.webp",
  climate: "/home/illustration-climatisation.webp",
  ventilation: "/home/illustration-ventilation.webp",
  plumbing: "/home/illustration-plomberie.webp",
  fitout: "/home/illustration-amenagement.webp",
  maintenance: "/home/illustration-maintenance.webp",
  diffuserLinear: "/home/illustration-diffuseur-lineaire.webp",
  diffuserCassette: "/home/illustration-diffuseur-cassette.webp",
  diffuserRound: "/home/illustration-diffuseur-circulaire.webp",
  workVilla: "/home/illustration-realisation-villa.webp",
  workReception: "/home/illustration-realisation-accueil.webp",
  workDining: "/home/illustration-realisation-salle.webp",
  workCare: "/home/illustration-realisation-soin.webp",
  workRoof: "/home/illustration-realisation-toiture.webp",
} as const;

/** Soft brand wash shown in reserved image boxes before the photo paints. */
export const IMAGE_BLUR_DATA_URL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABsSFBcUERsXFhceHBsgKEIrKCUlKFE6PTBCYFVlZF9VXVtqeJmBanGQc1tdhbWGkJ6jq62rZ4C8ybqmx5moq6T/2wBDARweHigjKE4rK06kbl1upKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKT/wAARCAAQABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwCcPHuA+bB744qZowpweoOKqIIEjTFwJCD0VgKsCUOOHZue7VSnJkuKQpjUjI9M0Upj3xAF2Htvoo52HIj/2Q==";

