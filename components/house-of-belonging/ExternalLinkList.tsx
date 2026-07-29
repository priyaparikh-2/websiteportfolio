import { ExternalLink } from "@/content/house-of-belonging/types";

export function ExternalLinkList({ links, className = "" }: { links: ExternalLink[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-8 gap-y-2 ${className}`}>
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-widest safelight-underline"
          >
            {link.label} <span aria-hidden>↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
