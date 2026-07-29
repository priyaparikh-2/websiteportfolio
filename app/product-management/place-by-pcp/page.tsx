import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { placeByPcp as d } from "@/content/self-built-products/place-by-pcp";
import { Breadcrumb } from "@/components/rivet-ai/Breadcrumb";
import { PullQuote } from "@/components/self-built-products/PullQuote";
import { NumberedList } from "@/components/self-built-products/NumberedList";
import { DecisionCallout } from "@/components/self-built-products/DecisionCallout";
import { TwoImageRow } from "@/components/self-built-products/TwoImageRow";

export const metadata: Metadata = {
  title: "place by pcp · Self-Built Products · Priya Parikh"
};

export default function PlaceByPcpPage() {
  return (
    <article className="max-w-[900px] mx-auto px-6 md:px-10 py-16 md:py-24">
      <Breadcrumb
        trail={[
          { label: "Product Management", href: "/product-management" },
          { label: "Self-Built Products", href: "/product-management#work" },
          { label: "place by pcp" }
        ]}
      />

      {/* Hero */}
      <p className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
        {d.hero.eyebrow}
      </p>
      <div className="flex items-center gap-4 mb-4 flex-wrap">
        <h1 className="font-display text-display-lg lowercase">{d.hero.title}</h1>
        <div className="relative w-[100px] h-[56px]">
          <Image src={d.logo.src} alt={d.logo.alt} fill className="object-contain object-left" sizes="100px" />
        </div>
      </div>
      <p className="font-display italic text-xl md:text-2xl max-w-[44ch] text-ink/80 dark:text-bone/80 mb-8">
        {d.hero.tagline}
      </p>
      <div className="max-w-[62ch] space-y-3 mb-10">
        {d.hero.intro.map((p, i) => (
          <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-rule dark:border-rule-dark mb-10">
        <MetaField label="Role" value={d.hero.meta.role} />
        <MetaField label="Format" value={d.hero.meta.format} />
        <MetaField label="Status" value={d.hero.meta.status} />
        <MetaField label="Product areas" value={d.hero.meta.productAreas} />
      </div>

      <TwoImageRow
        first={{ src: d.hero.images.selections.src, alt: d.hero.combinedAlt }}
        second={{ src: d.hero.images.studio.src, alt: "" }}
        firstLabel="Selections"
        secondLabel="Studio"
      />
      <p className="font-mono text-[11px] text-muted dark:text-muted-dark max-w-[62ch] mb-16 -mt-4">
        {d.hero.caption}
      </p>

      {/* Why I made it */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.whyIMadeIt.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.whyIMadeIt.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <PullQuote>{d.whyIMadeIt.pullQuote}</PullQuote>
      </section>

      {/* The product decision */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.productDecision.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.productDecision.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <NumberedList items={d.productDecision.modes} />
        <p className="font-body text-base max-w-[62ch] text-ink/90 dark:text-bone/90 mb-4">{d.productDecision.closing}</p>
        <DecisionCallout label={d.productDecision.calloutLabel}>{d.productDecision.callout}</DecisionCallout>
      </section>

      {/* Capture where sourcing already happens */}
      <section className="mb-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.captureWhereSourcing.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3 mb-4">
          {d.captureWhereSourcing.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <ul className="flex flex-wrap gap-2 mb-4">
          {d.captureWhereSourcing.captureList.map((item) => (
            <li key={item} className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark border border-rule dark:border-rule-dark px-2 py-1">
              {item}
            </li>
          ))}
        </ul>
        <p className="font-body text-base max-w-[62ch] text-ink/90 dark:text-bone/90 mb-4">
          {d.captureWhereSourcing.afterCaptureList}
        </p>
        <p className="font-mono text-[11px] text-muted dark:text-muted-dark max-w-[62ch] mb-3">
          {d.captureWhereSourcing.technicalDetail}
        </p>
        <p className="font-body text-sm max-w-[62ch] text-ink/80 dark:text-bone/80">
          {d.captureWhereSourcing.duplicateDetail}
        </p>
      </section>

      {/* Major visual 1: browser-to-registry workflow */}
      <TwoImageRow
        first={d.workflowVisual.detect}
        second={d.workflowVisual.form}
      />
      <p className="font-mono text-[11px] text-muted dark:text-muted-dark max-w-[62ch] mb-8 -mt-4">
        {d.workflowVisual.caption}
      </p>
      <NumberedList items={d.workflowVisual.steps} />

      {/* The living registry */}
      <section className="mb-8 mt-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.livingRegistry.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3 mb-2">
          {d.livingRegistry.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6 my-8">
          {d.livingRegistry.capabilities.map((c) => (
            <div key={c.heading}>
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-muted-dark mb-1">
                {c.heading}
              </p>
              <p className="font-body text-sm text-ink/85 dark:text-bone/85 leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Major visual 2: structure and editing */}
      <TwoImageRow
        first={d.structureVisual.editor}
        second={d.structureVisual.table}
        emphasis="first-large"
      />
      <p className="font-mono text-[11px] text-muted dark:text-muted-dark max-w-[62ch] mb-16 -mt-4">
        {d.structureVisual.caption}
      </p>

      {/* Participation without chaos */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.participation.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3 mb-2">
          {d.participation.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <div className="grid sm:grid-cols-3 gap-6 my-8">
          {d.participation.roles.map((r) => (
            <div key={r.heading}>
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-muted-dark mb-2">
                {r.heading}
              </p>
              <p className="font-body text-sm text-ink/85 dark:text-bone/85 leading-relaxed">{r.body}</p>
            </div>
          ))}
        </div>
        <p className="font-body text-base max-w-[62ch] text-ink/90 dark:text-bone/90 mb-4">{d.participation.closing}</p>
        <DecisionCallout label={d.participation.calloutLabel}>{d.participation.callout}</DecisionCallout>
      </section>

      {/* Keeping conversation in context */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.conversationContext.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.conversationContext.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
      </section>

      {/* Studio as an experience */}
      <section className="mb-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.studioExperience.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.studioExperience.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <p className="font-body text-base max-w-[62ch] text-ink/90 dark:text-bone/90">{d.studioExperience.closing}</p>
      </section>
      <figure className="mb-16">
        <div className="relative w-full aspect-[16/10] bg-paper dark:bg-night border border-rule dark:border-rule-dark">
          <Image
            src={d.studioExperience.visual.src}
            alt={d.studioExperience.visual.alt}
            fill
            className="object-contain"
            sizes="(max-width: 900px) 100vw, 900px"
          />
        </div>
        <figcaption className="font-mono text-[11px] text-muted dark:text-muted-dark mt-3 max-w-[62ch]">
          {d.studioExperience.visual.caption}
        </figcaption>
      </figure>

      {/* Build choices */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.buildChoices.heading}
        </h2>
        <p className="font-body text-base max-w-[62ch] text-ink/90 dark:text-bone/90 mb-6">{d.buildChoices.intro}</p>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6 mb-6">
          {d.buildChoices.stack.map((s) => (
            <div key={s.label}>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark mb-1">{s.label}</p>
              <p className="font-display text-base mb-1">{s.value}</p>
              <p className="font-body text-sm text-ink/80 dark:text-bone/80 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
        <p className="font-body text-base max-w-[62ch] text-ink/90 dark:text-bone/90">{d.buildChoices.closing}</p>
      </section>

      {/* Product boundary */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.productBoundary.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.productBoundary.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <DecisionCallout label={d.productBoundary.calloutLabel}>{d.productBoundary.callout}</DecisionCallout>
      </section>

      {/* Most important product decisions */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.mostImportantDecisions.heading}
        </h2>
        <NumberedList items={d.mostImportantDecisions.decisions} />
      </section>

      {/* What I would test next */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.whatIdTestNext.heading}
        </h2>
        <p className="font-body text-base max-w-[62ch] text-ink/90 dark:text-bone/90 mb-2">{d.whatIdTestNext.intro}</p>
        <NumberedList items={d.whatIdTestNext.questions} />
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted dark:text-muted-dark">
          {d.whatIdTestNext.qualification}
        </p>
      </section>

      {/* What I learned */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.whatILearned.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.whatILearned.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
      </section>

      <footer className="border-t border-rule dark:border-rule-dark pt-8 flex flex-wrap justify-between gap-6">
        <Link href={d.nav.back.href} className="safelight-underline font-mono text-xs uppercase tracking-widest">
          {d.nav.back.label}
        </Link>
        <Link href={d.nav.next.href} className="safelight-underline font-mono text-xs uppercase tracking-widest text-right">
          {d.nav.next.label} →
        </Link>
      </footer>
    </article>
  );
}

function MetaField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark mb-1">{label}</p>
      <p className="font-body text-sm">{value}</p>
    </div>
  );
}
