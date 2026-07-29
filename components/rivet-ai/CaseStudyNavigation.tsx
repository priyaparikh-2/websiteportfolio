import Link from "next/link";
import { NavLink } from "@/content/rivet-ai/types";

export function CaseStudyNavigation({ previous, next }: { previous: NavLink; next: NavLink }) {
  return (
    <footer className="border-t border-rule dark:border-rule-dark pt-8 mt-16 flex flex-wrap justify-between gap-6">
      {previous ? (
        <Link href={previous.href} className="safelight-underline">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark mb-1">Previous</p>
          <p className="font-display text-lg">{previous.label}</p>
        </Link>
      ) : <span />}
      {next && (
        <Link href={next.href} className="safelight-underline text-right">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark mb-1">Next</p>
          <p className="font-display text-lg">{next.label}</p>
        </Link>
      )}
    </footer>
  );
}
