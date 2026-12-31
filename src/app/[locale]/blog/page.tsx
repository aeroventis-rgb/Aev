import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { notFound, permanentRedirect } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Link } from "@/i18n/navigation";
import { BLOG_PAGE_SIZE, getPublishedPosts } from "@/lib/blog";
import { IMAGE_BLUR_DATA_URL } from "@/lib/constants";
import { formatArticleDate } from "@/lib/format-date";
import { isLocale, localesForPath } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { absoluteUrl, localePath } from "@/lib/site";
import type { Locale } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string }>;
};

function pageCount(locale: Locale) {
  return Math.max(1, Math.ceil(getPublishedPosts(locale).length / BLOG_PAGE_SIZE));
}

function parsePage(raw: string | undefined, total: number) {
  if (!raw) return 1;
  if (!/^[1-9]\d*$/.test(raw)) return null;
  const value = Number(raw);
  if (value > total) return null;
  return value;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale } = await params;
  const query = await searchParams;
  if (!isLocale(locale)) notFound();
  const total = pageCount(locale);
  const current = parsePage(query.page, total);
  if (!current) notFound();

  const t = await getTranslations({ locale, namespace: "Blog" });
  const blogLocales = (localesForPath("/blog") ?? []).filter(isLocale);
  const locales = blogLocales.filter((item) => current <= pageCount(item));
  const title = current > 1 ? `${t("metaTitle")} — ${current}` : t("metaTitle");
  const metadata = buildPageMetadata({
    locale,
    pathname: "/blog",
    title,
    description: t("metaDescription"),
    locales: locales.length ? locales : [locale],
  });

  if (current > 1) {
    const canonical = `${absoluteUrl(locale, "/blog")}?page=${current}`;
    metadata.alternates = {
      ...metadata.alternates,
      canonical,
    };
    if (metadata.openGraph) metadata.openGraph.url = canonical;
  }

  return metadata;
}

export default async function BlogIndexPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const query = await searchParams;
  if (!isLocale(locale)) notFound();
  if (query.page === "1") permanentRedirect(localePath(locale, "/blog"));

  const total = pageCount(locale);
  const current = parsePage(query.page, total);
  if (!current) notFound();

  const t = await getTranslations({ locale, namespace: "Blog" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const posts = getPublishedPosts(locale);
  const slice = posts.slice((current - 1) * BLOG_PAGE_SIZE, current * BLOG_PAGE_SIZE);
  const crumbs = [
    { name: nav("home"), pathname: "/" },
    { name: t("heading") },
  ];

  return (
    <div className="min-h-screen bg-white text-brand-ink">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: nav("home"), url: absoluteUrl(locale, "/") },
          { name: t("heading"), url: absoluteUrl(locale, "/blog") },
        ])}
      />
      <SiteNav />
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-[1100px] px-5 pt-6 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl pb-20">
          <Breadcrumbs items={crumbs} label={t("breadcrumbLabel")} />
          <header className="border-b border-brand-silver pb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-brand-ink sm:text-3xl md:text-4xl">
              {t("heading")}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-brand-navy/80 md:text-base">{t("intro")}</p>
          </header>

          {slice.length === 0 ? (
            <div className="mt-10">
              <p className="text-sm leading-relaxed text-brand-navy/80 md:text-base">{t("empty")}</p>
              {locale === "fr" ? (
                <ul className="mt-6 flex flex-col gap-2">
                  <li>
                    <Link href="/climatisation-casablanca" className="inline-flex min-h-11 items-center font-bold text-brand-blue hover:underline">
                      Climatisation à Casablanca
                    </Link>
                  </li>
                  <li>
                    <Link href="/climatisation-rabat" className="inline-flex min-h-11 items-center font-bold text-brand-blue hover:underline">
                      Climatisation à Rabat
                    </Link>
                  </li>
                  <li>
                    <Link href="/climatisation-marrakech" className="inline-flex min-h-11 items-center font-bold text-brand-blue hover:underline">
                      Climatisation à Marrakech
                    </Link>
                  </li>
                </ul>
              ) : null}
            </div>
          ) : (
            <ul className="mt-10 flex flex-col gap-6">
              {slice.map((post, index) => {
                const lcp = current === 1 && index === 0;
                return (
                <li key={post.slug} className="border-b border-brand-silver py-8">
                  {post.image && post.imageAlt ? (
                    <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-md border border-brand-silver bg-[#d5e3f0]">
                      <Image
                        src={post.image}
                        alt={post.imageAlt}
                        fill
                        priority={lcp}
                        loading={lcp ? "eager" : "lazy"}
                        placeholder="blur"
                        blurDataURL={IMAGE_BLUR_DATA_URL}
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 768px"
                      />
                    </div>
                  ) : null}
                  <p className="text-sm text-brand-navy/60">
                    <time dateTime={post.date}>{formatArticleDate(post.date, locale as Locale)}</time>
                  </p>
                  <h2 className="mt-2 text-xl font-semibold leading-snug text-brand-ink">
                    <Link href={`/blog/${post.slug}`} className="inline-flex min-h-11 items-center hover:text-brand-blue">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-brand-navy/75">{post.description}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-2 inline-flex min-h-11 items-center font-bold text-brand-blue underline-offset-4 hover:underline"
                  >
                    {post.title}
                  </Link>
                </li>
                );
              })}
            </ul>
          )}

          {total > 1 ? (
            <nav className="mt-10 flex items-center justify-between gap-4" aria-label={t("pagination")}>
              {current > 1 ? (
                <Link
                  href={
                    current === 2
                      ? "/blog"
                      : { pathname: "/blog", query: { page: String(current - 1) } }
                  }
                  className="inline-flex min-h-11 items-center font-bold text-brand-blue hover:underline"
                  rel="prev"
                >
                  {t("previous")}
                </Link>
              ) : (
                <span />
              )}
              <p className="text-sm font-semibold text-brand-navy/70">
                {t("pageStatus", { page: current, total })}
              </p>
              {current < total ? (
                <Link
                  href={{ pathname: "/blog", query: { page: String(current + 1) } }}
                  className="inline-flex min-h-11 items-center font-bold text-brand-blue hover:underline"
                  rel="next"
                >
                  {t("next")}
                </Link>
              ) : (
                <span />
              )}
            </nav>
          ) : null}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
