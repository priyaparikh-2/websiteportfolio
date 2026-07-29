import { ProductCaseStudy } from "../types";

// SAMPLE: replace every bracketed field. Duplicate this file for each new
// case study and add it to the `caseStudies` array in index.ts.
export const sampleCaseStudy: ProductCaseStudy = {
  slug: "rivetai-case-study-01",
  title: "RivetAI Product Case Study 01",
  company: "RivetAI",
  year: "[ADD YEAR]",
  role: "Product Manager",
  status: "shipped",
  confidentiality: "redacted",

  summary: "[ADD ONE-SENTENCE PROJECT SUMMARY]",
  problem: "[ADD PROBLEM STATEMENT]",
  keyDecisions: [
    "[ADD KEY DECISION 1]",
    "[ADD KEY DECISION 2]"
  ],
  outcome: "[ADD OUTCOME OR CURRENT STATUS]",

  whyItMattered: "[ADD WHY THIS PROBLEM MATTERED]",
  context: "[ADD CONTEXT AND CONSTRAINTS]",
  usersOrCustomers: "[ADD USERS OR CUSTOMERS]",
  tradeoffs: ["[ADD TRADEOFF 1]"],
  collaboration: "[ADD COLLABORATION NOTES]",
  solution: "[ADD SOLUTION DESCRIPTION]",
  metrics: [
    { label: "[METRIC LABEL]", value: "[ADD VERIFIED METRIC]", kind: "internal" }
  ],
  stakeholderEvidence: "[ADD STAKEHOLDER OR USER EVIDENCE, IF AVAILABLE]",
  lessonsLearned: "[ADD WHAT WAS LEARNED]",
  nextSteps: "[ADD WHAT YOU WOULD DO NEXT]",

  images: [
    { src: "[ADD SCREENSHOT]", alt: "[ADD DESCRIPTIVE ALT TEXT]" }
  ],
  links: [
    { label: "[ADD EXTERNAL LINK LABEL]", href: "[ADD EXTERNAL LINK]", external: true }
  ],

  featuredFor: ["ai-product", "b2b-saas", "product-strategy"]
};
