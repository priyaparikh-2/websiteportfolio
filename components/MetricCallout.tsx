import { MetricEntry } from "@/content/types";

const kindLabel: Record<MetricEntry["kind"], string> = {
  public: "Public",
  internal: "Internal metric",
  directional: "Directional",
  "qualitative-estimate": "Qualitative estimate"
};

export function MetricCallout({ metrics }: { metrics: MetricEntry[] }) {
  return (
    <dl className="grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-rule dark:border-rule-dark pt-6">
      {metrics.map((m) => (
        <div key={m.label}>
          <dt className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark">
            {kindLabel[m.kind]}
          </dt>
          <dd className="font-display text-2xl mt-1">{m.value}</dd>
          <dd className="font-body text-sm text-muted dark:text-muted-dark">{m.label}</dd>
        </div>
      ))}
    </dl>
  );
}
