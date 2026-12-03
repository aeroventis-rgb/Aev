import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { QuoteEstimator } from "@/components/QuoteEstimator";
import { estimatorSystemById } from "@/lib/estimator";
import { SiteNav } from "@/components/SiteNav";
import { JsonLd } from "@/components/seo/JsonLd";
import { frenchPageMetadata } from "@/lib/french-page-metadata";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { absoluteUrl } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ systeme?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "fr") notFound();
  return frenchPageMetadata(
    "/estimateur",
    "Votre projet en 30 secondes",
    "Décrivez le bien, la ville et le besoin. La demande part par WhatsApp ou par e-mail.",
  );
}

export default async function EstimateurPage({ params, searchParams }: Props) {
  const { locale } = await params;
  if (locale !== "fr") notFound();
  const { systeme } = await searchParams;
  const nav = await getTranslations({ locale: "fr", namespace: "nav" });

  return (
    <div className="min-h-screen bg-white text-brand-ink">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: nav("home"), url: absoluteUrl("fr", "/") },
          { name: "Votre projet en 30 secondes", url: absoluteUrl("fr", "/estimateur") },
        ])}
      />
      <SiteNav />
      <main id="main-content">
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
    </div>
  );
}
