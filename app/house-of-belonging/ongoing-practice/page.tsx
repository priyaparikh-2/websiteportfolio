import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ongoingPractice as d } from "@/content/house-of-belonging/ongoing-practice";
import { Breadcrumb } from "@/components/rivet-ai/Breadcrumb";
import { HobPullQuote } from "@/components/house-of-belonging/HobPullQuote";

export const metadata: Metadata = {
  title: "The Ongoing Practice · House of Belonging · Priya Parikh"
};

export default function OngoingPracticePage() {
  return (
    <article className="max-w-[900px] mx-auto px-6 md:px-10 py-16 md:py-24">
      <Breadcrumb
        trail={[
          { label: "House of Belonging", href: "/house-of-belonging" },
          { label: "The Ongoing Practice" }
        ]}
      />

      <p className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
        {d.hero.eyebrow}
      </p>
      <h1 className="font-display text-display-lg max-w-[16ch] mb-4">{d.hero.title}</h1>
      <p className="font-display italic text-xl md:text-2xl max-w-[46ch] text-ink/80 dark:text-bone/80 mb-10">
        {d.hero.subtitle}
      </p>

      <div className="relative w-full aspect-[16/6] mb-16 border border-rule dark:border-rule-dark overflow-hidden">
        <Image
          src={d.hero.wordmark.src}
          alt={d.hero.wordmark.alt}
          fill
          className="object-contain"
          sizes="900px"
          style={{ backgroundColor: "#FDF1E8" }}
        />
      </div>

      <div className="max-w-[62ch] space-y-3 mb-20">
        {d.intro.map((p, i) => (
          <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-20">
        {d.channels.map((c) => (
          <div key={c.title} className="border border-rule dark:border-rule-dark p-6 flex flex-col justify-between">
            <div>
              <p className="font-display text-lg mb-2">{c.title}</p>
              <p className="font-body text-sm text-ink/85 dark:text-bone/85 mb-3">{c.description}</p>
              {c.supportingCopy && (
                <p className="font-body text-xs text-ink/70 dark:text-bone/70 mb-3">{c.supportingCopy}</p>
              )}
            </div>
            <a
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] uppercase tracking-widest safelight-underline mt-2 inline-block"
            >
              {c.linkLabel} <span aria-hidden>↗</span>
            </a>
          </div>
        ))}
      </div>

      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.philosophy.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.philosophy.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <HobPullQuote>{d.philosophy.pullQuote}</HobPullQuote>
      </section>

      <footer className="border-t border-rule dark:border-rule-dark pt-8">
        <Link href={d.back.href} className="safelight-underline font-mono text-xs uppercase tracking-widest">
          {d.back.label}
        </Link>
      </footer>
    </article>
  );
}
