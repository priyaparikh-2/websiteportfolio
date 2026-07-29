import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { writersEvening as d } from "@/content/house-of-belonging/writers-evening";
import { Breadcrumb } from "@/components/rivet-ai/Breadcrumb";
import { NumberedSteps } from "@/components/house-of-belonging/NumberedSteps";
import { LabeledBlockGrid } from "@/components/house-of-belonging/LabeledBlockGrid";

export const metadata: Metadata = {
  title: "Writers' Evening · House of Belonging · Priya Parikh"
};

export default function WritersEveningPage() {
  return (
    <article className="max-w-[900px] mx-auto px-6 md:px-10 py-16 md:py-24">
      <Breadcrumb
        trail={[
          { label: "House of Belonging", href: "/house-of-belonging" },
          { label: "Writers' Evening" }
        ]}
      />

      <p className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
        {d.hero.eyebrow}
      </p>
      <h1 className="font-display text-display-lg max-w-[16ch] mb-8">{d.hero.title}</h1>
      <div className="max-w-[62ch] space-y-3 mb-10">
        {d.hero.intro.map((p, i) => (
          <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-rule dark:border-rule-dark mb-14">
        <MetaField label="Format" value={d.hero.meta.format} />
        <MetaField label="Reach" value={d.hero.meta.reach} />
        <MetaField label="Cities" value={d.hero.meta.cities} />
        <MetaField label="Status" value={d.hero.meta.status} />
      </div>

      <figure className="mb-20">
        <div className="relative w-full aspect-[1920/645] border border-rule dark:border-rule-dark">
          <Image src={d.banner.src} alt={d.banner.alt} fill className="object-contain" sizes="900px" />
        </div>
        <figcaption className="font-mono text-[11px] text-muted dark:text-muted-dark mt-3 max-w-[62ch]">
          {d.banner.caption}
        </figcaption>
      </figure>

      {/* Why it exists */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.whyItExists.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.whyItExists.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
      </section>

      {/* The format */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.format.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.format.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <NumberedSteps items={d.format.steps} />
      </section>

      {/* Main room image */}
      <figure className="mb-20">
        <div className="relative w-full aspect-[3/2] border border-rule dark:border-rule-dark overflow-hidden">
          <Image src={d.mainRoomImage.src} alt={d.mainRoomImage.alt} fill className="object-cover" sizes="900px" />
        </div>
        <figcaption className="font-mono text-[11px] text-muted dark:text-muted-dark mt-3 max-w-[62ch]">
          {d.mainRoomImage.caption}
        </figcaption>
      </figure>

      {/* Alone together */}
      <section className="mb-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.aloneTogether.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.aloneTogether.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
      </section>
      <div className="grid grid-cols-2 gap-4 mb-20">
        <div className="col-span-2 relative aspect-[3/2] border border-rule dark:border-rule-dark overflow-hidden">
          <Image src={d.aloneTogether.images.wide.src} alt={d.aloneTogether.images.wide.alt} fill className="object-cover" sizes="900px" />
        </div>
        <div className="relative aspect-[3/4] border border-rule dark:border-rule-dark overflow-hidden">
          <Image src={d.aloneTogether.images.portrait1.src} alt={d.aloneTogether.images.portrait1.alt} fill className="object-cover" sizes="450px" />
        </div>
        <div className="relative aspect-[3/4] border border-rule dark:border-rule-dark overflow-hidden">
          <Image src={d.aloneTogether.images.portrait2.src} alt={d.aloneTogether.images.portrait2.alt} fill className="object-cover" sizes="450px" />
        </div>
      </div>

      {/* Community, not workshop */}
      <section className="mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.communityNotWorkshop.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.communityNotWorkshop.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
        <LabeledBlockGrid items={d.communityNotWorkshop.principles} />
      </section>

      {/* Hosting */}
      <section className="mb-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.hosting.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.hosting.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
      </section>
      <figure className="mb-20">
        <div className="relative w-full aspect-[3/2] border border-rule dark:border-rule-dark overflow-hidden">
          <Image src={d.hosting.image.src} alt={d.hosting.image.alt} fill className="object-cover" sizes="900px" />
        </div>
      </figure>

      {/* Across cities */}
      <section className="mb-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted dark:text-muted-dark mb-4">
          {d.acrossCities.heading}
        </h2>
        <div className="max-w-[62ch] space-y-3">
          {d.acrossCities.body.map((p, i) => (
            <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">{p}</p>
          ))}
        </div>
      </section>
      <figure className="mb-8">
        <div className="relative w-full aspect-[3/2] border border-rule dark:border-rule-dark overflow-hidden">
          <Image src={d.acrossCities.image.src} alt={d.acrossCities.image.alt} fill className="object-cover" sizes="900px" />
        </div>
      </figure>
      <p className="font-body text-lg max-w-[56ch] text-ink/90 dark:text-bone/90 mb-20">
        {d.acrossCities.closingLine}
      </p>

      <footer className="border-t border-rule dark:border-rule-dark pt-8 flex flex-wrap justify-between items-baseline gap-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted dark:text-muted-dark mb-2">
            {d.closingLinks.heading}
          </p>
          <a
            href={d.closingLinks.instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-widest safelight-underline"
          >
            {d.closingLinks.instagram.label} <span aria-hidden>↗</span>
          </a>
        </div>
        <Link href={d.closingLinks.back.href} className="safelight-underline font-mono text-xs uppercase tracking-widest">
          {d.closingLinks.back.label}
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
