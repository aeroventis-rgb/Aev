import { Phone, MessageCircle } from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { BrandSlide } from "@/components/BrandSlide";
import { QuoteEstimator } from "@/components/QuoteEstimator";
import { QuoteForm } from "@/components/QuoteForm";
import { SiteNav } from "@/components/SiteNav";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Link } from "@/i18n/navigation";
import { PHONE_DISPLAY, PHONE_E164, WHATSAPP_URL } from "@/lib/constants";
import { estimatorSystemFor } from "@/lib/estimator";
import { quoteServiceFor } from "@/lib/quote";
import { COMPARISON_ROWS } from "@/lib/landings/shared";
import type { LandingPage, LandingSection } from "@/lib/landings/types";

type CompareRow = {
  label: string;
  split?: string;
  gainable?: string;
  vrv?: string;
};

type CompareSystem = { key: "split" | "gainable" | "vrv"; label: string };

function Comparison({
  rows,
  criterion,
  systems,
}: {
  rows: readonly CompareRow[];
  criterion: string;
  systems: readonly CompareSystem[];
}) {
  return (
    <>
      <div className="mt-6 flex flex-col gap-3 md:hidden">
        {rows.map((row) => (
          <section key={row.label} className="rounded-md border border-brand-silver bg-white p-4">
            <h3 className="text-base font-semibold text-brand-ink">{row.label}</h3>
            <dl className="mt-3 flex flex-col gap-3">
              {systems.map((system) => (
                <div key={system.key}>
                  <dt className="text-sm font-bold text-brand-ink">{system.label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-brand-navy/80">{row[system.key]}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
      <div className="mt-6 hidden overflow-x-auto rounded-md border border-brand-silver bg-white md:block">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead className="bg-brand-off text-brand-ink">
            <tr>
              <th scope="col" className="px-4 py-3 font-bold">
                {criterion}
              </th>
              {systems.map((system) => (
                <th key={system.key} scope="col" className="px-4 py-3 font-bold">
                  {system.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-brand-silver align-top">
                <th scope="row" className="px-4 py-3 font-bold text-brand-ink">
                  {row.label}
                </th>
                {systems.map((system) => (
                  <td key={system.key} className="px-4 py-3 text-brand-navy/80">
                    {row[system.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function ExtraSections({ sections }: { sections: readonly LandingSection[] }) {
  return (
    <>
      {sections.map((section, index) => {
        const count = section.items?.length ?? 0;
        const columns = count === 2 || count === 4 ? "md:grid-cols-2" : "md:grid-cols-3";
        return (
          <section key={section.heading} className="mt-12" aria-labelledby={`extra-${index}`}>
            <h2 id={`extra-${index}`} className="text-xl font-semibold tracking-tight text-brand-ink">
              {section.heading}
            </h2>
            {section.intro ? (
              <p className="mt-3 text-sm leading-relaxed text-brand-navy/80 md:text-base">{section.intro}</p>
            ) : null}
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-sm leading-relaxed text-brand-navy/80 md:text-base">
                {paragraph}
              </p>
            ))}
            {section.items && section.items.length > 0 ? (
              <div className={`mt-6 grid gap-4 ${columns}`}>
                {section.items.map((item) => (
                  <section key={item.title} className="rounded-md border border-brand-silver bg-white p-6">
                    <h3 className="text-base font-semibold text-brand-ink">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-navy/75">{item.body}</p>
                  </section>
                ))}
              </div>
            ) : null}
            {section.links && section.links.length > 0 ? (
              <ul className="mt-4 flex flex-col gap-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center font-bold text-brand-blue underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        );
      })}
    </>
  );
}

export async function ServiceLandingView({ page }: { page: LandingPage }) {
  const locale = await getLocale();
  const tc = await getTranslations("cta");
  const tn = await getTranslations("nav");
  const t = await getTranslations("serviceLanding");
  const servicesHeading = page.headings?.services ?? t("services");
  const comparisonHeading =
    page.headings?.comparison ??
    (page.showHvacComparison === false ? t("onSite") : t("hvacCompare"));
  const processHeading = page.headings?.process ?? t("process");
  const faqHeading = page.headings?.faq ?? t("faq");
  const processTitles = page.processTitles ?? [t("step1"), t("step2"), t("step3"), t("step4")];
  const ctaTitle = page.cta?.title ?? t("ctaTitle");
  const ctaBody = page.cta?.body ?? t("ctaBody");
  const whatsappLabel = page.cta?.whatsapp ?? tc("whatsapp");
  const quoteOnWhatsapp = Boolean(page.cta);
  const systems = [
    { key: "split" as const, label: t("split") },
    { key: "gainable" as const, label: t("gainable") },
    { key: "vrv" as const, label: t("vrv") },
  ];

  return (
    <div className="min-h-screen bg-white text-brand-ink">
      <SiteNav />
      <div className="mx-auto max-w-[1100px] px-5 pt-6 sm:px-8 lg:px-10">
        <article className="mx-auto max-w-4xl pb-20">
          <Breadcrumbs items={page.breadcrumbs} label={t("breadcrumb")} />
          <header className="border-b border-brand-silver pb-10">
            <h1 className="text-2xl font-semibold leading-tight tracking-tight text-brand-ink sm:text-3xl md:text-4xl">
              {page.h1}
            </h1>
            <div className="mt-6 flex flex-col gap-4 text-sm leading-relaxed text-brand-navy/80 md:text-base">
              {page.lead.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </header>

          {page.image ? (
            <div className="mt-8">
              <BrandSlide
                src={page.image.src}
                alt={page.image.alt}
                caption={page.image.caption}
                width={page.image.width}
                height={page.image.height}
                priority={Boolean(page.gallery?.length)}
              />
              {page.gallery && page.gallery.length > 0 ? (
                <ul className="mt-3 grid grid-cols-2 items-start gap-3">
                  {page.gallery.map((shot) => (
                    <li key={shot.src} className="overflow-hidden rounded-md border border-brand-silver bg-white">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        className="h-auto w-full"
                        sizes="(max-width: 768px) 45vw, 360px"
                      />
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}

          <section className="mt-10" aria-labelledby="services-heading">
            <h2 id="services-heading" className="text-xl font-semibold tracking-tight text-brand-ink">
              {servicesHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-navy/80 md:text-base">{page.servicesIntro}</p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {page.services.map((service) => (
                <section key={service.title} className="rounded-md border border-brand-silver bg-white p-6">
                  <h3 className="text-base font-semibold text-brand-ink">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-navy/75">{service.body}</p>
                </section>
              ))}
            </div>
          </section>

          <section className="mt-12" aria-labelledby="comparison-heading">
            <h2 id="comparison-heading" className="text-xl font-semibold tracking-tight text-brand-ink">
              {comparisonHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-navy/80 md:text-base">{page.comparisonIntro}</p>
            {page.showHvacComparison === false ? (
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {page.points?.map((point) => (
                  <section key={point.title} className="rounded-md border border-brand-silver bg-white p-6">
                    <h3 className="text-base font-semibold text-brand-ink">{point.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-navy/75">{point.body}</p>
                  </section>
                ))}
              </div>
            ) : (
            <Comparison
              criterion={t("criterion")}
              systems={systems}
              rows={[
                ...COMPARISON_ROWS,
                {
                  label: t("localFit"),
                  split: page.localFit?.split,
                  gainable: page.localFit?.gainable,
                  vrv: page.localFit?.vrv,
                },
              ]}
            />
            )}
          </section>

          <section className="mt-12" aria-labelledby="process-heading">
            <h2 id="process-heading" className="text-xl font-semibold tracking-tight text-brand-ink">
              {processHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-navy/80 md:text-base">{page.processIntro}</p>
            <ol className="mt-6 grid gap-4 md:grid-cols-2">
              {processTitles.map((title, index) => (
                <li key={title} className="rounded-md border border-brand-silver bg-white p-6">
                  <p className="text-sm font-semibold text-brand-blue">
                    {index + 1}. {title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-brand-navy/80">{page.process[index]}</p>
                </li>
              ))}
            </ol>
          </section>

          {page.sections && page.sections.length > 0 ? <ExtraSections sections={page.sections} /> : null}

          <section className="mt-12" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-xl font-semibold tracking-tight text-brand-ink">
              {faqHeading}
            </h2>
            <div className="mt-6 flex flex-col gap-6">
              {page.faqs.map((faq) => (
                <section key={faq.question}>
                  <h3 className="text-base font-semibold text-brand-ink">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-navy/80">{faq.answer}</p>
                </section>
              ))}
            </div>
          </section>

          <nav className="mt-12" aria-label={t("related")}>
            <h2 className="text-xl font-semibold tracking-tight text-brand-ink">{t("related")}</h2>
            <ul className="mt-4 flex flex-col gap-2">
              {page.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center font-bold text-brand-blue underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <section className="mt-16 border-t border-brand-silver pt-10" aria-labelledby="cta-heading">
            <h2 id="cta-heading" className="text-xl font-semibold tracking-tight text-brand-ink">
              {ctaTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-navy/75">{ctaBody}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {quoteOnWhatsapp ? (
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-brand-blue px-5 text-center text-sm font-semibold text-white sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
                  {whatsappLabel}
                </a>
              ) : null}
              <a
                href={`tel:${PHONE_E164}`}
                className={
                  quoteOnWhatsapp
                    ? "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-brand-silver bg-white px-5 text-center text-sm font-semibold text-brand-navy sm:w-auto"
                    : "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-brand-blue px-5 text-center text-sm font-semibold text-white sm:w-auto"
                }
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden />
                <span>
                  {tc("callNow")} · <span dir="ltr">{PHONE_DISPLAY}</span>
                </span>
              </a>
              {quoteOnWhatsapp ? null : (
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-brand-silver bg-white px-5 text-center text-sm font-semibold text-brand-navy sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
                  {whatsappLabel}
                </a>
              )}
            </div>
            <a
              href="#devis"
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-brand-navy px-5 text-center text-sm font-semibold text-white sm:w-auto"
            >
              {tn("quote")}
            </a>
          </section>

          {locale === "fr" ? (
            <>
              <QuoteEstimator
                embedded
                headingLevel="h2"
                anchorId="devis"
                defaultSystem={estimatorSystemFor(page.serviceId)}
              />
              <p className="text-sm leading-relaxed text-brand-navy/75">
                Pour joindre un plan, utilisez le{" "}
                <a href="#devis-detail" className="font-semibold text-brand-blue underline-offset-4 hover:underline">
                  formulaire détaillé
                </a>
                . Le plan reste facultatif.
              </p>
            </>
          ) : null}
          <QuoteForm
            id={locale === "fr" ? "devis-detail" : "devis"}
            heading={tn("quote")}
            defaultService={quoteServiceFor(page.serviceId)}
          />
        </article>
      </div>
    </div>
  );
}
