import Image from "next/image";
import Link from "next/link";
import { profile } from "@/content/profile";
import { primaryLinks } from "@/content/links";
import { LinkList } from "@/components/LinkList";
import { AboutAccordion } from "@/components/AboutAccordion";

const sections = [
  {
    label: "Product Management",
    href: "/product-management",
    subtitle: "AI products, workflow systems, and self-built tools."
  },
  {
    label: "House of Belonging",
    href: "/house-of-belonging",
    subtitle: "Writing, gatherings, selfhood, and the question of home."
  }
];

export default function HomePage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] grid md:grid-cols-2">
      {/* Left: portrait + essential links */}
      <div className="relative border-b md:border-b-0 md:border-r border-rule dark:border-rule-dark flex flex-col px-6 md:px-10 py-10 md:py-14">
        <div className="relative w-full max-w-[380px] aspect-[4/5] border border-rule dark:border-rule-dark overflow-hidden">
          <Image
            src={profile.portrait.src}
            alt={profile.portrait.alt}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 380px"
          />
        </div>
        <div className="mt-10 pt-6 border-t border-rule dark:border-rule-dark max-w-[380px]">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-muted-dark mb-3">
            {profile.tagline}
          </p>
          <LinkList links={primaryLinks} />
        </div>
      </div>

      {/* Right: name, primary navigation, about accordion */}
      <div className="flex flex-col justify-between px-6 md:px-12 py-10 md:py-14">
        <div>
          <h1 className="font-display text-display-xl">{profile.displayName}</h1>

          <nav aria-label="Sections" className="mt-12 md:mt-16 flex flex-col gap-1">
            {sections.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="group border-t border-rule dark:border-rule-dark py-6 flex items-baseline justify-between safelight-underline"
              >
                <span className="font-display text-display-md">{s.label}</span>
                <span className="hidden sm:block font-mono text-xs text-muted dark:text-muted-dark ml-6 max-w-[26ch] text-right">
                  {s.subtitle}
                </span>
              </Link>
            ))}
            <div className="border-t border-b border-rule dark:border-rule-dark" />
          </nav>
        </div>

        <div className="mt-16">
          <AboutAccordion />
        </div>
      </div>
    </div>
  );
}
