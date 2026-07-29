import { BeforeAfterWorkflowData } from "@/content/rivet-ai/types";

// Original, non-representational workflow diagram, numbered steps only,
// never a mock interface. The break/repair point carries the only chartreuse.
export function EditorialWorkflow({ data }: { data: BeforeAfterWorkflowData }) {
  return (
    <figure className="my-10">
      <div className="grid md:grid-cols-2 gap-8">
        <Column heading={data.before.heading} steps={data.before.steps} breakAfterStep={data.before.breakAfterStep} />
        <Column heading={data.after.heading} steps={data.after.steps} repaired />
      </div>
      <figcaption className="font-mono text-[11px] text-muted dark:text-muted-dark mt-4 max-w-[62ch]">
        {data.caption}
      </figcaption>
    </figure>
  );
}

function Column({
  heading,
  steps,
  breakAfterStep,
  repaired
}: {
  heading: string;
  steps: string[];
  breakAfterStep?: number;
  repaired?: boolean;
}) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-muted-dark mb-4">{heading}</p>
      <ol className="space-y-0">
        {steps.map((step, i) => {
          const isBreak = breakAfterStep === i + 1;
          const isRepairPoint = repaired && i === 2;
          return (
            <li key={i}>
              <div
                className={`flex items-center gap-3 py-2 border-l-2 pl-4 ${
                  isRepairPoint ? "border-safelight" : "border-rule dark:border-rule-dark"
                }`}
                style={isRepairPoint ? { boxShadow: "inset 2px 0 12px -6px rgba(214,255,59,0.5)" } : undefined}
              >
                <span className="font-mono text-[10px] text-muted dark:text-muted-dark">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-body text-sm">{step}</span>
              </div>
              {isBreak && (
                <div className="pl-4 py-1 flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink/50 dark:text-bone/50">
                    workflow breaks here
                  </span>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
