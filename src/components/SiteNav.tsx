"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ArrowRight, ChevronDown, FileText, MapPin, Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import {
  BRAND_HEADER_LOGO_CLEARED_HEIGHT,
  BRAND_HEADER_LOGO_CLEARED_SRC,
  BRAND_HEADER_LOGO_CLEARED_WIDTH,
  BRAND_HEADER_LOGO_HEIGHT,
  BRAND_HEADER_LOGO_SRC,
  BRAND_HEADER_LOGO_WIDTH,
  HEADER_BASELINE,
  HEADER_TAGLINE,
  IMAGE_BLUR_DATA_URL,
  PHONE_DISPLAY,
  PHONE_E164,
} from "@/lib/constants";
import type { Locale } from "@/i18n/routing";
import { localesForPath } from "@/lib/routes";

type NavHref =
  | "/"
  | "/contact"
  | "/estimateur"
  | "/blog"
  | "/nos-services"
  | "/qui-sommes-nous"
  | "/climatisation"
  | "/climatisation-gainable"
  | "/climatisation-vrf"
  | "/climatisation-cassette"
  | "/froid-commercial"
  | "/ventilation"
  | "/extraction"
  | "/desenfumage"
  | "/plomberie"
  | "/pompe-a-chaleur-air-eau"
  | "/chauffage-au-sol"
  | "/hammam-beldi"
  | "/traitement-air"
  | "/entretien-climatisation-casablanca"
  | "/contrat-entretien"
  | "/realisations"
  | { pathname: "/"; hash: string };

function pageOrHash(locale: Locale, path: Exclude<NavHref, { pathname: "/" }>, hash: string): NavHref {
  const allowed = localesForPath(path);
  if (allowed?.includes(locale)) return path;
  return { pathname: "/", hash };
}

function hrefPath(href: NavHref): string | null {
  return typeof href === "string" ? href : null;
}

export function SiteNav() {
  const tn = useTranslations("nav");
  const tb = useTranslations("brand");
  const locale = useLocale() as Locale;
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [expOpen, setExpOpen] = useState(false);
  const [logoReady, setLogoReady] = useState(false);

  useEffect(() => {
    setOpen(false);
    setExpOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const expertises: { key: string; label: string; href: NavHref }[] = [
    { key: "expClimate", label: tn("expClimate"), href: pageOrHash(locale, "/climatisation", "solutions") },
    { key: "expGainable", label: tn("expGainable"), href: pageOrHash(locale, "/climatisation-gainable", "solutions") },
    { key: "expVrf", label: tn("expVrf"), href: pageOrHash(locale, "/climatisation-vrf", "solutions") },
    { key: "expCassette", label: tn("expCassette"), href: pageOrHash(locale, "/climatisation-cassette", "solutions") },
    { key: "expCooling", label: tn("expCooling"), href: pageOrHash(locale, "/froid-commercial", "solutions") },
    { key: "expVentilation", label: tn("expVentilation"), href: pageOrHash(locale, "/ventilation", "solutions") },
    { key: "expExtraction", label: tn("expExtraction"), href: pageOrHash(locale, "/extraction", "solutions") },
    { key: "expSmoke", label: tn("expSmoke"), href: pageOrHash(locale, "/desenfumage", "solutions") },
    { key: "expPlumbing", label: tn("expPlumbing"), href: pageOrHash(locale, "/plomberie", "solutions") },
    { key: "expHeatPump", label: tn("expHeatPump"), href: pageOrHash(locale, "/pompe-a-chaleur-air-eau", "solutions") },
    { key: "expUnderfloor", label: tn("expUnderfloor"), href: pageOrHash(locale, "/chauffage-au-sol", "solutions") },
    { key: "expHammam", label: tn("expHammam"), href: pageOrHash(locale, "/hammam-beldi", "solutions") },
    { key: "expAirTreatment", label: tn("expAirTreatment"), href: pageOrHash(locale, "/traitement-air", "solutions") },
    {
      key: "expMaintenance",
      label: tn("expMaintenance"),
      href: pageOrHash(locale, "/entretien-climatisation-casablanca", "solutions"),
    },
    { key: "expContract", label: tn("expContract"), href: pageOrHash(locale, "/contrat-entretien", "solutions") },
    { key: "expAll", label: tn("expAll"), href: pageOrHash(locale, "/nos-services", "solutions") },
  ];

  const expertiseActive =
    expertises.some((item) => hrefPath(item.href) === pathname) ||
    pathname.startsWith("/climatisation") ||
    pathname.startsWith("/froid-commercial") ||
    pathname.startsWith("/ventilation") ||
    pathname.startsWith("/plomberie") ||
    pathname.startsWith("/extraction") ||
    pathname.startsWith("/desenfumage") ||
    pathname.startsWith("/pompe-a-chaleur") ||
    pathname.startsWith("/chauffage-au-sol") ||
    pathname.startsWith("/hammam-beldi") ||
    pathname.startsWith("/traitement-air") ||
    pathname.startsWith("/entretien-") ||
    pathname.startsWith("/contrat-entretien");

  const items: { key: string; label: string; href: NavHref; active: boolean }[] = [
    { key: "projects", label: tn("projects"), href: "/realisations", active: pathname === "/realisations" },
    {
      key: "about",
      label: tn("about"),
      href: pageOrHash(locale, "/qui-sommes-nous", "a-propos"),
      active: pathname === "/qui-sommes-nous",
    },
    { key: "news", label: tn("news"), href: "/blog", active: pathname === "/blog" || pathname.startsWith("/blog/") },
    { key: "contact", label: tn("contact"), href: "/contact", active: pathname === "/contact" },
  ];

  function goToQuote(event: MouseEvent<HTMLAnchorElement>) {
    setOpen(false);
    if (pathname !== "/contact" && pathname !== "/") return;
    const target = document.getElementById("devis");
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    target.focus({ preventScroll: true });
    const next = `${window.location.pathname}${window.location.search}#devis`;
    if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== next) {
      window.history.pushState(null, "", next);
    }
  }

  const itemClass = (active: boolean) =>
    active
      ? "whitespace-nowrap rounded-full bg-[#e7f1fb] px-2.5 py-1.5 text-sm font-semibold text-brand-navy xl:px-2"
      : "whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm font-medium text-brand-navy/80 transition hover:bg-[#f4f8fc] hover:text-brand-blue xl:px-2";

  return (
    <header className="sticky top-0 z-[70]">
      <div className="bg-brand-navy pt-[env(safe-area-inset-top)] text-white">
        <div className="mx-auto flex h-11 max-w-[90rem] items-center justify-between gap-2 px-3 sm:h-auto sm:gap-3 sm:px-5 sm:py-0 lg:px-8">
          <div className="flex min-w-0 flex-nowrap items-center gap-x-3 text-[11px] sm:flex-wrap sm:text-xs">
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {tn("location")}
            </span>
            <span className="hidden text-white/35 sm:inline" aria-hidden>
              |
            </span>
            <a href={`tel:${PHONE_E164}`} className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap hover:text-white/80 sm:min-h-8" dir="ltr">
              <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {PHONE_DISPLAY}
            </a>
          </div>
          <LanguageSwitcher variant="bar" label={tn("language")} />
        </div>
      </div>

      <div className="border-b border-[#e6eef6] bg-white">
        <div className="mx-auto flex max-w-[90rem] flex-nowrap items-center gap-1.5 px-1.5 py-1.5 sm:gap-3 sm:px-5 lg:px-8 lg:py-2 xl:gap-2 xl:px-3">
          <Link
            href="/"
            className={`relative block h-[5.2rem] w-[min(22rem,calc(100%-2.85rem))] shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/40 sm:h-[4.75rem] sm:w-[min(20.5rem,calc(100%-17.25rem))] md:h-[3.8rem] md:w-[min(16.4rem,calc(100%-28rem))] lg:h-[5.15rem] lg:w-[min(22.3rem,calc(100%-30rem))] xl:h-[3.65rem] min-[1440px]:h-[4.95rem] min-[1440px]:w-[21.4rem] ${
              locale === "fr" ? "xl:w-[15.8rem]" : "xl:h-[4.2rem] xl:w-[18.25rem]"
            }`}
            aria-label={`${tb("name")} — ${tb("tagline")}. ${tb("motto")}`}
            onClick={() => setOpen(false)}
          >
            {!logoReady ? (
              <span className="absolute inset-y-0 start-0 flex items-center text-lg font-extrabold tracking-tight text-brand-navy sm:text-xl">
                AEROVENTIS
              </span>
            ) : null}
            {locale === "fr" ? (
              <Image
                src={BRAND_HEADER_LOGO_SRC}
                alt=""
                width={BRAND_HEADER_LOGO_WIDTH}
                height={BRAND_HEADER_LOGO_HEIGHT}
                priority
                placeholder="blur"
                blurDataURL={IMAGE_BLUR_DATA_URL}
                sizes="(max-width: 639px) 320px, (max-width: 767px) 250px, (max-width: 1279px) 340px, (max-width: 1439px) 250px, 330px"
                className={`relative h-full w-full object-contain object-left ${logoReady ? "opacity-100" : "opacity-0"}`}
                onLoad={() => setLogoReady(true)}
                ref={(node) => {
                  if (node?.complete) setLogoReady(true);
                }}
              />
            ) : (
              <span className="relative block h-full w-full">
                <Image
                  src={BRAND_HEADER_LOGO_CLEARED_SRC}
                  alt=""
                  width={BRAND_HEADER_LOGO_CLEARED_WIDTH}
                  height={BRAND_HEADER_LOGO_CLEARED_HEIGHT}
                  priority
                  placeholder="blur"
                  blurDataURL={IMAGE_BLUR_DATA_URL}
                  sizes="(max-width: 639px) 320px, (max-width: 767px) 250px, (max-width: 1279px) 340px, (max-width: 1439px) 250px, 330px"
                  className={`relative h-full w-full object-contain object-left ${logoReady ? "opacity-100" : "opacity-0"}`}
                  onLoad={() => setLogoReady(true)}
                  ref={(node) => {
                    if (node?.complete) setLogoReady(true);
                  }}
                />
                <span
                  className="absolute left-[23%] right-[1%] top-[54%] bottom-0 flex flex-col items-center justify-center text-center"
                >
                  <span
                    className={`block max-w-full whitespace-nowrap font-semibold leading-none text-[#0A5BAA] ${
                      locale === "ar"
                        ? "text-[11px] tracking-normal sm:text-[13px]"
                        : "text-[8px] tracking-[0.01em] lg:text-[10px] xl:text-[8px] min-[1440px]:text-[9px]"
                    }`}
                  >
                    {HEADER_TAGLINE[locale]}
                  </span>
                  <span
                    className={`mt-0.5 block max-w-full whitespace-nowrap font-semibold leading-none text-[#0A5BAA] ${
                      locale === "ar"
                        ? "text-[12px] tracking-normal sm:text-[14px]"
                        : "text-[10px] tracking-[0.06em] lg:text-[11px] xl:text-[10px] min-[1440px]:text-[11px]"
                    }`}
                  >
                    {HEADER_BASELINE[locale]}
                  </span>
                </span>
              </span>
            )}
          </Link>

          <nav className="ms-auto hidden items-center gap-0.5 xl:flex" aria-label={tn("toolbar")}>
            <Link href="/" className={itemClass(pathname === "/")} aria-current={pathname === "/" ? "page" : undefined}>
              {tn("home")}
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setExpOpen(true)}
              onMouseLeave={() => setExpOpen(false)}
            >
              <button
                type="button"
                className={`inline-flex items-center gap-1 whitespace-nowrap ${itemClass(expertiseActive)}`}
                aria-expanded={expOpen}
                aria-haspopup="menu"
                aria-controls="expertise-menu"
                onClick={() => setExpOpen((value) => !value)}
              >
                {tn("expertises")}
                <ChevronDown className={`h-3.5 w-3.5 transition ${expOpen ? "rotate-180" : ""}`} aria-hidden />
              </button>
              <div className={`absolute start-0 top-full z-50 pt-2 ${expOpen ? "block" : "hidden"}`}>
                <ul id="expertise-menu" role="menu" className="min-w-64 rounded-2xl border border-[#e6eef6] bg-white p-2 shadow-[0_18px_40px_-24px_rgba(2,47,112,0.45)]">
                  {expertises.map((item) => (
                    <li key={item.key} role="none">
                      <Link
                        href={item.href}
                        role="menuitem"
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-brand-navy transition hover:bg-[#f4f8fc] hover:text-brand-blue"
                        onClick={() => setExpOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {items.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={itemClass(item.active)}
                aria-current={item.active ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ms-auto flex shrink-0 items-center gap-2 xl:ms-0">
            <Link
              href="/estimateur"
              aria-current={pathname === "/estimateur" ? "page" : undefined}
              className="hidden min-h-11 items-center whitespace-nowrap rounded-full border border-brand-navy bg-white px-3 text-sm font-semibold text-brand-navy transition hover:border-brand-blue hover:text-brand-blue md:inline-flex xl:px-3.5"
            >
              {tn("describeProject")}
            </Link>
            <Link
              href={pathname === "/" ? { pathname: "/", hash: "devis" } : "/contact#devis"}
              onClick={goToQuote}
              className="hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-brand-navy px-3 text-sm font-semibold text-white transition hover:bg-brand-blue sm:inline-flex xl:px-3.5"
            >
              <FileText className="h-4 w-4" aria-hidden />
              {tn("quote")}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
            </Link>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-[#e6eef6] text-brand-navy xl:hidden"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
              <span className="sr-only">{open ? tn("closeMenu") : tn("openMenu")}</span>
            </button>
          </div>
        </div>

        {open ? (
          <nav
            id="site-menu"
            className="max-h-[calc(100dvh-10.5rem-env(safe-area-inset-top))] overflow-y-auto overscroll-contain border-t border-[#e6eef6] bg-white px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] xl:hidden"
            aria-label={tn("toolbar")}
          >
            <ul className="flex flex-col">
              <li>
                <Link href="/" className="flex min-h-11 items-center text-base font-medium text-brand-navy" onClick={() => setOpen(false)}>
                  {tn("home")}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  className="flex min-h-11 w-full items-center justify-between text-base font-medium text-brand-navy"
                  aria-expanded={expOpen}
                  onClick={() => setExpOpen((value) => !value)}
                >
                  {tn("expertises")}
                  <ChevronDown className={`h-4 w-4 transition ${expOpen ? "rotate-180" : ""}`} aria-hidden />
                </button>
                {expOpen ? (
                  <ul className="pb-2 ps-3">
                    {expertises.map((item) => (
                      <li key={item.key}>
                        <Link
                          href={item.href}
                          className="flex min-h-11 items-center text-sm text-brand-navy/80"
                          onClick={() => setOpen(false)}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
              {items.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="flex min-h-11 items-center text-base text-brand-navy"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/estimateur"
              className="mt-2 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-brand-navy px-4 text-sm font-semibold text-brand-navy md:hidden"
              aria-current={pathname === "/estimateur" ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {tn("describeProject")}
            </Link>
            <Link
              href={pathname === "/" ? { pathname: "/", hash: "devis" } : "/contact#devis"}
              className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-navy px-4 text-sm font-semibold text-white sm:hidden"
              onClick={goToQuote}
            >
              <FileText className="h-4 w-4" aria-hidden />
              {tn("quote")}
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
