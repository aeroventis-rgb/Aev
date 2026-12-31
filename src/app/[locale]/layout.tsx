import type { Metadata } from "next";
import type { Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Montserrat, Noto_Sans_Arabic } from "next/font/google";
import Script from "next/script";
import { routing, type Locale } from "@/i18n/routing";
import { getSiteUrl } from "@/lib/site";
import { BRAND_HEADER_LOGO_CLEARED_SRC, BRAND_HEADER_LOGO_SRC } from "@/lib/constants";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { LeadClickTracking } from "@/components/LeadClickTracking";
import { StickyWhatsapp } from "@/components/StickyWhatsapp";
import { GOOGLE_CONSENT_BOOTSTRAP } from "@/lib/analytics";
import "../globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  weight: ["400", "600", "700"],
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#022F70",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) {
    return {};
  }

  const gsc = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();

  return {
    metadataBase: new URL(getSiteUrl()),
    title: {
      default: "AEROVENTIS",
      template: "%s | AEROVENTIS",
    },
    authors: [{ name: "AEROVENTIS" }],
    creator: "AEROVENTIS",
    robots: { index: true, follow: true },
    category: "business",
    openGraph: {
      siteName: "AEROVENTIS",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
    },
    ...(gsc ? { verification: { google: gsc } } : {}),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";
  const tNav = await getTranslations({ locale, namespace: "nav" });

  return (
    <html lang={locale} dir={dir}>
      <head>
        <link rel="preload" as="image" href={locale === "fr" ? BRAND_HEADER_LOGO_SRC : BRAND_HEADER_LOGO_CLEARED_SRC} />
      </head>
      <body
        className={`${montserrat.variable} ${notoArabic.variable} ${
          locale === "ar" ? "font-arabic" : "font-sans"
        }`}
      >
        <Script id="google-consent-defaults" strategy="beforeInteractive">
          {GOOGLE_CONSENT_BOOTSTRAP}
        </Script>
        <GoogleAnalytics />
        <LeadClickTracking />
        <a
          href="#main-content"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:start-4 focus-visible:top-4 focus-visible:z-[100] focus-visible:rounded-md focus-visible:bg-brand-blue focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-bold focus-visible:text-brand-white focus-visible:shadow-brand"
        >
          {tNav("skipToContent")}
        </a>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
        <StickyWhatsapp />
      </body>
    </html>
  );
}
