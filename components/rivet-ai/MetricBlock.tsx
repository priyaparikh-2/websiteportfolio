import { MetricBlockData } from "@/content/rivet-ai/types";

// Flexible column count via auto-fit so this works for 3, 4, or 5 metrics
// without a hardcoded grid.
export function MetricBlock({ metrics }: { metrics: MetricBlockData[] }) {
  return (
    <div
      className="grid border-t border-rule dark:border-rule-dark"
      style={{ gridTemplateColumns: `repeat(${metrics.length}, minmax(0, 1fr))` }}
    >
      {metrics.map((m) => (
        <div key={m.label} className="border-r last:border-r-0 border-rule dark:border-rule-dark px-4 py-6 first:pl-0">
          <p className="font-display text-3xl md:text-4xl mb-2">{m.value}</p>
          <p className="font-body text-xs text-muted dark:text-muted-dark leading-snug">{m.label}</p>
          {m.note && (
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark mt-2">
              {m.note}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
