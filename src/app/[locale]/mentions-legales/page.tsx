import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { JsonLd } from "@/components/seo/JsonLd";
import type { Locale } from "@/i18n/routing";
import { localePageMetadata } from "@/lib/locale-page-metadata";
import { LEGAL_IDENTITY } from "@/lib/seo/profile";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { absoluteUrl } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "LegalMentions" });

  return localePageMetadata(loc, "/mentions-legales", t("metaTitle"), t("metaDescription"));
}

export default async function MentionsLegalesPage({ params }: Props) {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale, namespace: "LegalMentions" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  const blocks = [
    { titleKey: "editorTitle", bodyKey: "editorBody" as const },
    { titleKey: "intellectualTitle", bodyKey: "intellectualBody" as const },
    { titleKey: "hostingTitle", bodyKey: "hostingBody" as const },
    { titleKey: "lawTitle", bodyKey: "lawBody" as const },
  ];
  const identity = [
    { label: t("formeTitle"), value: LEGAL_IDENTITY.formeJuridique },
    { label: t("capitalTitle"), value: LEGAL_IDENTITY.capital },
    { label: t("rcTitle"), value: LEGAL_IDENTITY.rc },
    { label: t("ifTitle"), value: LEGAL_IDENTITY.identifiantFiscal },
  ].filter((item) => item.value);

  return (
    <div className="min-h-screen bg-white text-brand-ink">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: nav("home"), url: absoluteUrl(loc, "/") },
          { name: t("heading"), url: absoluteUrl(loc, "/mentions-legales") },
        ])}
      />
      <SiteNav />
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-[1100px] px-5 pt-6 sm:px-8 lg:px-10">
        <article className="mx-auto max-w-3xl pb-16 pt-6">
        <nav aria-label={nav("backHome")}>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-sm font-bold text-brand-blue underline-offset-4 transition hover:text-brand-navy hover:underline"
          >
            ← {nav("backHome")}
          </Link>
        </nav>

        <div className="mt-8">
          <header className="border-b border-brand-silver pb-8">
            <h1 className="text-2xl font-semibold leading-tight tracking-tight text-brand-ink sm:text-3xl">
              {t("heading")}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-brand-navy/80 md:text-base">{t("intro")}</p>
          </header>

          <div className="mt-10 flex flex-col gap-10">
            {identity.length > 0 ? (
              <section>
                <h2 className="text-lg font-semibold text-brand-ink">{t("identityTitle")}</h2>
                <dl className="mt-3 flex flex-col gap-2 text-sm leading-relaxed text-brand-navy/75 md:text-base">
                  {identity.map((item) => (
                    <div key={item.label}>
                      <dt className="font-semibold text-brand-ink">{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}
            {blocks.map(({ titleKey, bodyKey }) => (
              <section key={titleKey}>
                <h2 className="text-lg font-semibold text-brand-ink">
                  {t(titleKey)}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-navy/75 md:text-base">
                  {t(bodyKey)}
                </p>
              </section>
            ))}
          </div>
        </div>
      </article>
      </main>
      <SiteFooter />
    </div>
  );
}
