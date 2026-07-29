import Link from "next/link";
import Image from "next/image";
import { WorkItem } from "@/content/product-management/work";

// One shared card treatment so employer work (RivetAI) and self-built
// products (Ordinary Pleasures, and future entries) read as one aligned
// grid, same aspect ratio, same type scale, same hover behavior.
export function WorkCard({ item }: { item: WorkItem }) {
  return (
    <Link
      href={item.href}
      className="group block border border-rule dark:border-rule-dark safelight-glow"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {item.artwork.kind === "image" ? (
          item.artwork.fit === "full" ? (
            <div className="relative w-full h-full">
              <Image src={item.artwork.src} alt={item.artwork.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          ) : (
            <div className={`relative w-full h-full ${item.artwork.bg} flex items-center justify-center`}>
              <div className="relative w-2/3 h-1/3">
                <Image src={item.artwork.src} alt={item.artwork.alt} fill className="object-contain" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
            </div>
          )
        ) : (
          <div className="w-full h-full bg-paper dark:bg-night flex items-center justify-center">
            <span className="font-display text-3xl md:text-4xl tracking-tight">{item.artwork.text}</span>
          </div>
        )}
        <span className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-widest text-ink/60 dark:text-bone/60 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
          {item.cta}
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl mb-2">{item.title}</h3>
        <p className="font-body text-sm text-ink/80 dark:text-bone/80 mb-3">{item.summary}</p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark">{item.meta}</p>
      </div>
    </Link>
  );
}
