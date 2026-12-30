import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { LegalPageShell } from "@/components/LegalPageShell";
import type { Locale } from "@/i18n/routing";
import { localePageMetadata } from "@/lib/locale-page-metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "Coverage" });
  return localePageMetadata(loc, "/zone-intervention", t("metaTitle"), t("metaDescription"));
}

export default async function ZoneInterventionPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Coverage" });
  return (
    <LegalPageShell
      pathname="/zone-intervention"
      namespace="Coverage"
      blocks={[
        {
          titleKey: "casaTitle",
          bodyKey: "casaBody",
          links: [
            { href: "/climatisation-casablanca", label: t("climCasa") },
            { href: "/plomberie-casablanca", label: t("plombCasa") },
          ],
        },
        {
          titleKey: "mohammediaTitle",
          bodyKey: "mohammediaBody",
          links: [{ href: "/climatisation-mohammedia", label: t("climMohammedia") }],
        },
        {
          titleKey: "bouskouraTitle",
          bodyKey: "bouskouraBody",
          links: [{ href: "/climatisation-bouskoura", label: t("climBouskoura") }],
        },
        {
          titleKey: "tamarisTitle",
          bodyKey: "tamarisBody",
          links: [{ href: "/climatisation-tamaris", label: t("climTamaris") }],
        },
        {
          titleKey: "zenataTitle",
          bodyKey: "zenataBody",
          links: [{ href: "/climatisation-zenata", label: t("climZenata") }],
        },
        {
          titleKey: "rabatTitle",
          bodyKey: "rabatBody",
          links: [
            { href: "/climatisation-rabat", label: t("climRabat") },
            { href: "/plomberie-rabat", label: t("plombRabat") },
          ],
        },
        {
          titleKey: "marrakechTitle",
          bodyKey: "marrakechBody",
          links: [
            { href: "/climatisation-marrakech", label: t("climMarrakech") },
            { href: "/plomberie-marrakech", label: t("plombMarrakech") },
          ],
        },
        { titleKey: "projectsTitle", bodyKey: "projectsBody" },
      ]}
    />
  );
}
