/** Official AEROVENTIS presentation slides (05–19), stored as WebP. */
const BRAND_SLIDE_VERSION = "20261231b";

export const BRAND_SLIDES = {
  solutions: `/brand/05-solutions-residentielles-tertiaires.webp?v=${BRAND_SLIDE_VERSION}`,
  reseaux: `/brand/06-reseaux-aerauliques.webp?v=${BRAND_SLIDE_VERSION}`,
  maintenance: `/brand/07-maintenance-sav.webp?v=${BRAND_SLIDE_VERSION}`,
  pourquoi: `/brand/08-pourquoi-choisir.webp?v=${BRAND_SLIDE_VERSION}`,
  qualite: `/brand/09-qualite-securite-conformite.webp?v=${BRAND_SLIDE_VERSION}`,
  engagements: `/brand/10-nos-engagements.webp?v=${BRAND_SLIDE_VERSION}`,
  ventilation: `/brand/11-ventilation-qualite-air.webp?v=${BRAND_SLIDE_VERSION}`,
  gainable: `/brand/12-systemes-gainables.webp?v=${BRAND_SLIDE_VERSION}`,
  exterieur: `/brand/13-unites-exterieures.webp?v=${BRAND_SLIDE_VERSION}`,
  regulation: `/brand/14-regulation-performance.webp?v=${BRAND_SLIDE_VERSION}`,
  installation: `/brand/15-installation-mise-en-oeuvre.webp?v=${BRAND_SLIDE_VERSION}`,
  miseEnService: `/brand/16-mise-en-service.webp?v=${BRAND_SLIDE_VERSION}`,
  preventive: `/brand/17-maintenance-preventive.webp?v=${BRAND_SLIDE_VERSION}`,
  sav: `/brand/18-sav-depannage.webp?v=${BRAND_SLIDE_VERSION}`,
  projets: `/brand/19-realisations-projets.webp?v=${BRAND_SLIDE_VERSION}`,
} as const;

export type BrandSlideKey = keyof typeof BRAND_SLIDES;

/** Alt text for a brand presentation slide. */
export function brandSlideAlt(subject: string): string {
  return `Visuel de présentation AEROVENTIS — ${subject}.`;
}

export function brandSlideCaption(subject: string): string {
  return `Présentation AEROVENTIS : ${subject}.`;
}
