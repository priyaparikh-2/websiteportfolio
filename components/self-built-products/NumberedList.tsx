import { NumberedItem } from "@/content/self-built-products/types";

// Restrained numbered blocks, used for principles, steps, categories, and
// test questions across every self-built product case study. Auto-fit grid
// so it works cleanly whether there are 2 items or 7.
export function NumberedList({ items }: { items: NumberedItem[] }) {
  return (
    <div
      className="grid gap-8 my-8"
      style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}
    >
      {items.map((item) => (
        <div key={item.number}>
          <p className="font-mono text-xs text-muted dark:text-muted-dark mb-2">{item.number}</p>
          {item.heading && <p className="font-display text-base mb-2">{item.heading}</p>}
          <p className="font-body text-sm text-ink/85 dark:text-bone/85 leading-relaxed">{item.body}</p>
        </div>
      ))}
    </div>
  );
}
