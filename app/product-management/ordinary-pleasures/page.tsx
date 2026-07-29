import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ordinaryPleasures as d } from "@/content/self-built-products/ordinary-pleasures";
import { Breadcrumb } from "@/components/rivet-ai/Breadcrumb";
import { PullQuote } from "@/components/self-built-products/PullQuote";
import { NumberedList } from "@/components/self-built-products/NumberedList";
import { CaptionedImage } from "@/components/self-built-products/CaptionedImage";
import { DecisionCallout } from "@/components/self-built-products/DecisionCallout";

export const metadata: Metadata = {
  title: "Ordinary Pleasures · Self-Built Products · Priya Parikh"
};

export default function OrdinaryPleasuresPage() {
  return (
    <article className="max-w-[900px] mx-auto px-6 md:px-10 py-16 md:py-24">
      <Breadcrumb
        trail={[
          { label: "Product Management", href: "/product-management" },
          { label: "Self-Built Products", href: "/product-management#work" },
          { label: "Ordinary Pleasures" }
        ]}
      />

      {/* Hero */}
      <p className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
        {d.hero.eyebrow}
      </p>
      <h1 className="font-display text-display-lg max-w-[16ch] mb-4">{d.hero.title}</h1>
      <p className="font-display italic text-xl md:text-2xl max-w-[42ch] text-ink/80 dark:text-bone/80 mb-8">
        {d.hero.tagline}
      </p>
      <div className="max-w-[62ch] space-y-3 mb-10">
        {d.hero.intro.map((p, i) => (
          <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-rule dark:border-rule-dark mb-12">
        <MetaField label="Role" value={d.hero.meta.role} />
        <MetaField label="Format" value={d.hero.meta.format} />
        <MetaField label="Status" value={d.hero.meta.status} />
        <MetaField label="Core rule" value={d.hero.meta.coreRule} />
      </div>

      <div className="relative w-full aspect-[16/9] bg-[#F5EDE0] mb-20">
        <Image
          src={d.hero.image.src}
          alt={d.hero.image.alt}
          fill
          priority
          className="object-contain p-4"
          sizes="(max-width: 900px) 100vw, 900px"
        />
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
      <section className="mb-8">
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
      </section>
      <CaptionedImage
        src={d.productRule.visual.src}
        alt={d.productRule.visual.alt}
        caption={d.productRule.visual.caption}
        aspect="aspect-[6/1]"
      />

      {/* How it works */}
      <section className="mb-8 mt-16">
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
      <CaptionedImage
        src={d.howItWorks.visual.src}
        alt={d.howItWorks.visual.alt}
        caption={d.howItWorks.visual.caption}
        aspect="aspect-[9/10]"
      />

      {/* A social product with an exit */}
      <section className="mb-16 mt-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.exit.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.exit.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <DecisionCallout label={d.exit.calloutLabel}>{d.exit.callout}</DecisionCallout>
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
        <div className="relative w-[160px] h-[60px]">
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
      <CaptionedImage
        src={d.fromIdeaToPrototype.visual.src}
        alt={d.fromIdeaToPrototype.visual.alt}
        caption={d.fromIdeaToPrototype.visual.caption}
        aspect="aspect-[2/1]"
      />

      {/* What I would test next */}
      <section className="mb-16 mt-16">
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
