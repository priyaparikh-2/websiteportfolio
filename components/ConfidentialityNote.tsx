import { ConfidentialityLevel } from "@/content/types";

const copy: Record<ConfidentialityLevel, string> = {
  public: "This case study is shared publicly.",
  redacted: "Some details in this case study have been redacted to protect confidential information.",
  "text-only": "Visuals for this project are withheld; this case study is presented as a text-only summary.",
  "request-access": "Full detail on this project is available on request."
};

export function ConfidentialityNote({ level }: { level: ConfidentialityLevel }) {
  if (level === "public") return null;
  return (
    <p className="font-mono text-[11px] uppercase tracking-wider text-muted dark:text-muted-dark border border-rule dark:border-rule-dark px-3 py-2 inline-block">
      {copy[level]}
    </p>
  );
}
