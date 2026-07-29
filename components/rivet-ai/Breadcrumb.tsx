import Link from "next/link";

export function Breadcrumb({ trail }: { trail: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-muted-dark mb-8">
      {trail.map((item, i) => (
        <span key={item.label}>
          {item.href ? (
            <Link href={item.href} className="safelight-underline">
              {item.label}
            </Link>
          ) : (
            <span>{item.label}</span>
          )}
          {i < trail.length - 1 && <span className="mx-2" aria-hidden>/</span>}
        </span>
      ))}
    </nav>
  );
}
