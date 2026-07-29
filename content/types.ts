// Shared content types. All product case studies and House of Belonging
// pieces are typed against these so new entries only require filling in data,
// never touching layout code.

export type ConfidentialityLevel = "public" | "redacted" | "text-only" | "request-access";

export type CaseStudyImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type MetricEntry = {
  label: string;
  value: string;
  kind: "public" | "internal" | "directional" | "qualitative-estimate";
};

export type ProductCaseStudy = {
  slug: string;
  title: string;
  company: string;
  year: string;
  role: string;
  status: "shipped" | "in progress" | "archived" | "concept";
  confidentiality: ConfidentialityLevel;

  // shown in the index / one-minute read
  summary: string;
  problem: string;
  keyDecisions: string[]; // 2–3 bullets, shown at index level
  outcome: string;

  // full case study, omit any field to hide that section
  whyItMattered?: string;
  context?: string;
  usersOrCustomers?: string;
  tradeoffs?: string[];
  collaboration?: string;
  solution?: string;
  metrics?: MetricEntry[];
  stakeholderEvidence?: string;
  lessonsLearned?: string;
  nextSteps?: string;

  images: CaseStudyImage[];
  links: { label: string; href: string; external: boolean }[];

  // used to reorder/hide featured work per the role being targeted
  featuredFor: string[];
};

export type EditorialPiece = {
  slug: string;
  title: string;
  type: "essay" | "poetry" | "travel writing" | "criticism" | "notebook";
  date: string;
  excerpt: string;
  image?: CaseStudyImage;
  externalHref?: string;
  hasInternalPage: boolean;
};
