// Unified work grid for the Product Management page. RivetAI (employer
// case study) and self-built products (Ordinary Pleasures, and future
// entries) live side by side as visually aligned cards. Distinction between
// the two is carried in the `meta` line, not a separate section heading.

export type WorkArtwork =
  | { kind: "wordmark"; text: string }
  | { kind: "image"; src: string; alt: string; bg: string; fit?: "mark" | "full" };

export type WorkItem = {
  slug: string;
  href: string;
  title: string;
  meta: string;
  summary: string;
  artwork: WorkArtwork;
  cta: string;
};

export const workItems: WorkItem[] = [
  {
    slug: "rivet-ai",
    href: "/product-management/rivet-ai",
    title: "RIVETAI",
    meta: "May 2024–November 2025 · Product Manager · Acting Product Lead",
    summary: "Building an AI film-production platform across indie and enterprise workflows, two full case studies inside.",
    artwork: {
      kind: "image",
      src: "/images/rivet-ai/logo.png",
      alt: "RivetAI logo, a circular R mark in gold on a black field, beside the RivetAI wordmark.",
      bg: "bg-black",
      fit: "full"
    },
    cta: "View RivetAI overview"
  },
  {
    slug: "place-by-pcp",
    href: "/product-management/place-by-pcp",
    title: "PLACE",
    meta: "Self-built product · Interior design · Client collaboration",
    summary: "A shared, living workspace for selections, inspiration, and client decisions.",
    artwork: {
      kind: "image",
      src: "/images/place-by-pcp/logo.png",
      alt: "place by pcp wordmark beside a sketched chair illustration on a cream field.",
      bg: "bg-[#F3F1E6]"
    },
    cta: "View case study"
  },
  {
    slug: "navota",
    href: "/product-management/navota",
    title: "NAVOTA",
    meta: "Self-built product · Film finance · Decision support",
    summary: "Film incentive analysis built for production decisions, not headline percentages.",
    artwork: {
      kind: "image",
      src: "/images/navota/navota-logo.png",
      alt: "Navota wordmark in black lowercase lettering with a chartreuse dot.",
      bg: "bg-white"
    },
    cta: "View case study"
  },
  {
    slug: "ordinary-pleasures",
    href: "/product-management/ordinary-pleasures",
    title: "ORDINARY PLEASURES",
    meta: "Self-built product · Mobile · Attention",
    summary: "A social app designed to be used less, so you notice more.",
    artwork: {
      kind: "image",
      src: "/images/ordinary-pleasures/logo.png",
      alt: "Ordinary Pleasures wordmark in irregular orange and red lettering.",
      bg: "bg-[#F5EDE0]"
    },
    cta: "View case study"
  },
  {
    slug: "nurishi",
    href: "/product-management/nurishi",
    title: "NURISHI",
    meta: "Self-built product · Web & mobile · Health",
    summary: "An AI health coach for Indian parents that plans with you, in the food you already cook.",
    artwork: {
      kind: "image",
      src: "/images/nurishi/nurishi-logo.png",
      alt: "Nurishi wordmark in orange lettering on a dark green field.",
      bg: "bg-transparent",
      fit: "full"
    },
    cta: "View case study"
  }
];
