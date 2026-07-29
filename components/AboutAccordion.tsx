"use client";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { primaryLinks } from "@/content/links";
import { LinkList } from "./LinkList";

export function AboutAccordion() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function openFromHash() {
      if (window.location.hash === "#about") {
        setOpen(true);
        requestAnimationFrame(() => {
          ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }
    openFromHash();
    window.addEventListener("open-about", openFromHash);
    window.addEventListener("hashchange", openFromHash);
    return () => {
      window.removeEventListener("open-about", openFromHash);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, []);

  return (
    <div ref={ref} id="about" className="border-t border-rule dark:border-rule-dark pt-6 scroll-mt-24">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="about-panel"
        data-active={open}
        className="safelight-underline flex items-baseline justify-between w-full text-left group"
      >
        <span className="font-display text-display-md">About</span>
        <span className="font-mono text-xs text-muted dark:text-muted-dark transition-transform duration-500 editorial" aria-hidden>
          {open ? "−" : "+"}
        </span>
      </button>

      <div id="about-panel" className="accordion-panel" data-open={open}>
        <div>
          <div className="pt-6 pb-2 max-w-[62ch] space-y-4">
            {profile.aboutParagraphs.map((p, i) => (
              <p key={i} className="font-body text-base leading-relaxed text-ink/90 dark:text-bone/90">
                {p}
              </p>
            ))}
            <LinkList links={primaryLinks} />
          </div>
        </div>
      </div>
    </div>
  );
}
