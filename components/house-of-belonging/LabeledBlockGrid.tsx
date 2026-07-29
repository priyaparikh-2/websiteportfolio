import { LabeledBlock } from "@/content/house-of-belonging/types";

export function LabeledBlockGrid({ items, columns = 2 }: { items: LabeledBlock[]; columns?: 2 | 3 | 4 }) {
  return (
    <div
      className="grid gap-8 my-8"
      style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${columns >= 3 ? 180 : 240}px, 1fr))` }}
    >
      {items.map((item) => (
        <div key={item.label}>
          <p className="font-mono text-[11px] uppercase tracking-widest mb-2" style={{ color: "#952C2D" }}>
            {item.label}
          </p>
          <p className="font-body text-sm leading-relaxed text-ink/85 dark:text-bone/85">{item.body}</p>
        </div>
      ))}
    </div>
  );
}
