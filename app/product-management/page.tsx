import type { Metadata } from "next";
import { workItems } from "@/content/product-management/work";
import { WorkCard } from "@/components/product-management/WorkCard";
import { writing } from "@/content/writing";
import { speaking } from "@/content/speaking";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Product Management · Priya Parikh"
};

export default function ProductManagementPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 md:px-10">
      <header className="py-16 md:py-24 border-b border-rule dark:border-rule-dark">
        <p className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          Product Management
        </p>
        <h1 className="font-display text-display-lg max-w-[16ch]">
          {profile.positioningStatement}
        </h1>
      </header>

      {/* Work: RivetAI and self-built products together, one aligned grid */}
      <section id="work" className="py-16 md:py-24 border-b border-rule dark:border-rule-dark scroll-mt-24">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-10">
          Work
        </h2>
        <div className="grid sm:grid-cols-2 gap-8">
          {workItems.map((item) => (
            <WorkCard key={item.slug} item={item} />
          ))}
        </div>
      </section>

      {/* Technical writing */}
      {writing.length > 0 && (
        <section className="py-16 md:py-24 border-b border-rule dark:border-rule-dark">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-10">
            Technical writing
          </h2>
          <ul className="divide-y divide-rule dark:divide-rule-dark border-t border-rule dark:border-rule-dark">
            {writing.map((w) => (
              <li key={w.slug} className="py-5 flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-body">{w.title}</span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-muted-dark">
                  {w.date}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Speaking and media */}
      {speaking.length > 0 && (
        <section className="py-16 md:py-24">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-10">
            Speaking &amp; media
          </h2>
          <ul className="divide-y divide-rule dark:divide-rule-dark border-t border-rule dark:border-rule-dark">
            {speaking.map((s) => (
              <li key={s.title} className="py-5">
                <p className="font-body">{s.title}</p>
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-muted-dark mt-1">
                  {s.eventOrPublication} · {s.format}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
