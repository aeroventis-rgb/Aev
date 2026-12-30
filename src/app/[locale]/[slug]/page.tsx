import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceLandingView } from "@/components/landings/ServiceLandingView";
import { JsonLd } from "@/components/seo/JsonLd";
import { isLocale } from "@/lib/routes";
import {
  GAINABLE_VIDEO_COPY,
  GAINABLE_VIDEO_POSTER,
  GAINABLE_VIDEO_SRC,
  GAINABLE_VIDEO_UPLOAD_DATE,
} from "@/lib/landings/gainable-video";
import { getLandingPage, getLandingPages } from "@/lib/landings/pages";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { areaBusinessJsonLd, breadcrumbJsonLd, faqJsonLd, serviceJsonLd, videoJsonLd } from "@/lib/seo/schema";
import { absoluteAsset, absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return getLandingPages().flatMap((page) =>
    page.locales.map((locale) => ({ locale, slug: page.slug }))
  );
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const page = getLandingPage(slug, locale);
  if (!page || !page.locales.includes(locale)) notFound();
  return buildPageMetadata({
    locale,
    pathname: `/${page.slug}`,
    title: page.title,
    description: page.description,
    locales: page.locales,
  });
}

export default async function LandingRoute({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const page = getLandingPage(slug, locale);
  if (!page || !page.locales.includes(locale)) notFound();

  const url = absoluteUrl(locale, `/${page.slug}`);
  const crumbs = page.breadcrumbs.map((crumb) => ({
    name: crumb.name,
    url: absoluteUrl(locale, crumb.pathname ?? `/${page.slug}`),
  }));

  return (
    <>
      {page.slug === "climatisation-gainable" ? (
        <link rel="preload" as="image" href={GAINABLE_VIDEO_POSTER} fetchPriority="high" />
      ) : null}
      <JsonLd
        data={[
          serviceJsonLd({
            name: page.h1,
            description: page.description,
            url,
            serviceType: page.serviceType,
            areaServed: page.areaServed,
          }),
          ...(page.cityId
            ? [
                areaBusinessJsonLd({
                  description: page.description,
                  url,
                  areaServed: page.areaServed,
                }),
              ]
            : []),
          faqJsonLd(page.faqs),
          breadcrumbJsonLd(crumbs),
          ...(page.slug === "climatisation-gainable"
            ? [
                videoJsonLd({
                  name: GAINABLE_VIDEO_COPY[locale].heading,
                  description: GAINABLE_VIDEO_COPY[locale].description,
                  thumbnailUrl: absoluteAsset(GAINABLE_VIDEO_POSTER),
                  uploadDate: GAINABLE_VIDEO_UPLOAD_DATE,
                  contentUrl: absoluteAsset(GAINABLE_VIDEO_SRC),
                }),
              ]
            : []),
        ]}
      />
      <ServiceLandingView page={page} />
    </>
  );
}
