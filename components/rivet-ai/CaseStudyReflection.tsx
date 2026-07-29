import { ReflectionData } from "@/content/rivet-ai/types";
import { EvidenceLabel } from "./EvidenceLabel";

export function CaseStudyReflection({ data }: { data: ReflectionData }) {
  return (
    <section className="mb-14 max-w-[62ch]">
      <div className="mb-3">
        <EvidenceLabel label="PRESENT-DAY REFLECTION" />
      </div>
      <h2 className="font-display text-2xl mb-3">{data.heading}</h2>
      {data.intro && (
        <p className="font-body text-sm text-ink/90 dark:text-bone/90 mb-3">{data.intro}</p>
      )}
      <ul className="space-y-1.5">
        {data.items.map((item, i) => (
          <li key={i} className="pl-6 relative before:content-['–'] before:absolute before:left-0 before:text-muted dark:before:text-muted-dark font-body text-sm text-ink/85 dark:text-bone/85">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
