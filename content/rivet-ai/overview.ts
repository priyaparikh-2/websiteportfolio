import { MetricBlockData, CaseStudyPreview, MajorLaunch } from "./types";

// No real enterprise company names are published on this site. Where the
// story requires it, copy refers to "a major global entertainment studio"
// and invites direct inquiry.
export const enterpriseInquiryNote =
  "Specific company names are available on request, reach out directly to learn more.";

export const rivetAIOverview = {
  eyebrow: "PRODUCT MANAGEMENT · RIVETAI",
  headline: "Building an AI film-production platform across indie and enterprise workflows.",
  intro: [
    "RivetAI was an AI-powered budgeting and scheduling platform for filmmakers and production teams. As Product Manager and acting product lead, I worked across customer research, roadmap strategy, feature development, product positioning, demonstrations, and enterprise conversations.",
    "My work centered on two connected problems: making the core scheduling product useful enough to support a filmmaker's complete workflow, and determining whether RivetAI could create a more durable business beyond its original indie subscription model."
  ],

  meta: {
    role: "Product Manager · Acting Product Lead",
    period: "May 2024–November 2025",
    product: "AI-powered film-production budgeting and scheduling",
    market: "Independent filmmakers and enterprise production organizations"
  },

  // Five compact editorial metrics, no charts, no methodology explanation.
  metrics: [
    { value: "60+", label: "User and client interviews" },
    { value: "20+", label: "Agile sprints owned across discovery and launch" },
    { value: "4", label: "Major product initiatives launched" },
    { value: "4", label: "Enterprise engagements: 2 pilots and 2 partnerships" },
    { value: "~25%", label: "Reduction in user churn following Actor Availability" }
  ] as MetricBlockData[],

  caseStudies: [
    {
      slug: "actor-availability",
      title: "Actor Availability for Scheduling Feasibility",
      summary:
        "RivetAI could generate a production schedule, but users still had to determine whether the required actors could work on the proposed dates. Integrating cast availability into the scheduling engine closed a recurring drop-off point, made the workflow more complete, and contributed to an approximately 25% reduction in churn.",
      tags: ["Product discovery", "Scheduling logic", "Retention", "Workflow completion", "B2C product"]
    },
    {
      slug: "enterprise-pivot",
      title: "From Indie Tool to Enterprise Platform",
      summary:
        "When growth in RivetAI's original indie subscription model began to plateau, enterprise discovery revealed a larger opportunity. I helped validate that direction through research, product demonstrations, pilots, positioning, pricing work, and an exploratory television roadmap, converting four enterprise conversations into active product engagements: two pilots and two partnerships.",
      tags: ["Product strategy", "Enterprise discovery", "B2B direction", "Roadmap development", "Product-led business development"]
    }
  ] as CaseStudyPreview[],

  // The four confirmed major product launches across Priya's RivetAI tenure.
  // Only Actor Availability has an approved quantified outcome.
  majorLaunches: [
    {
      title: "Actor Availability",
      category: "Scheduling feasibility and retention",
      barrier: "A generated schedule could not be fully tested against real cast constraints",
      summary:
        "Added a calendar-based availability workflow, cast-priority logic, scheduling-engine inputs, and conflict flags so users could generate and repeatedly test production schedules around the people required to execute them.",
      outcome: "Approximately 25% reduction in user churn",
      outcomeType: "approximate",
      caseStudyUrl: "/product-management/rivet-ai/actor-availability"
    },
    {
      title: "Movie Magic-Compatible Exports",
      category: "Interoperability",
      barrier: "RivetAI outputs needed to move into existing professional production workflows",
      summary:
        "Added CSV and Excel export options designed to move RivetAI schedules and production data into established professional workflows, including workflows relying on Movie Magic-readable formats.",
      outcome: null,
      caseStudyUrl: null
    },
    {
      title: "Core Product Redesign and Onboarding",
      category: "Activation and usability",
      barrier: "Users needed a clearer path through the product and toward actual value",
      summary:
        "Improved onboarding, navigation, contextual guidance, feature discovery, and the path from entering the product to establishing an active production project.",
      detail:
        "One change moved guidance closer to the moment of action, rather than relying only on an upfront tutorial, contextual prompts helped users identify the next meaningful step on an active production project.",
      outcome: null,
      caseStudyUrl: null
    },
    {
      title: "Single-Project Purchase",
      category: "Access and monetization",
      barrier: "A recurring subscription did not suit every project-based filmmaker",
      summary:
        "Introduced a one-time purchasing option that better matched the project-based working patterns of independent filmmakers and gave prospects a lower-commitment way to test RivetAI on a real production.",
      detail: "The option functioned as both a lower-friction customer-access model and a sales-enablement tool.",
      outcome: null,
      caseStudyUrl: null
    }
  ] as MajorLaunch[],

  representation: {
    eyebrow: "REPRESENTATION",
    heading: "Busan International Film Festival",
    copy: "Represented RivetAI as a panelist and product demonstrator at the Busan International Film Festival, presenting the platform to an international film and technology audience."
  },

  confidentialityNote:
    "This case study focuses on my role, decisions, and product process. Certain interface details, customer information, and business metrics have been omitted or generalized to respect company confidentiality."
};
