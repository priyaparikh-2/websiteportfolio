import Link from "next/link";
import type { Metadata } from "next";
import { rivetAIOverview } from "@/content/rivet-ai/overview";
import { Breadcrumb } from "@/components/rivet-ai/Breadcrumb";
import { MetricBlock } from "@/components/rivet-ai/MetricBlock";
import { RivetAIConfidentialityNote } from "@/components/rivet-ai/RivetAIConfidentialityNote";
import { ProductLaunchIndex } from "@/components/rivet-ai/ProductLaunchIndex";

export const metadata: Metadata = {
  title: "RivetAI · Product Management · Priya Parikh"
};

export default function RivetAIOverviewPage() {
  const o = rivetAIOverview;
  return (
    <div className="max-w-[1100px] mx-auto px-6 md:px-10 py-16 md:py-24">
      <Breadcrumb
        trail={[
          { label: "Product Management", href: "/product-management" },
          { label: "RivetAI" }
        ]}
      />

      <header className="mb-14">
        <p className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {o.eyebrow}
        </p>
        <h1 className="font-display text-display-lg max-w-[22ch] mb-8">{o.headline}</h1>
        <div className="max-w-[64ch] space-y-4">
          {o.intro.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">
              {p}
            </p>
          ))}
        </div>
      </header>

      {/* Role metadata */}
      <div className="grid sm:grid-cols-4 gap-6 py-8 border-y border-rule dark:border-rule-dark mb-16">
        <MetaField label="Role" value={o.meta.role} />
        <MetaField label="Period" value={o.meta.period} />
        <MetaField label="Product" value={o.meta.product} />
        <MetaField label="Market" value={o.meta.market} />
      </div>

      {/* Five scope metrics */}
      <section className="mb-20">
        <MetricBlock metrics={o.metrics} />
      </section>

      {/* Case study index */}
      <section className="mb-20">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-8">
          Case studies
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {o.caseStudies.map((cs) => (
            <Link
              key={cs.slug}
              href={`/product-management/rivet-ai/${cs.slug}`}
              className="group border border-rule dark:border-rule-dark p-6 flex flex-col justify-between safelight-glow"
            >
              <div>
                <h3 className="font-display text-2xl mb-3">{cs.title}</h3>
                <p className="font-body text-sm text-ink/80 dark:text-bone/80 mb-4">{cs.summary}</p>
                <ul className="flex flex-wrap gap-2 mb-6">
                  {cs.tags.map((tag) => (
                    <li key={tag} className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark border border-rule dark:border-rule-dark px-2 py-1">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-widest safelight-underline" data-active="true">
                Read case study
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Four launches across the core product */}
      <section className="mb-20 border-t border-rule dark:border-rule-dark pt-10">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-2">
          Four launches across the core product
        </h2>
        <p className="font-body text-sm text-ink/70 dark:text-bone/70 max-w-[60ch] mb-8">
          Each addressed a different barrier to adoption: feasibility, interoperability, usability, and access.
        </p>
        <ProductLaunchIndex launches={o.majorLaunches} />
      </section>

      {/* Representation: text only, no image required */}
      <section className="mb-16 border-t border-rule dark:border-rule-dark pt-10">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark mb-3">
          {o.representation.eyebrow}
        </p>
        <p className="font-display text-xl mb-3">{o.representation.heading}</p>
        <p className="font-body text-sm max-w-[60ch] text-ink/85 dark:text-bone/85">{o.representation.copy}</p>
      </section>

      <RivetAIConfidentialityNote note={o.confidentialityNote} />
    </div>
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
