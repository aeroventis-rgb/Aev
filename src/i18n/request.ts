import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";
import frMessages from "../../messages/fr.json";

function lookup(messages: unknown, path: string): string | undefined {
  let current: unknown = messages;
  for (const part of path.split(".")) {
    if (!current || typeof current !== "object" || !(part in current)) return undefined;
    current = (current as Record<string, unknown>)[part];
  }
  return typeof current === "string" ? current : undefined;
}

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as "fr" | "ar" | "en")) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
    getMessageFallback({ namespace, key }) {
      const path = [namespace, key].filter(Boolean).join(".");
      return lookup(frMessages, path) ?? "";
    },
    onError(error) {
      if (error.code === "MISSING_MESSAGE") return;
      console.error(error);
    },
  };
});
