"use client";

import Image from "next/image";
import { useState } from "react";
import {
  GAINABLE_VIDEO_COPY,
  GAINABLE_VIDEO_HEIGHT,
  GAINABLE_VIDEO_POSTER,
  GAINABLE_VIDEO_SRC,
  GAINABLE_VIDEO_WIDTH,
} from "@/lib/landings/gainable-video";
import type { Locale } from "@/i18n/routing";

const PLAY_LABEL: Record<Locale, string> = {
  fr: "Lire la vidéo",
  en: "Play the video",
  ar: "تشغيل الفيديو",
};

export function GainablePromoVideo({ locale }: { locale: Locale }) {
  const copy = GAINABLE_VIDEO_COPY[locale];
  const [playing, setPlaying] = useState(false);

  return (
    <section className="mt-10" aria-labelledby="gainable-video-heading">
      <h2 id="gainable-video-heading" className="text-xl font-semibold tracking-tight text-brand-ink">
        {copy.heading}
      </h2>
      <div className="mt-6 flex justify-center">
        <div className="relative aspect-[9/16] w-full max-w-[400px] overflow-hidden rounded-md border border-brand-silver bg-[#d5e3f0]">
          {playing ? (
            <video
              className="h-full w-full object-cover"
              controls
              autoPlay
              playsInline
              preload="metadata"
              poster={GAINABLE_VIDEO_POSTER}
              width={GAINABLE_VIDEO_WIDTH}
              height={GAINABLE_VIDEO_HEIGHT}
              aria-label={copy.heading}
            >
              <source src={GAINABLE_VIDEO_SRC} type="video/mp4" />
            </video>
          ) : (
            <button
              type="button"
              className="absolute inset-0 block h-full w-full"
              onClick={() => setPlaying(true)}
              aria-label={PLAY_LABEL[locale]}
            >
              {/* unoptimized keeps the preloaded poster URL, so this image can be the LCP. */}
              <Image
                src={GAINABLE_VIDEO_POSTER}
                alt=""
                fill
                priority
                unoptimized
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 400px"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-navy/90 text-white shadow-lg">
                  <span className="ms-1 border-y-[10px] border-s-[16px] border-y-transparent border-s-white" aria-hidden />
                </span>
              </span>
              <span className="absolute bottom-3 end-3 rounded bg-black/75 px-2 py-1 text-sm font-semibold text-white">1:00</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
