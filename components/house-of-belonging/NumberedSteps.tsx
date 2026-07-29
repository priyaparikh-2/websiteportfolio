import { NumberedBlock } from "@/content/house-of-belonging/types";

export function NumberedSteps({ items }: { items: NumberedBlock[] }) {
  return (
    <div className="grid gap-8 my-8" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
      {items.map((item) => (
        <div key={item.number}>
          <p className="font-mono text-xs mb-2" style={{ color: "#952C2D" }}>{item.number}</p>
          <p className="font-display text-lg mb-2">{item.label}</p>
          <p className="font-body text-sm leading-relaxed text-ink/85 dark:text-bone/85">{item.body}</p>
        </div>
      ))}
    </div>
  );
}
