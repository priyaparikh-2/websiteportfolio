import Link from "next/link";
import type { Metadata } from "next";
import { foreverHome as d } from "@/content/house-of-belonging/forever-home";
import { profile } from "@/content/profile";
import { Breadcrumb } from "@/components/rivet-ai/Breadcrumb";
import { HobPullQuote } from "@/components/house-of-belonging/HobPullQuote";
import { LabeledBlockGrid } from "@/components/house-of-belonging/LabeledBlockGrid";

export const metadata: Metadata = {
  title: "A Forever Home in Indiana · House of Belonging · Priya Parikh"
};

export default function ForeverHomePage() {
  return (
    <article className="max-w-[900px] mx-auto px-6 md:px-10 py-16 md:py-24">
      <Breadcrumb
        trail={[
          { label: "House of Belonging", href: "/house-of-belonging" },
          { label: "A Forever Home in Indiana" }
        ]}
      />

      <p className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
        {d.hero.eyebrow}
      </p>
      <h1 className="font-display text-display-lg max-w-[18ch] mb-4">{d.hero.title}</h1>
      <p className="font-display italic text-xl md:text-2xl max-w-[44ch] text-ink/80 dark:text-bone/80 mb-8">
        {d.hero.subtitle}
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-rule dark:border-rule-dark mb-10">
        <MetaField label="Role" value={d.hero.meta.role} />
        <MetaField label="Period" value={d.hero.meta.period} />
        <MetaField label="Status" value={d.hero.meta.status} />
        <MetaField label="Project type" value={d.hero.meta.projectType} />
      </div>

      <div className="border p-5 max-w-[62ch] mb-14" style={{ borderColor: "#952C2D", backgroundColor: "#FDF1E8" }}>
        <p className="font-body text-sm leading-relaxed" style={{ color: "#5a1c1c" }}>{d.wipNote}</p>
      </div>

      <div className="max-w-[62ch] space-y-3 mb-16">
        {d.intro.map((p, i) => (
          <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
        ))}
      </div>

      {/* The work */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.theWork.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.theWork.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <LabeledBlockGrid items={d.theWork.scope} />
      </section>

      {/* Key decisions */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.keyDecisions.heading}
        </h2>
        <p className="font-body text-base max-w-[62ch] text-ink/90 dark:text-bone/90">{d.keyDecisions.intro}</p>
        <LabeledBlockGrid items={d.keyDecisions.decisions} />
      </section>

      {/* Offering */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.offering.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.offering.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <LabeledBlockGrid items={d.offering.services} columns={3} />
      </section>

      {/* Process deck */}
      <div className="border border-dashed border-rule dark:border-rule-dark p-6 max-w-[62ch] mb-16">
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-muted-dark mb-1">
          {d.processDeck.label}
        </p>
        <p className="font-display text-xl mb-3">{d.processDeck.status}</p>
        <p className="font-body text-sm text-ink/70 dark:text-bone/70">{d.processDeck.supportingLine}</p>
      </div>

      {/* Reflection */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.reflection.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.reflection.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <HobPullQuote>{d.reflection.pullQuote}</HobPullQuote>
      </section>

      <footer className="border-t border-rule dark:border-rule-dark pt-8 flex flex-wrap justify-between gap-6">
        <Link href={d.closing.back.href} className="safelight-underline font-mono text-xs uppercase tracking-widest">
          {d.closing.back.label}
        </Link>
        <a
          href={`mailto:${profile.contactEmail}`}
          className="safelight-underline font-mono text-xs uppercase tracking-widest text-right"
        >
          {d.closing.contactLabel}
        </a>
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
