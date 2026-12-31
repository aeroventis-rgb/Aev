import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { MarkdownBody } from "@/components/blog/MarkdownBody";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Link } from "@/i18n/navigation";
import { getPublishedPost, getPublishedPosts, markdownToPlain, publishedLocalesForSlug } from "@/lib/blog";
import { blogServiceLink } from "@/lib/blog-service-link";
import { IMAGE_BLUR_DATA_URL } from "@/lib/constants";
import { formatArticleDate } from "@/lib/format-date";
import { isLocale } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/schema";
import { absoluteAsset, absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ locale: post.locale, slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = isLocale(locale) ? getPublishedPost(locale, slug) : undefined;
  if (!post) notFound();
  const metadata = buildPageMetadata({
    locale: post.locale,
    pathname: `/blog/${post.slug}`,
    title: post.seoTitle ?? post.title,
    description: post.description,
    locales: publishedLocalesForSlug(post.slug),
    type: "article",
    keywords: post.keywords,
  });
  if (post.image && post.imageAlt && post.imageWidth && post.imageHeight) {
    const image = {
      url: absoluteAsset(post.image),
      width: post.imageWidth,
      height: post.imageHeight,
      alt: post.imageAlt,
    };
    metadata.openGraph = { ...metadata.openGraph, images: [image] };
    metadata.twitter = { ...metadata.twitter, images: [image.url] };
  }
  return metadata;
}

export default async function BlogArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const post = getPublishedPost(locale, slug);
  if (!post) notFound();
  const serviceLink = blogServiceLink(post.slug, locale);

  const t = await getTranslations({ locale, namespace: "Blog" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const url = absoluteUrl(locale, `/blog/${post.slug}`);
  const crumbs = [
    { name: nav("home"), url: absoluteUrl(locale, "/") },
    { name: t("heading"), url: absoluteUrl(locale, "/blog") },
    { name: post.title, url },
  ];
  const schemas = [
    articleJsonLd({
      headline: post.title,
      description: post.description,
      url,
      datePublished: post.date,
      inLanguage: post.locale,
      image: post.image ? absoluteAsset(post.image) : undefined,
    }),
    breadcrumbJsonLd(crumbs),
  ];
  if (post.faqs.length) {
    schemas.push(
      faqJsonLd(
        post.faqs.map((faq) => ({
          question: faq.question,
          answer: markdownToPlain(faq.answer),
        }))
      )
    );
  }

  return (
    <div className="min-h-screen bg-white text-brand-ink">
      <JsonLd data={schemas} />
      <SiteNav />
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-[1100px] px-5 pt-6 sm:px-8 lg:px-10">
        <article className="mx-auto max-w-3xl pb-20">
          <Breadcrumbs
            label={t("breadcrumbLabel")}
            items={[
              { name: nav("home"), pathname: "/" },
              { name: t("heading"), pathname: "/blog" },
              { name: post.title },
            ]}
          />
          <header className="border-b border-brand-silver pb-8">
            <p className="text-sm text-brand-navy/60">
              <time dateTime={post.date}>{formatArticleDate(post.date, post.locale)}</time>
              <span aria-hidden> · </span>
              <span>{t("author")}</span>
            </p>
            <h1 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-brand-ink sm:text-3xl md:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-brand-navy/80 md:text-base">{post.description}</p>
            {post.image && post.imageAlt ? (
              <figure className="mt-6 overflow-hidden rounded-md border border-brand-silver bg-[#d5e3f0]">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    priority
                    loading="eager"
                    placeholder="blur"
                    blurDataURL={IMAGE_BLUR_DATA_URL}
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 768px"
                  />
                </div>
                {post.imageCaption ? (
                  <figcaption className="border-t border-brand-silver px-4 py-3 text-xs leading-relaxed text-brand-navy/70">
                    {post.imageCaption}
                  </figcaption>
                ) : null}
              </figure>
            ) : null}
          </header>
          <MarkdownBody markdown={post.body} />
          {serviceLink ? (
            <p className="mt-8 text-sm leading-relaxed text-brand-navy/80 md:text-base">
              <Link href={serviceLink.href} className="font-bold text-brand-blue underline-offset-4 hover:underline">
                {serviceLink.label}
              </Link>
            </p>
          ) : null}
          {post.faqs.length ? (
            <section className="mt-12" aria-labelledby="faq-heading">
              <h2 id="faq-heading" className="text-xl font-semibold tracking-tight text-brand-ink">
                FAQ
              </h2>
              <div className="mt-6 flex flex-col gap-6">
                {post.faqs.map((faq) => (
                  <section key={faq.question}>
                    <h3 className="text-base font-semibold text-brand-ink">{faq.question}</h3>
                    <MarkdownBody markdown={faq.answer} />
                  </section>
                ))}
              </div>
            </section>
          ) : null}
          <section className="mt-12 rounded-md border border-brand-silver bg-[#f4f8fc] p-6" aria-labelledby="article-cta-heading">
            <h2 id="article-cta-heading" className="text-xl font-semibold tracking-tight text-brand-ink">
              {t("ctaTitle")}
            </h2>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link
                href={{ pathname: "/", hash: "contact" }}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand-navy px-5 text-sm font-semibold text-white"
              >
                {t("ctaQuote")}
              </Link>
              <a
                href="https://wa.me/212660989698"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-brand-navy bg-white px-5 text-sm font-semibold text-brand-navy"
              >
                {t("ctaWhatsapp")}
              </a>
            </div>
          </section>
          <p className="mt-12">
            <Link href="/blog" className="inline-flex min-h-11 items-center font-bold text-brand-blue underline-offset-4 hover:underline">
              ← {t("heading")}
            </Link>
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
