import { SiteLink } from "@/content/links";

// Renders only confirmed-public links. Anything with isPublic:false is
// skipped so unverified/placeholder URLs never ship to production.
export function LinkList({ links }: { links: SiteLink[] }) {
  const visible = links.filter((l) => l.isPublic);
  if (visible.length === 0) {
    return (
      <p className="font-mono text-[11px] text-muted dark:text-muted-dark">
        [No links confirmed public yet, see content/links.ts]
      </p>
    );
  }
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
      {visible.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            className="safelight-underline font-mono text-xs uppercase tracking-widest"
          >
            {link.label}
            {link.external && <span aria-hidden> ↗</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
