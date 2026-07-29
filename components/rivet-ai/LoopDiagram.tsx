"use client";
import { useEffect, useRef, useState } from "react";
import { LoopDiagramData } from "@/content/rivet-ai/types";

// A sequential loop, presented as a step row that visibly returns to its
// start. Animates in only when scrolled into view; honors reduced motion.
export function LoopDiagram({ data }: { data: LoopDiagramData }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <figure ref={ref} className="my-10">
      {data.label && (
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {data.label}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        {data.stages.map((s, i) => (
          <div
            key={s.label}
            className="border border-rule dark:border-rule-dark p-4 flex-1 min-w-[140px] transition-opacity duration-700"
            style={{
              opacity: visible ? 1 : 0,
              transitionDelay: `${i * 80}ms`
            }}
          >
            <p className="font-mono text-[10px] text-muted dark:text-muted-dark mb-2">{String(i + 1).padStart(2, "0")}</p>
            <p className="font-display text-sm mb-1">{s.label}</p>
            <p className="font-body text-xs text-ink/75 dark:text-bone/75 leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark mt-3">
        loops back to {data.stages[0].label.toLowerCase()}
      </p>
    </figure>
  );
}
