import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { QuoteEstimator } from "@/components/QuoteEstimator";
import { estimatorSystemById } from "@/lib/estimator";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { JsonLd } from "@/components/seo/JsonLd";
import type { Locale } from "@/i18n/routing";
import { localePageMetadata } from "@/lib/locale-page-metadata";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { absoluteUrl } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ systeme?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "Estimator" });
  return localePageMetadata(loc, "/estimateur", t("title"), t("metaDescription"));
}

export default async function EstimateurPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const loc = locale as Locale;
  const { systeme } = await searchParams;
  const nav = await getTranslations({ locale: loc, namespace: "nav" });
  const t = await getTranslations({ locale: loc, namespace: "Estimator" });

  return (
    <div className="min-h-screen bg-white text-brand-ink">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: nav("home"), url: absoluteUrl(loc, "/") },
          { name: t("title"), url: absoluteUrl(loc, "/estimateur") },
        ])}
      />
      <SiteNav />
      <main id="main-content" tabIndex={-1}>
        <div className="mx-auto max-w-3xl px-4 pt-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-blue underline-offset-4 hover:underline"
          >
            ← {nav("backHome")}
          </Link>
        </div>
        <QuoteEstimator defaultSystem={estimatorSystemById(systeme ?? "")?.id ?? null} />
      </main>
      <SiteFooter />
    </div>
  );
}
