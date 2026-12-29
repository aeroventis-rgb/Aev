import {
  GAINABLE_VIDEO_COPY,
  GAINABLE_VIDEO_HEIGHT,
  GAINABLE_VIDEO_POSTER,
  GAINABLE_VIDEO_SRC,
  GAINABLE_VIDEO_WIDTH,
} from "@/lib/landings/gainable-video";
import type { Locale } from "@/i18n/routing";

export function GainablePromoVideo({ locale }: { locale: Locale }) {
  const copy = GAINABLE_VIDEO_COPY[locale];

  return (
    <section className="mt-10" aria-labelledby="gainable-video-heading">
      <h2 id="gainable-video-heading" className="text-xl font-semibold tracking-tight text-brand-ink">
        {copy.heading}
      </h2>
      <div className="mt-6 flex justify-center">
        <div className="aspect-[9/16] w-full max-w-[400px] overflow-hidden rounded-md border border-brand-silver bg-brand-ink">
          <video
            className="h-full w-full object-cover"
            controls
            playsInline
            preload="metadata"
            poster={GAINABLE_VIDEO_POSTER}
            width={GAINABLE_VIDEO_WIDTH}
            height={GAINABLE_VIDEO_HEIGHT}
            aria-label={copy.heading}
          >
            <source src={GAINABLE_VIDEO_SRC} type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}
