import Link from "next/link";
import type { Metadata } from "next";
import { conferencePaper as d } from "@/content/house-of-belonging/conference-paper";
import { Breadcrumb } from "@/components/rivet-ai/Breadcrumb";

export const metadata: Metadata = {
  title: "Becoming One's Own Audience · House of Belonging · Priya Parikh"
};

export default function ConferencePaperPage() {
  return (
    <article className="max-w-[900px] mx-auto px-6 md:px-10 py-16 md:py-24">
      <Breadcrumb
        trail={[
          { label: "House of Belonging", href: "/house-of-belonging" },
          { label: "Becoming One's Own Audience" }
        ]}
      />

      <p className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
        {d.hero.eyebrow}
      </p>
      <h1 className="font-display text-display-lg max-w-[18ch] mb-4">{d.hero.title}</h1>
      <p className="font-display italic text-xl md:text-2xl max-w-[44ch] text-ink/80 dark:text-bone/80 mb-8">
        {d.hero.subtitle}
      </p>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 py-6 border-y border-rule dark:border-rule-dark mb-14">
        <MetaField label="Format" value={d.hero.meta.format} />
        <MetaField label="Conference" value={d.hero.meta.conference} />
        <MetaField label="Date" value={d.hero.meta.date} />
        <MetaField label="Status" value={d.hero.meta.status} />
        <MetaField label="Areas" value={d.hero.meta.areas} />
      </div>

      <div className="max-w-[62ch] space-y-3 mb-16">
        {d.intro.map((p, i) => (
          <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
        ))}
      </div>

      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-6">
          {d.abstract.heading}
        </h2>
        <div className="max-w-[64ch] space-y-4">
          {d.abstract.paragraphs.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.largerQuestion.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.largerQuestion.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
      </section>

      <footer className="border-t border-rule dark:border-rule-dark pt-8">
        <Link href={d.back.href} className="safelight-underline font-mono text-xs uppercase tracking-widest">
          {d.back.label}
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
