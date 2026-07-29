import type { Metadata } from "next";
import { actorAvailability as d } from "@/content/rivet-ai/actor-availability";
import { rivetAIOverview } from "@/content/rivet-ai/overview";
import { Breadcrumb } from "@/components/rivet-ai/Breadcrumb";
import { CaseStudyMeta } from "@/components/rivet-ai/CaseStudyMeta";
import { CaseStudyTLDR } from "@/components/rivet-ai/CaseStudyTLDR";
import { LoopDiagram } from "@/components/rivet-ai/LoopDiagram";
import { EditorialWorkflow } from "@/components/rivet-ai/EditorialWorkflow";
import { CaseStudyReflection } from "@/components/rivet-ai/CaseStudyReflection";
import { CaseStudyNavigation } from "@/components/rivet-ai/CaseStudyNavigation";
import { RivetAIConfidentialityNote } from "@/components/rivet-ai/RivetAIConfidentialityNote";
import { EvidenceLabel } from "@/components/rivet-ai/EvidenceLabel";

export const metadata: Metadata = {
  title: `${d.title} · RivetAI · Priya Parikh`
};

export default function ActorAvailabilityPage() {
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

      {/* The one prominent quantified-outcome block for this page */}
      <div className="mb-10 border border-rule dark:border-rule-dark p-6 max-w-md">
        <div className="mb-1">
          <EvidenceLabel label="APPROXIMATE METRIC" />
        </div>
        <p className="font-display text-5xl mt-3 mb-1" style={{ textShadow: "0 0 28px rgba(214,255,59,0.14)" }}>
          {d.prominentOutcome.value}
        </p>
        <p className="font-body text-base mb-3">{d.prominentOutcome.label}</p>
        <p className="font-mono text-[11px] text-muted dark:text-muted-dark leading-relaxed">
          {d.prominentOutcome.qualifier}
        </p>
      </div>

      <CaseStudyMeta role={d.metadata.role} focus={d.metadata.focus} outcome={d.metadata.outcome} />
      <CaseStudyTLDR items={d.tldr} />

      <Section heading={d.problem.heading} body={d.problem.body} />
      <Section heading={d.decision.heading} body={d.decision.body} />

      {/* Major visual 1: calendar-to-schedule workflow */}
      <LoopDiagram data={d.workflowLoop} />
      <div className="flex flex-wrap gap-x-6 gap-y-1 mb-2 -mt-6">
        {d.priorityKey.map((p) => (
          <p key={p.tier} className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark">
            {p.tier}: {p.weight}
          </p>
        ))}
      </div>
      <p className="font-mono text-[11px] text-muted dark:text-muted-dark max-w-[62ch] mb-10">{d.visualCaption}</p>

      {/* Illustrative edge case: sidebar callout, not a major section */}
      <div className="border-l-2 border-rule dark:border-rule-dark pl-5 mb-10 max-w-[62ch]">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark mb-2">
          {d.edgeCase.label}
        </p>
        {d.edgeCase.body.map((p, i) => (
          <p key={i} className="font-body text-sm text-ink/80 dark:text-bone/80 mb-2">{p}</p>
        ))}
        <p className="font-mono text-[10px] text-muted dark:text-muted-dark italic">{d.edgeCase.disclaimer}</p>
      </div>

      <Section heading={d.constraint.heading} body={d.constraint.body} />

      {/* Major visual 2: before / after */}
      <EditorialWorkflow data={d.workflow} />

      <Section heading={d.outcome.heading} body={d.outcome.body} />

      <p className="font-body text-sm max-w-[62ch] text-ink/80 dark:text-bone/80 mb-14">
        {d.enterpriseRelevance}
      </p>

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
      <h2 className="font-display text-2xl max-w-[24ch] mb-4">{heading}</h2>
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
