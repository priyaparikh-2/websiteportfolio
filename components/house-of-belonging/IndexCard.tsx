import Link from "next/link";
import Image from "next/image";
import { IndexCard as IndexCardData } from "@/content/house-of-belonging/types";

export function IndexCard({ card }: { card: IndexCardData }) {
  return (
    <Link
      href={card.href}
      className="group block border border-rule dark:border-rule-dark safelight-glow"
    >
      {card.treatment === "image" && card.image ? (
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-paper dark:bg-night">
          <Image
            src={card.image.src}
            alt={card.image.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      ) : (
        <div
          className="w-full aspect-[16/10] flex flex-col justify-center px-8 border-b border-rule dark:border-rule-dark"
          style={{ backgroundColor: "#FDF1E8" }}
        >
          <p className="font-mono text-[10px] uppercase tracking-widest mb-3" style={{ color: "#952C2D" }}>
            {card.metaLine}
          </p>
          <h3 className="font-display text-2xl md:text-3xl mb-2" style={{ color: "#1a1a1a" }}>
            {card.title}
          </h3>
          {card.secondaryLabel && (
            <p className="font-mono text-[10px] uppercase tracking-widest text-black/50">{card.secondaryLabel}</p>
          )}
        </div>
      )}
      <div className="p-6">
        {card.treatment === "image" && (
          <>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark mb-2">
              {card.metaLine}
            </p>
            <h3 className="font-display text-xl mb-2">{card.title}</h3>
          </>
        )}
        <p className="font-body text-sm text-ink/80 dark:text-bone/80 mb-4">{card.description}</p>
        <span className="font-mono text-[11px] uppercase tracking-widest safelight-underline" data-active="true">
          {card.cta}
        </span>
      </div>
    </Link>
  );
}
