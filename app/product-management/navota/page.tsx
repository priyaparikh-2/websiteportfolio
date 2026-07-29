import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { navota as d } from "@/content/self-built-products/navota";
import { Breadcrumb } from "@/components/rivet-ai/Breadcrumb";
import { PullQuote } from "@/components/self-built-products/PullQuote";
import { NumberedList } from "@/components/self-built-products/NumberedList";
import { DecisionCallout } from "@/components/self-built-products/DecisionCallout";

export const metadata: Metadata = {
  title: "Navota · Self-Built Products · Priya Parikh"
};

export default function NavotaPage() {
  return (
    <article className="max-w-[900px] mx-auto px-6 md:px-10 py-16 md:py-24">
      <Breadcrumb
        trail={[
          { label: "Product Management", href: "/product-management" },
          { label: "Self-Built Products", href: "/product-management#work" },
          { label: "Navota" }
        ]}
      />

      {/* Hero */}
      <p className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
        {d.hero.eyebrow}
      </p>
      <h1 className="font-display text-display-lg max-w-[16ch] mb-4">{d.hero.title}</h1>
      <p className="font-display italic text-xl md:text-2xl max-w-[44ch] text-ink/80 dark:text-bone/80 mb-8">
        {d.hero.tagline}
      </p>
      <div className="max-w-[62ch] space-y-3 mb-10">
        {d.hero.intro.map((p, i) => (
          <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-rule dark:border-rule-dark mb-16">
        <MetaField label="Role" value={d.hero.meta.role} />
        <MetaField label="Format" value={d.hero.meta.format} />
        <MetaField label="Status" value={d.hero.meta.status} />
        <MetaField label="Primary output" value={d.hero.meta.primaryOutput} />
      </div>

      {/* Hero visual: page 1 primary, page 2 offset behind */}
      <div className="relative mb-20 h-[420px] md:h-[560px]">
        <div className="absolute right-0 top-6 w-[62%] md:w-[52%] h-[92%] opacity-70 rotate-2">
          <Image
            src={d.hero.image.secondarySrc}
            alt=""
            fill
            className="object-contain object-top"
            sizes="(max-width: 768px) 60vw, 400px"
          />
        </div>
        <div className="absolute left-0 top-0 w-[62%] md:w-[52%] h-full border border-rule dark:border-rule-dark bg-paper dark:bg-night">
          <Image
            src={d.hero.image.primarySrc}
            alt={d.hero.image.alt}
            fill
            priority
            className="object-contain"
            sizes="(max-width: 768px) 60vw, 400px"
          />
        </div>
      </div>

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
        <DecisionCallout label={d.productDecision.calloutLabel}>{d.productDecision.callout}</DecisionCallout>
      </section>

      {/* The intake */}
      <section className="mb-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.intake.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.intake.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <NumberedList items={d.intake.categories} />
      </section>
      <figure className="mb-16">
        <div className="relative w-full aspect-[16/9] bg-white border border-rule dark:border-rule-dark">
          <Image
            src={d.intake.visual.src}
            alt={d.intake.visual.alt}
            fill
            className="object-contain"
            sizes="(max-width: 900px) 100vw, 900px"
          />
        </div>
      </figure>

      {/* How it works */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.howItWorks.heading}
        </h2>
        <p className="font-body text-base max-w-[62ch] text-ink/90 dark:text-bone/90">{d.howItWorks.intro}</p>
        <NumberedList items={d.howItWorks.steps} />
      </section>

      {/* Three scenarios */}
      <section className="mb-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.threeScenarios.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.threeScenarios.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <NumberedList items={d.threeScenarios.scenarios} />
        <p className="font-body text-base max-w-[62ch] text-ink/90 dark:text-bone/90">{d.threeScenarios.closing}</p>
      </section>
      <figure className="mb-16">
        <div className="relative w-full aspect-[16/9] bg-white border border-rule dark:border-rule-dark">
          <Image
            src={d.threeScenarios.visual.src}
            alt={d.threeScenarios.visual.alt}
            fill
            className="object-contain"
            sizes="(max-width: 900px) 100vw, 900px"
          />
        </div>
        <figcaption className="font-mono text-[11px] text-muted dark:text-muted-dark mt-3 max-w-[62ch]">
          {d.threeScenarios.visual.caption}
        </figcaption>
      </figure>

      {/* What the report makes visible */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.reportMakesVisible.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3 mb-2">
          {d.reportMakesVisible.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6 my-8">
          {d.reportMakesVisible.categories.map((c) => (
            <div key={c.heading}>
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-muted-dark mb-1">
                {c.heading}
              </p>
              <p className="font-body text-sm text-ink/85 dark:text-bone/85 leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
        <PullQuote>{d.reportMakesVisible.pullQuote}</PullQuote>
      </section>

      {/* Example report */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.exampleReport.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.exampleReport.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <div className="mt-8 flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0">
          {d.exampleReport.gallery.map((img, i) => (
            <div
              key={i}
              className="relative shrink-0 w-[78%] sm:w-[45%] aspect-[1654/2339] border border-rule dark:border-rule-dark bg-paper dark:bg-night snap-center"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-contain"
                sizes="(max-width: 640px) 78vw, 350px"
              />
            </div>
          ))}
        </div>
        <p className="font-mono text-[11px] text-muted dark:text-muted-dark mt-3 max-w-[62ch]">
          {d.exampleReport.caption}
        </p>
        <a
          href={d.exampleReport.sampleReportUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="safelight-underline font-mono text-xs uppercase tracking-widest inline-block mt-4"
        >
          {d.exampleReport.sampleReportLabel} <span aria-hidden>↗</span>
          <span className="sr-only"> (opens PDF in a new tab)</span>
        </a>
      </section>

      {/* Trust */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.trust.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.trust.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <DecisionCallout label={d.trust.calloutLabel}>{d.trust.callout}</DecisionCallout>
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted dark:text-muted-dark max-w-[62ch] mt-2">
          {d.trust.qualification}
        </p>
      </section>

      {/* Core tradeoff */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.coreTradeoff.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.coreTradeoff.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
      </section>

      {/* Why this problem fit me */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.whyThisFitMe.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.whyThisFitMe.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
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
        <PullQuote>{d.whatILearned.pullQuote}</PullQuote>
      </section>

      <footer className="border-t border-rule dark:border-rule-dark pt-8 flex flex-wrap justify-between gap-6">
        <Link href={d.nav.back.href} className="safelight-underline font-mono text-xs uppercase tracking-widest">
          {d.nav.back.label}
        </Link>
        <Link href={d.nav.previous.href} className="safelight-underline font-mono text-xs uppercase tracking-widest text-right">
          ← {d.nav.previous.label}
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
