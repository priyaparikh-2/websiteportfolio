import type { Metadata } from "next";
import { hobIndex } from "@/content/house-of-belonging/index-page";
import { profile } from "@/content/profile";
import { IndexCard } from "@/components/house-of-belonging/IndexCard";
import { ExternalLinkList } from "@/components/house-of-belonging/ExternalLinkList";

export const metadata: Metadata = {
  title: "House of Belonging · Priya Parikh"
};

export default function HouseOfBelongingPage() {
  const o = hobIndex;
  return (
    <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 md:py-24">
      <p className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
        {o.eyebrow}
      </p>
      <h1 className="font-display text-display-lg max-w-[20ch] mb-6">{o.headline}</h1>
      <div className="max-w-[64ch] space-y-4 mb-10">
        {o.intro.map((p, i) => (
          <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">
            {p}
          </p>
        ))}
      </div>

      <ExternalLinkList links={o.externalLinks} className="mb-14" />

      {/* Cards */}
      <div className="grid md:grid-cols-2 gap-8 mb-24">
        {o.cards.map((card) => (
          <IndexCard key={card.slug} card={card} />
        ))}
      </div>

      {/* Closing */}
      <div className="border-t border-rule dark:border-rule-dark pt-10">
        <p className="font-body text-lg max-w-[50ch] text-ink/90 dark:text-bone/90 mb-6">
          {o.closing.line.split(o.closing.emailLinkText)[0]}
          <a
            href={`mailto:${profile.contactEmail}`}
            className="safelight-underline"
          >
            {o.closing.emailLinkText}
          </a>
          {o.closing.line.split(o.closing.emailLinkText)[1]}
        </p>
        <ExternalLinkList links={o.externalLinks} />
      </div>
    </div>
  );
}
