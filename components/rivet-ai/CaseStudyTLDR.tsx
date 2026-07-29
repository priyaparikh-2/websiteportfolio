import { TLDRItem } from "@/content/rivet-ai/types";

// Generic scannable summary, labels vary per case study, so this takes the
// items directly rather than fixed problem/role/decision/outcome fields.
export function CaseStudyTLDR({ items }: { items: TLDRItem[] }) {
  return (
    <div className="border-y border-rule dark:border-rule-dark py-8 mb-12 grid sm:grid-cols-2 gap-8">
      {items.map(({ label, body }) => (
        <div key={label}>
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-muted-dark mb-2">
            {label}
          </p>
          <p className="font-body text-sm leading-relaxed text-ink/90 dark:text-bone/90">{body}</p>
        </div>
      ))}
    </div>
  );
}
