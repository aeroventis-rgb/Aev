import Image from "next/image";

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
    <figure className="overflow-hidden rounded-md border border-brand-silver bg-[#e6eef6]">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        className="h-auto w-full bg-[#e6eef6]"
        sizes={sizes}
      />
      {caption ? (
        <figcaption className="px-4 py-3 text-sm leading-snug text-brand-navy/75">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
