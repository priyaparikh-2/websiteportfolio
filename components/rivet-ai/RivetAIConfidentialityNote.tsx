export function RivetAIConfidentialityNote({ note }: { note: string }) {
  return (
    <div className="border border-rule dark:border-rule-dark px-4 py-3 max-w-[62ch]">
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark mb-1">
        Confidentiality note
      </p>
      <p className="font-body text-sm text-ink/80 dark:text-bone/80">{note}</p>
    </div>
  );
}
