export function CaseStudyMeta({ role, focus, outcome }: { role: string; focus: string; outcome: string }) {
  const fields: [string, string][] = [["Role", role], ["Focus", focus], ["Outcome", outcome]];
  return (
    <div className="grid sm:grid-cols-3 gap-6 py-6 border-y border-rule dark:border-rule-dark mb-12">
      {fields.map(([label, value]) => (
        <div key={label}>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark mb-1">{label}</p>
          <p className="font-body text-sm">{value}</p>
        </div>
      ))}
    </div>
  );
}
