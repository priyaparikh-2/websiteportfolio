export type ExternalLink = { label: string; href: string };

export type IndexCard = {
  slug: string;
  href: string;
  title: string;
  description: string;
  metaLine: string;
  secondaryLabel?: string;
  cta: string;
  treatment: "image" | "typography";
  image?: { src: string; alt: string };
};

export type LabeledBlock = { label: string; body: string };
export type NumberedBlock = { number: string; label: string; body: string };
