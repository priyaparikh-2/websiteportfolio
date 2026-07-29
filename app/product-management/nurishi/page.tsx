import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { nurishi as d } from "@/content/self-built-products/nurishi";
import { Breadcrumb } from "@/components/rivet-ai/Breadcrumb";
import { LoopDiagram } from "@/components/rivet-ai/LoopDiagram";
import { PullQuote } from "@/components/self-built-products/PullQuote";
import { NumberedList } from "@/components/self-built-products/NumberedList";
import { DecisionCallout } from "@/components/self-built-products/DecisionCallout";

export const metadata: Metadata = {
  title: "Nurishi · Self-Built Products · Priya Parikh"
};

export default function NurishiPage() {
  return (
    <article className="max-w-[900px] mx-auto px-6 md:px-10 py-16 md:py-24">
      <Breadcrumb
        trail={[
          { label: "Product Management", href: "/product-management" },
          { label: "Self-Built Products", href: "/product-management#work" },
          { label: "Nurishi" }
        ]}
      />

      {/* Hero */}
      <p className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
        {d.hero.eyebrow}
      </p>
      <h1 className="font-display text-display-lg max-w-[14ch] mb-4">{d.hero.title}</h1>
      <p className="font-display italic text-xl md:text-2xl max-w-[42ch] text-ink/80 dark:text-bone/80 mb-8">
        {d.hero.tagline}
      </p>
      <div className="max-w-[62ch] space-y-3 mb-10">
        {d.hero.intro.map((p, i) => (
          <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
        ))}
      </div>

      <div className="relative w-full aspect-[1384/860] bg-[#F7F6F2] mb-10">
        <Image
          src={d.hero.image.src}
          alt={d.hero.image.alt}
          fill
          priority
          className="object-contain"
          sizes="(max-width: 900px) 100vw, 900px"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-rule dark:border-rule-dark mb-16">
        <MetaField label="Role" value={d.hero.meta.role} />
        <MetaField label="Format" value={d.hero.meta.format} />
        <MetaField label="Status" value={d.hero.meta.status} />
        <MetaField label="Core rule" value={d.hero.meta.coreRule} />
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

      {/* The product rule */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.productRule.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3 mb-6">
          {d.productRule.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-muted-dark">
          {d.productRule.subheading}
        </p>
        <NumberedList items={d.productRule.principles} />
        <figure className="mt-8">
          <div className="relative w-full aspect-[663/769] max-w-md mx-auto bg-[#F7F6F2]">
            <Image
              src={d.productRule.visual.src}
              alt={d.productRule.visual.alt}
              fill
              className="object-contain"
              sizes="(max-width: 600px) 100vw, 448px"
            />
          </div>
          <figcaption className="font-mono text-[11px] text-muted dark:text-muted-dark mt-3 text-center">
            {d.productRule.visual.caption}
          </figcaption>
        </figure>
      </section>

      {/* How it works */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.howItWorks.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.howItWorks.intro.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <NumberedList items={d.howItWorks.steps} />
      </section>
      <figure className="mb-16">
        <div className="relative w-full aspect-[7/8] max-w-lg mx-auto bg-[#F7F6F2]">
          <Image
            src={d.howItWorks.visual.src}
            alt={d.howItWorks.visual.alt}
            fill
            className="object-contain"
            sizes="(max-width: 600px) 100vw, 500px"
          />
        </div>
        <figcaption className="font-mono text-[11px] text-muted dark:text-muted-dark mt-3 text-center">
          {d.howItWorks.visual.caption}
        </figcaption>
      </figure>

      {/* Diary, Progress, and the reward layer */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.connectedFeatures.heading}
        </h2>
        <p className="font-body text-base max-w-[62ch] text-ink/90 dark:text-bone/90">
          {d.connectedFeatures.intro}
        </p>
        <NumberedList items={d.connectedFeatures.features} />
        <p className="font-body text-sm max-w-[62ch] text-ink/80 dark:text-bone/80">
          {d.connectedFeatures.closing}
        </p>
      </section>

      {/* A coach that leads, not waits */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.leadsNotWaits.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.leadsNotWaits.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <DecisionCallout label={d.leadsNotWaits.calloutLabel}>{d.leadsNotWaits.callout}</DecisionCallout>
      </section>

      {/* Visual direction */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.visualDirection.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3 mb-8">
          {d.visualDirection.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <div className="relative w-[160px] h-[70px]">
          <Image src={d.visualDirection.logo.src} alt={d.visualDirection.logo.alt} fill className="object-contain object-left" sizes="160px" />
        </div>
      </section>

      {/* From idea to prototype */}
      <section className="mb-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.fromIdeaToPrototype.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.fromIdeaToPrototype.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
      </section>
      <LoopDiagram data={d.fromIdeaToPrototype.flow} />
      <p className="font-mono text-[11px] text-muted dark:text-muted-dark max-w-[62ch] mb-16 -mt-6">
        {d.fromIdeaToPrototype.caption}
      </p>

      {/* What I would test next */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.whatIdTestNext.heading}
        </h2>
        <p className="font-body text-base max-w-[62ch] text-ink/90 dark:text-bone/90 mb-2">
          {d.whatIdTestNext.intro}
        </p>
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
        {d.nav.next && (
          <Link href={d.nav.next.href} className="safelight-underline font-mono text-xs uppercase tracking-widest text-right">
            {d.nav.next.label} →
          </Link>
        )}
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
