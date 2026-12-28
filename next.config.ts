import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Include OG logo and fonts in the serverless function bundle.
  outputFileTracingIncludes: {
    "/[locale]/opengraph-image": [
      "./src/assets/og-logo-mark.png",
      "./src/assets/fonts/Montserrat-latin-800.woff",
      "./src/assets/fonts/NotoSansArabic-arabic-700.ttf",
    ],
  },
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "aeroventis.ma" }],
        destination: "https://www.aeroventis.ma/fr",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "aeroventis.ma" }],
        destination: "https://www.aeroventis.ma/:path*",
        permanent: true,
      },
      {
        source: "/",
        destination: "/fr",
        permanent: true,
      },
      {
        source: "/fr/blog/frequence-entretien-clim",
        destination: "/fr/blog/entretien-climatisation-hiver-bouskoura",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
