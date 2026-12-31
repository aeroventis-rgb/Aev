import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { IMAGE_BLUR_DATA_URL } from "@/lib/constants";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import type { Locale } from "@/i18n/routing";
import { localePageMetadata } from "@/lib/locale-page-metadata";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { absoluteUrl } from "@/lib/site";

const SHOTS = [
  { key: "bahia", src: "/realisations/bahia-golf-beach.webp" },
  { key: "alfa", src: "/realisations/alfa-55.webp" },
  { key: "sina", src: "/realisations/ibn-sina.webp" },
  { key: "rochd", src: "/realisations/ibn-rochd.webp" },
  { key: "omrane", src: "/realisations/al-omrane.webp" },
  { key: "plumbing", src: "/realisations/plomberie-reseaux.webp" },
  { key: "sanitary", src: "/realisations/plomberie-sanitaire.webp" },
  { key: "pool", src: "/realisations/piscine-reseaux.webp" },
  { key: "hydraulic", src: "/realisations/local-hydraulique.webp" },
] as const;

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "Realisations" });
  return localePageMetadata(loc, "/realisations", t("metaTitle"), t("metaDescription"));
}

export default async function RealisationsPage({ params }: Props) {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "Realisations" });
  const tp = await getTranslations({ locale: loc, namespace: "portfolio" });
  const nav = await getTranslations({ locale: loc, namespace: "nav" });

  return (
    <div className="min-h-screen bg-white text-brand-ink">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: nav("home"), url: absoluteUrl(loc, "/") },
          { name: t("heading"), url: absoluteUrl(loc, "/realisations") },
        ])}
      />
      <SiteNav />
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-[1100px] px-5 pt-6 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-5xl pb-20">
          <Breadcrumbs
            label={t("breadcrumbLabel")}
            items={[
              { name: nav("home"), pathname: "/" },
              { name: t("heading") },
            ]}
          />
          <header className="border-b border-brand-silver pb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-brand-ink sm:text-3xl md:text-4xl">{t("heading")}</h1>
            <p className="mt-4 text-sm leading-relaxed text-brand-navy/80 md:text-base">{t("intro")}</p>
          </header>

          <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {SHOTS.map((shot, index) => (
              <li key={shot.key} id={shot.key} className="scroll-mt-36">
                <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_-22px_rgba(2,47,112,0.45)] ring-1 ring-[#e6eef6]">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#e6eef6]">
                    <Image
                      src={shot.src}
                      alt={tp(`${shot.key}.alt`)}
                      fill
                      priority={index < 4}
                      loading={index < 4 ? "eager" : "lazy"}
                      placeholder="blur"
                      blurDataURL={IMAGE_BLUR_DATA_URL}
                      className="object-cover"
                      sizes="(max-width: 639px) 100vw, 520px"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-lg font-semibold leading-snug text-brand-navy">{tp(`${shot.key}.title`)}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">{tp(`${shot.key}.description`)}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
