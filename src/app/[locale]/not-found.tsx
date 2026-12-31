import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

export default async function NotFoundPage() {
  const t = await getTranslations("nav");

  return (
    <div className="flex min-h-screen flex-col bg-white text-brand-ink">
      <SiteNav />
      <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <p className="text-5xl font-semibold text-brand-blue">404</p>
        <h1 className="mt-4 text-xl font-semibold text-brand-ink">{t("notFoundTitle")}</h1>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-11 items-center rounded-md bg-brand-blue px-5 py-3 text-sm font-semibold text-white"
        >
          ← {t("backHome")}
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
