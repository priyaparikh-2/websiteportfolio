import { EvidenceLabel as EvidenceLabelType } from "@/content/rivet-ai/types";

export function EvidenceLabel({ label }: { label: EvidenceLabelType }) {
  return (
    <span className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark border border-rule dark:border-rule-dark px-2 py-0.5 inline-block">
      {label}
    </span>
  );
}
