export function DecisionCallout({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-l-2 border-ink dark:border-bone pl-5 my-10 max-w-[52ch]">
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark mb-2">{label}</p>
      <p className="font-display text-xl">{children}</p>
    </div>
  );
}
