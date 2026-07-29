import Image from "next/image";
import { ProductCaseStudy } from "@/content/types";
import { ConfidentialityNote } from "./ConfidentialityNote";
import { MetricCallout } from "./MetricCallout";

// Progressive disclosure: the top block alone should be readable in ~1 minute.
// Any optional section is omitted entirely when its data is empty.
export function CaseStudyTemplate({ study }: { study: ProductCaseStudy }) {
  return (
    <article className="max-w-[900px] mx-auto px-6 md:px-10 py-16 md:py-24">
      <header className="space-y-6 mb-16">
        <p className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark">
          {study.company} · {study.year} · {study.role}
        </p>
        <h1 className="font-display text-display-lg">{study.title}</h1>
        <p className="font-body text-lg max-w-[62ch] text-ink/90 dark:text-bone/90">{study.summary}</p>
        <ConfidentialityNote level={study.confidentiality} />
      </header>

      <Section title="The problem">
        <p>{study.problem}</p>
      </Section>

      {study.whyItMattered && (
        <Section title="Why it mattered">
          <p>{study.whyItMattered}</p>
        </Section>
      )}

      {study.context && (
        <Section title="Context and constraints">
          <p>{study.context}</p>
        </Section>
      )}

      {study.usersOrCustomers && (
        <Section title="Users or customers">
          <p>{study.usersOrCustomers}</p>
        </Section>
      )}

      <Section title="Key decisions">
        <ul className="space-y-2 list-none">
          {study.keyDecisions.map((d, i) => (
            <li key={i} className="pl-6 relative before:content-['–'] before:absolute before:left-0 before:text-muted dark:before:text-muted-dark">
              {d}
            </li>
          ))}
        </ul>
      </Section>

      {study.tradeoffs && study.tradeoffs.length > 0 && (
        <Section title="Tradeoffs">
          <ul className="space-y-2 list-none">
            {study.tradeoffs.map((t, i) => (
              <li key={i} className="pl-6 relative before:content-['–'] before:absolute before:left-0 before:text-muted dark:before:text-muted-dark">
                {t}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {study.collaboration && (
        <Section title="Collaboration">
          <p>{study.collaboration}</p>
        </Section>
      )}

      {study.solution && (
        <Section title="Solution">
          <p>{study.solution}</p>
        </Section>
      )}

      {study.images.length > 0 && (
        <Section title="Visual evidence">
          <div className="grid gap-4">
            {study.images.map((img, i) => (
              <div key={i} className="relative aspect-[16/10] border border-rule dark:border-rule-dark overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover grayscale-image"
                  sizes="(max-width: 900px) 100vw, 900px"
                />
                {img.caption && (
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted dark:text-muted-dark mt-2">
                    {img.caption}
                  </p>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section title="Outcome">
        <p>{study.outcome}</p>
      </Section>

      {study.metrics && study.metrics.length > 0 && (
        <Section title="Metrics">
          <MetricCallout metrics={study.metrics} />
        </Section>
      )}

      {study.stakeholderEvidence && (
        <Section title="Stakeholder or user evidence">
          <p>{study.stakeholderEvidence}</p>
        </Section>
      )}

      {study.lessonsLearned && (
        <Section title="What I learned">
          <p>{study.lessonsLearned}</p>
        </Section>
      )}

      {study.nextSteps && (
        <Section title="What I would do next">
          <p>{study.nextSteps}</p>
        </Section>
      )}

      {study.links.length > 0 && (
        <footer className="pt-10 border-t border-rule dark:border-rule-dark flex flex-wrap gap-6">
          {study.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target={l.external ? "_blank" : undefined}
              rel={l.external ? "noopener noreferrer" : undefined}
              className="safelight-underline font-mono text-xs uppercase tracking-widest"
            >
              {l.label}
              {l.external && <span aria-hidden> ↗</span>}
            </a>
          ))}
        </footer>
      )}
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-3">
        {title}
      </h2>
      <div className="font-body text-base leading-relaxed max-w-[62ch] text-ink/90 dark:text-bone/90 space-y-3">
        {children}
      </div>
    </section>
  );
}
