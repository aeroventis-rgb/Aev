import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { LegalPageShell } from "@/components/LegalPageShell";
import type { Locale } from "@/i18n/routing";
import { localePageMetadata } from "@/lib/locale-page-metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "OurServices" });
  return localePageMetadata(loc, "/nos-services", t("metaTitle"), t("metaDescription"));
}

export default async function NosServicesPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "OurServices" });
  return (
    <LegalPageShell
      pathname="/nos-services"
      namespace="OurServices"
      blocks={[
        {
          titleKey: "climTitle",
          bodyKey: "climBody",
          links: [{ href: "/climatisation", label: t("climLink") }],
        },
        { titleKey: "cassetteTitle", bodyKey: "cassetteBody", href: "/climatisation-cassette" },
        { titleKey: "vrfTitle", bodyKey: "vrfBody", href: "/climatisation-vrf" },
        { titleKey: "ventTitle", bodyKey: "ventBody", href: "/ventilation" },
        { titleKey: "extractTitle", bodyKey: "extractBody", href: "/extraction" },
        { titleKey: "smokeTitle", bodyKey: "smokeBody", href: "/desenfumage" },
        { titleKey: "plombTitle", bodyKey: "plombBody", href: "/plomberie" },
        { titleKey: "heatTitle", bodyKey: "heatBody", href: "/pompe-a-chaleur-air-eau" },
        { titleKey: "floorTitle", bodyKey: "floorBody", href: "/chauffage-au-sol" },
        { titleKey: "hammamTitle", bodyKey: "hammamBody", href: "/hammam-beldi" },
        { titleKey: "airTitle", bodyKey: "airBody", href: "/traitement-air" },
        { titleKey: "froidTitle", bodyKey: "froidBody", href: "/froid-commercial" },
        {
          titleKey: "maintTitle",
          bodyKey: "maintBody",
          links: [
            { href: "/contrat-entretien", label: t("contractLink") },
            { href: "/entretien-climatisation-casablanca", label: t("maintLink") },
          ],
        },
      ]}
    />
  );
}
