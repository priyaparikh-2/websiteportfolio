import Link from "next/link";
import { MajorLaunch } from "@/content/rivet-ai/types";

// Numbered vertical index of the four confirmed launches. Each row states
// the barrier it addressed, an optional concrete detail, and the outcome
// only where one is verified, numbers and thin rules stand in for
// screenshots.
export function ProductLaunchIndex({ launches }: { launches: MajorLaunch[] }) {
  return (
    <div className="border-t border-rule dark:border-rule-dark">
      {launches.map((l, i) => (
        <div key={l.title} className="grid md:grid-cols-[auto,1fr,auto] gap-4 md:gap-8 items-start py-6 border-b border-rule dark:border-rule-dark">
          <span className="font-mono text-xs text-muted dark:text-muted-dark">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark mb-1">
              {l.category}
            </p>
            <p className="font-display text-lg mb-1">{l.title}</p>
            <p className="font-body text-sm text-ink/80 dark:text-bone/80 max-w-[56ch] mb-1">{l.summary}</p>
            {l.detail && (
              <p className="font-body text-sm text-ink/70 dark:text-bone/70 max-w-[56ch] mb-1 italic">{l.detail}</p>
            )}
            <p className="font-mono text-[10px] text-muted dark:text-muted-dark max-w-[56ch]">
              Addressed: {l.barrier}
            </p>
            {l.outcome && (
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-muted-dark mt-2">
                {l.outcomeType === "approximate" ? "Approximate outcome: " : ""}
                {l.outcome}
              </p>
            )}
          </div>
          {l.caseStudyUrl ? (
            <Link href={l.caseStudyUrl} className="font-mono text-[11px] uppercase tracking-widest safelight-underline whitespace-nowrap self-center">
              Read case study
            </Link>
          ) : (
            <span />
          )}
        </div>
      ))}
    </div>
  );
}
