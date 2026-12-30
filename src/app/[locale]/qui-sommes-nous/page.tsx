import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { LegalPageShell } from "@/components/LegalPageShell";
import type { Locale } from "@/i18n/routing";
import { localePageMetadata } from "@/lib/locale-page-metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "About" });
  return localePageMetadata(loc, "/qui-sommes-nous", t("metaTitle"), t("metaDescription"));
}

export default async function QuiSommesNousPage() {
  return (
    <LegalPageShell
      pathname="/qui-sommes-nous"
      namespace="About"
      showProof
      blocks={[
        { titleKey: "missionTitle", bodyKey: "missionBody" },
        { titleKey: "expertiseTitle", bodyKey: "expertiseBody" },
        { titleKey: "valuesTitle", bodyKey: "valuesBody" },
        { titleKey: "commitmentTitle", bodyKey: "commitmentBody" },
      ]}
    />
  );
}
