import type { Locale } from "@/i18n/routing";

export const GAINABLE_VIDEO_SRC = "/videos/climatisation-gainable.mp4";
export const GAINABLE_VIDEO_POSTER = "/videos/climatisation-gainable-poster.webp";
export const GAINABLE_VIDEO_UPLOAD_DATE = "2026-12-29";
export const GAINABLE_VIDEO_WIDTH = 720;
export const GAINABLE_VIDEO_HEIGHT = 1280;

/** Isolated from messages/*.json so this page copy stays off the shared dictionaries. */
export const GAINABLE_VIDEO_COPY: Record<Locale, { heading: string; description: string }> = {
  fr: {
    heading: "La climatisation gainable en vidéo",
    description: "Vidéo AEROVENTIS présentant la climatisation gainable.",
  },
  en: {
    heading: "Ducted air conditioning in video",
    description: "AEROVENTIS video presenting ducted air conditioning.",
  },
  ar: {
    heading: "التكييف بالقنوات في فيديو",
    description: "فيديو أيروفنتيس يعرّف بالتكييف بالقنوات.",
  },
};
