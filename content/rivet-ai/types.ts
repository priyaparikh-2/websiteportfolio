// Shared types for the RivetAI section. All copy, metrics, and configurable
// labels live in content/rivet-ai/*.ts, never hard-coded in components.

export type MetricBlockData = { value: string; label: string; note?: string };

export type EvidenceLabel =
  | "APPROXIMATE METRIC"
  | "PRESENT-DAY REFLECTION"
  | "ENTERPRISE DISCOVERY AND PILOT-STAGE ROADMAP EXPLORATION";

// TL;DR labels differ per case study (Problem/Evidence/Decision/Result vs.
// Challenge/Question/Role/Outcome), kept generic rather than fixed fields.
export type TLDRItem = { label: string; body: string };

export type WorkflowColumn = { heading: string; steps: string[]; breakAfterStep?: number };
export type BeforeAfterWorkflowData = {
  before: WorkflowColumn;
  after: WorkflowColumn;
  caption: string;
};

export type LoopStage = { label: string; body: string };
export type LoopDiagramData = { stages: LoopStage[]; label?: string };

export type SegmentComparisonData = {
  leftTitle: string;
  leftItems: string[];
  rightTitle: string;
  rightItems: string[];
  label: string;
};

export type CaseStudyPreview = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
};

export type MajorLaunch = {
  title: string;
  category: string;
  barrier: string;
  summary: string;
  detail?: string; // optional supporting sentence: concrete example or directional signal
  outcome: string | null;
  outcomeType?: "approximate" | "verified";
  caseStudyUrl: string | null;
};

export type NavLink = { label: string; href: string } | null;

export type ReflectionData = {
  heading: string;
  intro?: string;
  items: string[];
};
