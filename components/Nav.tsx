"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { profile } from "@/content/profile";

const items = [
  { label: "Product Management", href: "/product-management" },
  { label: "House of Belonging", href: "/house-of-belonging" },
  // Static page in public/place, so it uses a plain link instead of client routing
  { label: "Place by PCP", href: "/place", plain: true }
];

export function Nav() {
  const pathname = usePathname();
  const router = useRouter();

  function goAbout(e: React.MouseEvent) {
    e.preventDefault();
    if (pathname === "/") {
      window.dispatchEvent(new CustomEvent("open-about"));
      history.pushState(null, "", "/#about");
    } else {
      router.push("/#about");
    }
  }

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-paper/90 dark:bg-night/90 border-b border-rule dark:border-rule-dark">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <nav
        aria-label="Primary"
        className="max-w-[1400px] mx-auto flex items-center justify-between px-6 md:px-10 h-16"
      >
        <Link
          href="/"
          className="font-display text-sm md:text-base tracking-[0.08em] uppercase safelight-underline"
        >
          {profile.displayName}
        </Link>
        <div className="flex items-center gap-6 md:gap-8">
          {items.map((item) => {
            const active = pathname?.startsWith(item.href);
            const Tag = item.plain ? "a" : Link;
            return (
              <Tag
                key={item.href}
                href={item.href}
                data-active={active}
                aria-current={active ? "page" : undefined}
                className="hidden sm:inline font-mono text-[11px] uppercase tracking-widest safelight-underline"
              >
                {item.label}
              </Tag>
            );
          })}
          <a
            href="/#about"
            onClick={goAbout}
            className="font-mono text-[11px] uppercase tracking-widest safelight-underline"
          >
            About
          </a>
          <ThemeToggle />
          <details className="sm:hidden relative">
            <summary
              className="list-none cursor-pointer font-mono text-[11px] uppercase tracking-widest safelight-glow border border-rule dark:border-rule-dark px-2 py-1"
              aria-label="Open menu"
            >
              Menu
            </summary>
            <div className="absolute right-0 mt-2 w-56 bg-paper dark:bg-night border border-rule dark:border-rule-dark p-2 flex flex-col">
              {items.map((item) => {
                const Tag = item.plain ? "a" : Link;
                return (
                  <Tag
                    key={item.href}
                    href={item.href}
                    className="px-3 py-2 font-mono text-xs uppercase tracking-widest hover:bg-rule/30 dark:hover:bg-rule-dark/30"
                  >
                    {item.label}
                  </Tag>
                );
              })}
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
