import type { Locale } from "@/i18n/routing";

type ServiceLink = { href: string; label: Record<Locale, string> };

const CITIES = ["casablanca", "rabat", "marrakech", "mohammedia", "bouskoura", "tamaris", "zenata"] as const;

const CITY_NAME: Record<(typeof CITIES)[number], Record<Locale, string>> = {
  casablanca: { fr: "Casablanca", en: "Casablanca", ar: "الدار البيضاء" },
  rabat: { fr: "Rabat", en: "Rabat", ar: "الرباط" },
  marrakech: { fr: "Marrakech", en: "Marrakech", ar: "مراكش" },
  mohammedia: { fr: "Mohammedia", en: "Mohammedia", ar: "المحمدية" },
  bouskoura: { fr: "Bouskoura", en: "Bouskoura", ar: "بوسكورة" },
  tamaris: { fr: "Tamaris", en: "Tamaris", ar: "تماريس" },
  zenata: { fr: "Zenata", en: "Zenata", ar: "زناتة" },
};

function cityIn(slug: string) {
  return CITIES.find((city) => slug.includes(city)) ?? null;
}

function cityHref(service: "climatisation" | "ventilation" | "plomberie", city: (typeof CITIES)[number] | null) {
  return city ? `/${service}-${city}` : `/${service}`;
}

/** Matching service page for a blog article. The article itself stays a guide, not the master page. */
export function blogServiceLink(slug: string, locale: Locale): { href: string; label: string } | null {
  const city = cityIn(slug);
  const cityLabel = city ? CITY_NAME[city][locale] : null;

  let link: ServiceLink | null = null;

  if (slug.includes("desenfumage")) {
    link = {
      href: "/desenfumage",
      label: { fr: "Désenfumage", en: "Smoke control", ar: "شفط الدخان" },
    };
  } else if (slug.includes("extraction") || slug.includes("hotte")) {
    link = {
      href: "/extraction",
      label: { fr: "Extraction d'air", en: "Air extraction", ar: "شفط الهواء" },
    };
  } else if (slug.includes("contrat-maintenance") || slug.includes("contrat-entretien")) {
    link = {
      href: "/contrat-entretien",
      label: {
        fr: "Contrat d'entretien climatisation et plomberie",
        en: "Maintenance contract for air conditioning and plumbing",
        ar: "عقد صيانة التكييف والسباكة",
      },
    };
  } else if (slug.includes("entretien") || slug.includes("depannage") || slug.includes("ne-refroidit") || slug.includes("fuite-eau-appartement") || slug.includes("bruyant")) {
    link = {
      href: "/entretien-climatisation-casablanca",
      label: {
        fr: "Entretien climatisation Casablanca",
        en: "AC maintenance in Casablanca",
        ar: "صيانة التكييف في الدار البيضاء",
      },
    };
  } else if (slug.includes("gainable") || slug.includes("clim-gainable")) {
    const href = city === "casablanca" ? "/climatisation-gainable-casablanca" : "/climatisation-gainable";
    link = {
      href,
      label:
        city === "casablanca"
          ? {
              fr: "Climatisation gainable à Casablanca",
              en: "Ducted air conditioning in Casablanca",
              ar: "التكييف بالقنوات في الدار البيضاء",
            }
          : { fr: "Climatisation gainable", en: "Ducted air conditioning", ar: "التكييف بالقنوات" },
    };
  } else if (slug.includes("ventilation") || slug.includes("vmc") || slug.includes("humidite") || slug.includes("salle-de-bain")) {
    link = {
      href: cityHref("ventilation", city),
      label: cityLabel
        ? { fr: `Ventilation à ${cityLabel}`, en: `Ventilation in ${cityLabel}`, ar: `التهوية في ${cityLabel}` }
        : { fr: "Ventilation et qualité d'air", en: "Ventilation and air quality", ar: "التهوية وجودة الهواء" },
    };
  } else if (
    slug.includes("plomberie") ||
    slug.includes("fuite-eau") ||
    slug.includes("pression-eau") ||
    slug.includes("odeurs-canalisation") ||
    slug.includes("chauffe-eau")
  ) {
    link = {
      href: cityHref("plomberie", city),
      label: cityLabel
        ? { fr: `Plomberie à ${cityLabel}`, en: `Plumbing in ${cityLabel}`, ar: `السباكة في ${cityLabel}` }
        : { fr: "Plomberie résidentielle et tertiaire", en: "Residential and commercial plumbing", ar: "سباكة سكنية ومهنية" },
    };
  } else if (slug.includes("climat") || slug.includes("clim") || slug.includes("bilan-thermique") || slug.includes("etude-cvc")) {
    link = {
      href: cityHref("climatisation", city),
      label: cityLabel
        ? { fr: `Climatisation à ${cityLabel}`, en: `Air conditioning in ${cityLabel}`, ar: `التكييف في ${cityLabel}` }
        : { fr: "Installation de climatisation", en: "Air-conditioning installation", ar: "تركيب أجهزة التكييف" },
    };
  }

  if (!link) return null;
  return { href: link.href, label: link.label[locale] };
}
