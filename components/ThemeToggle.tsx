"use client";
import { useEffect, useState } from "react";
import { applyTheme, getInitialTheme } from "@/lib/theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    setTheme(getInitialTheme());
  }, []);

  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    applyTheme(next);
  }

  return (
    <button
      onClick={toggle}
      aria-pressed={theme === "dark"}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="safelight-glow font-mono text-xs uppercase tracking-widest border border-rule dark:border-rule-dark px-3 py-1.5"
    >
      {theme === "dark" ? "Dark" : "Light"}
    </button>
  );
}
