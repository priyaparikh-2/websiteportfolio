import Image from "next/image";

// Side by side on desktop, stacked on mobile, used for every paired
// screenshot composition across the self-built product case studies.
export function TwoImageRow({
  first,
  second,
  firstLabel,
  secondLabel,
  emphasis = "equal",
  bg = "bg-paper dark:bg-night"
}: {
  first: { src: string; alt: string };
  second: { src: string; alt: string };
  firstLabel?: string;
  secondLabel?: string;
  emphasis?: "equal" | "first-large";
  bg?: string;
}) {
  const firstCols = emphasis === "first-large" ? "md:col-span-3" : "md:col-span-1";
  const secondCols = emphasis === "first-large" ? "md:col-span-2" : "md:col-span-1";
  return (
    <div className="grid md:grid-cols-2 gap-6 my-8">
      <figure className={firstCols}>
        <div className={`relative w-full aspect-[4/5] border border-rule dark:border-rule-dark ${bg}`}>
          <Image src={first.src} alt={first.alt} fill className="object-contain" sizes="(max-width: 768px) 100vw, 450px" />
        </div>
        {firstLabel && (
          <figcaption className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark mt-2">
            {firstLabel}
          </figcaption>
        )}
      </figure>
      <figure className={secondCols}>
        <div className={`relative w-full aspect-[4/5] border border-rule dark:border-rule-dark ${bg}`}>
          <Image src={second.src} alt={second.alt} fill className="object-contain" sizes="(max-width: 768px) 100vw, 450px" />
        </div>
        {secondLabel && (
          <figcaption className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark mt-2">
            {secondLabel}
          </figcaption>
        )}
      </figure>
    </div>
  );
}
