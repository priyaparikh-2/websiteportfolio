import Image from "next/image";

// object-contain (never cover) so phone-mockup screenshots are never
// cropped. No device-frame wrapper, screenshots already contain phones.
export function CaptionedImage({
  src,
  alt,
  caption,
  aspect = "aspect-[16/9]",
  bg = "bg-[#F5EDE0]"
}: {
  src: string;
  alt: string;
  caption?: string;
  aspect?: string;
  bg?: string;
}) {
  return (
    <figure className="my-10">
      <div className={`relative w-full ${aspect} ${bg}`}>
        <Image src={src} alt={alt} fill className="object-contain p-4" sizes="(max-width: 900px) 100vw, 900px" />
      </div>
      {caption && (
        <figcaption className="font-mono text-[11px] text-muted dark:text-muted-dark mt-3 max-w-[62ch]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
