import { SegmentComparisonData } from "@/content/rivet-ai/types";

export function SegmentComparison({ data }: { data: SegmentComparisonData }) {
  return (
    <figure className="my-10">
      <div className="grid md:grid-cols-2 border-t border-l border-rule dark:border-rule-dark">
        <ListCol title={data.leftTitle} items={data.leftItems} />
        <ListCol title={data.rightTitle} items={data.rightItems} />
      </div>
      <figcaption className="font-mono text-[11px] text-muted dark:text-muted-dark mt-4">{data.label}</figcaption>
    </figure>
  );
}

function ListCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border-r border-b border-rule dark:border-rule-dark p-5">
      <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-muted-dark mb-3">{title}</p>
      <ul className="space-y-1.5">
        {items.map((item) => (
          <li key={item} className="font-body text-sm text-ink/85 dark:text-bone/85 pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-muted dark:before:text-muted-dark">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
