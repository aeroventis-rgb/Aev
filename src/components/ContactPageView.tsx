import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { QuoteForm } from "@/components/QuoteForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { CONTACT_EMAIL, PHONE_E164, WHATSAPP_URL } from "@/lib/constants";
import { businessAddressLine } from "@/lib/seo/profile";

type Props = {
  contactQrDataUrl: string;
};

const CITY_KEYS = ["casa", "mohammedia", "bouskoura", "tamaris", "zenata", "rabat", "marrakech"] as const;

export async function ContactPageView({ contactQrDataUrl }: Props) {
  const t = await getTranslations("ContactPage");
  const tc = await getTranslations("cta");
  const locale = await getLocale();

  return (
    <div className="min-h-screen bg-white pb-16">
      <SiteNav />
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-10">

        <header className="max-w-3xl py-8 md:py-20">
          <p className="text-sm font-medium text-brand-blue">AEROVENTIS</p>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-brand-ink sm:text-3xl md:text-4xl">{t("heading")}</h1>
          <p className="mt-3 text-lg text-brand-navy/80">{t("subheading")}</p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-brand-navy/75">{t("intro")}</p>
          <p className="mt-4 text-sm leading-relaxed text-brand-navy/70">
            {t("quoteBadge")} · {t("guaranteeBadge")} · {t("coverageBadge")}
          </p>
        </header>

        <QuoteForm id="devis" />

        <section className="grid gap-6 border-t border-brand-silver py-12 md:grid-cols-2 md:py-16">
          <a
            href={`tel:${PHONE_E164}`}
            className="rounded-md border border-brand-silver p-8 transition hover:border-brand-blue/40"
          >
            <Phone className="h-6 w-6 text-brand-blue" aria-hidden />
            <p className="mt-4 text-sm text-brand-navy/70">{t("phoneLabel")}</p>
            <p className="mt-1 break-words text-2xl font-semibold tracking-tight text-brand-ink" dir="ltr">
              {tc("phone")}
            </p>
            <p className="mt-2 text-sm text-brand-blue">{tc("callNow")}</p>
          </a>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="rounded-md border border-brand-silver p-8 transition hover:border-brand-blue/40"
          >
            <Mail className="h-6 w-6 text-brand-blue" aria-hidden />
            <p className="mt-4 text-sm text-brand-navy/70">{t("emailLabel")}</p>
            <p className="mt-1 break-all text-lg font-semibold tracking-tight text-brand-ink sm:text-xl" dir="ltr">
              {CONTACT_EMAIL}
            </p>
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-brand-silver p-8 transition hover:border-brand-blue/40"
          >
            <MessageCircle className="h-6 w-6 text-brand-blue" aria-hidden />
            <p className="mt-4 text-sm text-brand-navy/70">{t("whatsappLabel")}</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight text-brand-ink">{tc("whatsapp")}</p>
            <p className="mt-2 text-sm text-brand-navy/70">{tc("quote")}</p>
          </a>

          <address className="rounded-md border border-brand-silver p-8 not-italic">
            <MapPin className="h-6 w-6 text-brand-blue" aria-hidden />
            <p className="mt-4 text-sm text-brand-navy/70">{t("addressLabel")}</p>
            <p className="mt-1 text-lg font-semibold leading-snug tracking-tight text-brand-ink" dir="ltr">
              {businessAddressLine(locale)}
            </p>
          </address>
        </section>

        <section className="border-t border-brand-silver py-12 md:py-16" aria-labelledby="contact-map-heading">
          <h2 id="contact-map-heading" className="text-2xl font-semibold tracking-tight text-brand-ink">
            {t("mapTitle")}
          </h2>
          <iframe
            title={t("mapTitle")}
            src="https://maps.google.com/maps?q=10%20Rue%20de%20la%20Libert%C3%A9%2C%20Casablanca%2C%20Maroc&z=17&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-6 h-72 w-full rounded-2xl border border-brand-silver bg-[#e6eef6]"
          />
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=10+Rue+de+la+Libert%C3%A9%2C+Casablanca%2C+Maroc"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center font-semibold text-brand-blue hover:underline"
          >
            {t("directions")}
          </a>
        </section>

        <section className="border-t border-brand-silver py-12 md:py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-brand-ink">{t("citiesTitle")}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CITY_KEYS.map((key) => (
              <article key={key} className="rounded-md border border-brand-silver p-6">
                <MapPin className="h-5 w-5 text-brand-blue" aria-hidden />
                <h3 className="mt-3 text-base font-semibold text-brand-ink">{t(key)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">{t(`${key}Desc`)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 border-t border-brand-silver py-12 md:py-16 lg:grid-cols-[1fr_auto] lg:items-start">
          <div className="max-w-xl">
            <div className="flex items-start gap-3">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-brand-blue" aria-hidden />
              <div>
                <h2 className="text-lg font-semibold text-brand-ink">{t("hoursTitle")}</h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">{t("hoursBody")}</p>
              </div>
            </div>
            <div className="mt-8">
              <h2 className="text-lg font-semibold text-brand-ink">{t("responseTitle")}</h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">{t("responseBody")}</p>
              <p className="mt-4 text-sm text-brand-navy/70">
                {t("guaranteeBadge")} · {t("quoteBadge")}
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm text-brand-navy/70">{t("scanTitle")}</p>
            <Image
              src={contactQrDataUrl}
              alt={tc("scanQr")}
              width={128}
              height={128}
              className="mt-3 rounded-md border border-brand-silver bg-white p-2"
              unoptimized
            />
            <p className="mt-3 max-w-[10rem] text-sm leading-snug text-brand-navy/70">{tc("scanQr")}</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
