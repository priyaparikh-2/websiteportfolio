// Shared types for the Self-Built Products section (Ordinary Pleasures,
// and future entries: Nurishi, Navota. All copy is supplied verbatim by
// Priya and must not be rewritten by components.

export type ProductCardData = {
  slug: string;
  name: string;
  tagline: string;
  metaLine: string; // e.g. "SELF-BUILT PRODUCT · MOBILE · ATTENTION"
  cardImage: { src: string; alt: string };
  cardImageBg: string; // tailwind class for the artwork field behind the logo
};

export type NumberedItem = { number: string; heading: string; body: string };
