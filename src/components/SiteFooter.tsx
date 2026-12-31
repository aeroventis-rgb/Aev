"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  BRAND_FOOTER_LOGO_HEIGHT,
  BRAND_FOOTER_LOGO_SRC,
  BRAND_FOOTER_LOGO_WIDTH,
  CONTACT_EMAIL,
  PHONE_E164,
  WHATSAPP_URL,
} from "@/lib/constants";
import { businessAddressLine } from "@/lib/seo/profile";
import type { Locale } from "@/i18n/routing";
import { localesForPath } from "@/lib/routes";

function serviceHref(locale: Locale, path: string) {
  const allowed = localesForPath(path);
  if (allowed && !allowed.includes(locale)) return null;
  return path;
}

export function SiteFooter() {
  const locale = useLocale() as Locale;
  const t = useTranslations("home");
  const tn = useTranslations("nav");
  const tf = useTranslations("footer");
  const te = useTranslations("Estimator");

  const footerNav = [
    { label: tn("home"), href: "/" as const },
    { label: tn("services"), href: serviceHref(locale, "/nos-services") ?? "/" },
    { label: tn("projects"), href: "/realisations" as const },
    { label: tn("about"), href: serviceHref(locale, "/qui-sommes-nous") ?? "/" },
    { label: tn("coverage"), href: serviceHref(locale, "/zone-intervention") ?? "/" },
    { label: tn("contact"), href: "/contact" as const },
    { label: te("title"), href: "/estimateur" as const },
    { label: tf("blog"), href: "/blog" as const },
  ];

  const footerServices = [
    { label: tf("climatisation"), href: "/climatisation" },
    { label: tf("vrf"), href: "/climatisation-vrf" },
    { label: t("cassetteTitle"), href: "/climatisation-cassette" },
    { label: tf("ventilation"), href: "/ventilation" },
    { label: tf("extraction"), href: "/extraction" },
    { label: tf("smoke"), href: "/desenfumage" },
    { label: tf("plumbing"), href: "/plomberie" },
    { label: tf("heatPump"), href: "/pompe-a-chaleur-air-eau" },
    { label: tf("underfloor"), href: "/chauffage-au-sol" },
    { label: tf("hammam"), href: "/hammam-beldi" },
    { label: tf("airTreatment"), href: "/traitement-air" },
    { label: t("coolingTitle"), href: "/froid-commercial" },
    { label: locale === "fr" ? t("maintenanceLink") : t("maintenanceTitle"), href: "/entretien-climatisation-casablanca" },
    { label: tf("contract"), href: "/contrat-entretien" },
  ];

  const footerZones =
    locale === "fr"
      ? [
          { href: "/climatisation-casablanca" as const, label: "Climatisation à Casablanca" },
          { href: "/plomberie-casablanca" as const, label: "Plombier à Casablanca" },
          { href: "/climatisation-rabat" as const, label: "Climatisation à Rabat" },
          { href: "/plomberie-rabat" as const, label: "Plombier à Rabat" },
          { href: "/climatisation-marrakech" as const, label: "Climatisation à Marrakech" },
          { href: "/plomberie-marrakech" as const, label: "Plombier à Marrakech" },
          { href: "/climatisation-mohammedia" as const, label: "Climatisation à Mohammedia" },
        ]
      : [];

  return (
    <footer className="bg-brand-ink text-white">
      <div className="mx-auto grid max-w-[90rem] grid-cols-2 gap-x-6 gap-y-10 px-4 py-12 sm:px-5 lg:grid-cols-4 lg:px-8 lg:py-14">
        <div id="a-propos" className="col-span-2 scroll-mt-36 lg:col-span-1">
          <Image
            src={BRAND_FOOTER_LOGO_SRC}
            alt={tf("logoAlt")}
            width={BRAND_FOOTER_LOGO_WIDTH}
            height={BRAND_FOOTER_LOGO_HEIGHT}
            loading="eager"
            className="h-[7.25rem] w-auto rounded-md bg-white sm:h-32"
          />
          <p className="mt-4 text-sm leading-relaxed text-white/75">{t("footerBlurb")}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">{t("footerNav")}</h2>
          <ul className="mt-4 space-y-2">
            {footerNav.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-sm text-white/75 transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold">{t("footerServices")}</h2>
          <ul className="mt-4 space-y-2">
            {footerServices.map((item) => {
              const page = serviceHref(locale, item.href);
              return (
                <li key={item.label} className="text-sm text-white/75">
                  {page ? (
                    <Link href={page} className="inline-flex min-h-11 items-center transition hover:text-white">
                      {item.label}
                    </Link>
                  ) : (
                    item.label
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div id="zone" className="col-span-2 scroll-mt-36 lg:col-span-1">
          <h2 className="text-sm font-semibold">{t("footerContact")}</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li>
              <a href={`tel:${PHONE_E164}`} className="inline-flex min-h-11 items-center hover:text-white" dir="ltr">
                +212 6 60 98 96 98
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 items-center break-all hover:text-white" dir="ltr">
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white">
                {t("whatsapp")}
              </a>
            </li>
            <li>{businessAddressLine(locale)}</li>
            <li>{t("footerCity")}</li>
            <li>{t("footerAlso")}</li>
            <li>{t("footerHours")}</li>
          </ul>
        </div>
      </div>
      {footerZones.length > 0 ? (
        <div className="border-t border-white/10">
          <div className="mx-auto max-w-[90rem] px-4 py-8 sm:px-5 lg:px-8">
            <h2 className="text-sm font-semibold">{tf("zones")}</h2>
            <ul className="mt-4 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
              {footerZones.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-11 items-center text-sm text-white/75 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
      <div className="border-t border-white/10">
        <ul className="mx-auto flex max-w-[90rem] flex-wrap gap-x-6 gap-y-2 px-5 py-5 text-xs text-white/60 lg:px-8">
          <li>
            <Link href="/mentions-legales" className="inline-flex min-h-11 items-center hover:text-white">
              {tn("legal")}
            </Link>
          </li>
          <li>
            <Link href="/politique-confidentialite" className="inline-flex min-h-11 items-center hover:text-white">
              {tn("privacy")}
            </Link>
          </li>
          {locale === "fr" ? (
            <li>
              <Link href="/plan-du-site" className="inline-flex min-h-11 items-center hover:text-white">
                {t("sitemap")}
              </Link>
            </li>
          ) : null}
        </ul>
      </div>
    </footer>
  );
}
