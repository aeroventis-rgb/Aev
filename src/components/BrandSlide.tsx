import Image from "next/image";
import { IMAGE_BLUR_DATA_URL } from "@/lib/constants";

type Props = {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  sizes?: string;
  width?: number;
  height?: number;
};

/** Full brand slide, contained so the artwork and its text stay readable. */
export function BrandSlide({
  src,
  alt,
  caption,
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 720px",
  width = 1600,
  height = 900,
}: Props) {
  return (
    <figure className="overflow-hidden rounded-md border border-brand-silver bg-[#d5e3f0]">
      <div className="relative w-full bg-[#d5e3f0]" style={{ aspectRatio: `${width} / ${height}` }}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          placeholder="blur"
          blurDataURL={IMAGE_BLUR_DATA_URL}
          className="object-contain"
          sizes={sizes}
        />
      </div>
      {caption ? (
        <figcaption className="px-4 py-3 text-sm leading-snug text-brand-navy/75">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
