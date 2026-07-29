export type VibecodedProduct = {
  name: string;
  heroImage?: { src: string; alt: string };
  demoUrl?: string;
  githubUrl?: string;
  premise: string;
  userProblem: string;
  intendedUser: string;
  hypothesis: string;
  solution: string;
  decisions: string[];
  aiFunctionality: string;
  stack: string[];
  evaluationApproach?: string;
  constraints?: string;
  learned?: string;
  status: "live" | "in progress" | "prototype" | "archived";
  roadmap?: string[];
};

// Placeholder, no vibecoded product is published yet.
export const vibecodedProducts: VibecodedProduct[] = [];
