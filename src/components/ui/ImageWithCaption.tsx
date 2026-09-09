import Image from "next/image";

export function ImageWithCaption({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-border">
      <div className="relative aspect-[4/3]">
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 44vw, 90vw" className="object-cover" />
      </div>
      <figcaption className="border-t border-border bg-surface px-4 py-2.5 text-xs text-text-secondary">
        {caption}
      </figcaption>
    </figure>
  );
}
