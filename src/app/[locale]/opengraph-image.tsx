import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { routing } from "@/i18n/routing";
import { shapeArabicForOg } from "@/lib/og/arabic";

export const runtime = "nodejs";
export const alt = "AEROVENTIS — climatisation, ventilation et plomberie";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const copy: Record<string, { title: string; subtitle: string; cities: string; font: string }> = {
  fr: {
    title: "Climatisation, ventilation et plomberie",
    subtitle: "Littoral atlantique et Marrakech",
    cities: "Extraction · Désenfumage · Plomberie",
    font: "Montserrat",
  },
  en: {
    title: "HVAC, ventilation and plumbing",
    subtitle: "Atlantic coast and Marrakech",
    cities: "Extraction · Smoke control · Plumbing",
    font: "Montserrat",
  },
  ar: {
    title: "تكييف، تهوية وسباكة",
    subtitle: "الدار البيضاء، الرباط ومراكش",
    cities: "AEROVENTIS",
    font: "Noto Sans Arabic",
  },
};

/** Bundled with the serverless function via outputFileTracingIncludes. */
const OG_ASSETS = {
  mark: path.join(process.cwd(), "src/assets/og-logo-mark.png"),
  montserrat: path.join(process.cwd(), "src/assets/fonts/Montserrat-latin-800.woff"),
  arabic: path.join(process.cwd(), "src/assets/fonts/NotoSansArabic-arabic-700.ttf"),
};

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const raw = copy[locale] ?? copy.fr;
  const isArabic = locale === "ar";
  const text = isArabic
    ? {
        ...raw,
        title: shapeArabicForOg(raw.title),
        subtitle: shapeArabicForOg(raw.subtitle),
      }
    : raw;
  const [mark, montserrat, arabic] = await Promise.all([
    readFile(OG_ASSETS.mark),
    readFile(OG_ASSETS.montserrat),
    readFile(OG_ASSETS.arabic),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFFFF",
          color: "#000E31",
          padding: "56px 72px",
          fontFamily: text.font,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
          }}
        >
          <img
            src={`data:image/png;base64,${mark.toString("base64")}`}
            alt=""
            width={156}
            height={156}
          />
          <div
            style={{
              display: "flex",
              fontSize: 44,
              letterSpacing: 6,
              color: "#022F70",
              fontFamily: "Montserrat",
            }}
          >
            AEROVENTIS
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            alignItems: isArabic ? "flex-end" : "flex-start",
          }}
        >
          <div style={{ width: 120, height: 8, background: "#0A5BAA" }} />
          <div
            style={{
              fontSize: isArabic ? 64 : 58,
              lineHeight: 1.15,
              maxWidth: 980,
              textAlign: isArabic ? "right" : "left",
            }}
          >
            {text.title}
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#022F70",
              textAlign: isArabic ? "right" : "left",
            }}
          >
            {text.subtitle}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: isArabic ? 0 : 3,
            color: "#0A5BAA",
            fontFamily: isArabic ? "Montserrat" : text.font,
            justifyContent: isArabic ? "flex-end" : "flex-start",
          }}
        >
          {text.cities}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Montserrat", data: montserrat, weight: 800, style: "normal" },
        { name: "Noto Sans Arabic", data: arabic, weight: 700, style: "normal" },
      ],
    }
  );
}
