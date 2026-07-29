import type { Metadata } from "next";
import { enterprisePivot as d } from "@/content/rivet-ai/enterprise-pivot";
import { rivetAIOverview } from "@/content/rivet-ai/overview";
import { Breadcrumb } from "@/components/rivet-ai/Breadcrumb";
import { CaseStudyMeta } from "@/components/rivet-ai/CaseStudyMeta";
import { CaseStudyTLDR } from "@/components/rivet-ai/CaseStudyTLDR";
import { SegmentComparison } from "@/components/rivet-ai/SegmentComparison";
import { CaseStudyReflection } from "@/components/rivet-ai/CaseStudyReflection";
import { CaseStudyNavigation } from "@/components/rivet-ai/CaseStudyNavigation";
import { RivetAIConfidentialityNote } from "@/components/rivet-ai/RivetAIConfidentialityNote";

export const metadata: Metadata = {
  title: `${d.title} · RivetAI · Priya Parikh`
};

export default function EnterprisePivotPage() {
  return (
    <article className="max-w-[900px] mx-auto px-6 md:px-10 py-16 md:py-24">
      <Breadcrumb
        trail={[
          { label: "Product Management", href: "/product-management" },
          { label: "RivetAI", href: "/product-management/rivet-ai" },
          { label: d.title }
        ]}
      />

      <p className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">{d.eyebrow}</p>
      <h1 className="font-display text-display-lg max-w-[20ch] mb-4">{d.title}</h1>
      <p className="font-display italic text-xl md:text-2xl max-w-[42ch] text-ink/80 dark:text-bone/80 mb-6">
        {d.subtitle}
      </p>
      <div className="max-w-[62ch] space-y-3 mb-10">
        {d.heroSummary.map((p, i) => (
          <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
        ))}
      </div>

      <CaseStudyMeta role={d.metadata.role} focus={d.metadata.focus} outcome={d.metadata.outcome} />
      <CaseStudyTLDR items={d.tldr} />

      <Section heading={d.strategicProblem.heading} body={d.strategicProblem.body} />
      <Section heading={d.research.heading} body={d.research.body} />

      {/* Major visual 1: indie vs enterprise context */}
      <SegmentComparison data={d.segmentComparison} />

      <Section heading={d.judgment.heading} body={d.judgment.body} />

      <section className="mb-10">
        <h2 className="font-display text-2xl max-w-[26ch] mb-4">{d.whatIDid.heading}</h2>
        <p className="font-body text-base leading-relaxed max-w-[62ch] text-ink/90 dark:text-bone/90 mb-4">
          {d.whatIDid.body}
        </p>
        <ul className="max-w-[62ch] space-y-1.5">
          {d.whatIDid.items.map((item) => (
            <li key={item} className="font-body text-sm text-ink/85 dark:text-bone/85 pl-6 relative before:content-['–'] before:absolute before:left-0 before:text-muted dark:before:text-muted-dark">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <div className="flex items-baseline gap-3 mb-4 flex-wrap">
          <h2 className="font-display text-2xl max-w-[24ch]">{d.television.heading}</h2>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark border border-rule dark:border-rule-dark px-2 py-0.5">
            {d.television.statusLabel}
          </span>
        </div>
        <div className="max-w-[62ch] space-y-3">
          {d.television.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
      </section>

      {/* Major visual 2: film vs episodic TV considerations */}
      <SegmentComparison data={d.filmToTV} />

      <p className="font-body text-sm max-w-[62ch] text-ink/85 dark:text-bone/85 mb-10 mt-8">{d.progress}</p>

      {/* The one prominent quantified-outcome block for this page */}
      <section className="mb-10 border border-rule dark:border-rule-dark p-6">
        <h2 className="font-display text-2xl max-w-[26ch] mb-6">{d.outcome.heading}</h2>
        <p className="font-display text-5xl mb-1" style={{ textShadow: "0 0 28px rgba(214,255,59,0.14)" }}>
          {d.outcome.value}
        </p>
        <p className="font-body text-base mb-1">{d.outcome.label}</p>
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.outcome.sublabel}
        </p>
        <p className="font-body text-sm max-w-[60ch] text-ink/85 dark:text-bone/85">{d.outcome.body}</p>
      </section>

      <p className="font-body text-sm max-w-[62ch] text-ink/80 dark:text-bone/80 mb-14">{d.connection}</p>

      <CaseStudyReflection data={d.reflection} />

      <div className="mb-10">
        <RivetAIConfidentialityNote note={rivetAIOverview.confidentialityNote} />
      </div>

      <CaseStudyNavigation previous={d.nav.previous} next={d.nav.next} />
    </article>
  );
}

function Section({ heading, body }: { heading: string; body: string[] }) {
  return (
    <section className="mb-10">
      <h2 className="font-display text-2xl max-w-[26ch] mb-4">{heading}</h2>
      <div className="max-w-[62ch] space-y-3">
        {body.map((p, i) => (
          <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}
