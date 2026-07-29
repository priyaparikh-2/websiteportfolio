import Image from "next/image";
import { EditorialPiece } from "@/content/types";

// House of Belonging's reusable long-form template. Looser rhythm than the
// case-study template: wider line breaks, more atmosphere, less metadata.
export function EditorialTemplate({ piece, body }: { piece: EditorialPiece; body?: React.ReactNode }) {
  return (
    <article className="max-w-[760px] mx-auto px-6 md:px-10 py-16 md:py-28">
      <header className="mb-14 space-y-5">
        <p className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark">
          {piece.type} · {piece.date}
        </p>
        <h1 className="font-display text-display-lg">{piece.title}</h1>
        {piece.image && (
          <div className="relative aspect-[3/2] border border-rule dark:border-rule-dark overflow-hidden mt-8">
            <Image
              src={piece.image.src}
              alt={piece.image.alt}
              fill
              className="object-cover grayscale-image"
              sizes="(max-width: 760px) 100vw, 760px"
            />
          </div>
        )}
      </header>

      <div className="font-body text-lg leading-[1.8] space-y-6 text-ink/90 dark:text-bone/90">
        {body ?? <p>{piece.excerpt}</p>}
      </div>

      {piece.externalHref && (
        <footer className="pt-14 mt-14 border-t border-rule dark:border-rule-dark">
          <a
            href={piece.externalHref}
            target="_blank"
            rel="noopener noreferrer"
            className="safelight-underline font-mono text-xs uppercase tracking-widest"
          >
            Read the full piece ↗
          </a>
        </footer>
      )}
    </article>
  );
}
