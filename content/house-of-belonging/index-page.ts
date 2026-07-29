import { IndexCard, ExternalLink } from "./types";

// Every string below is supplied verbatim by Priya, do not rewrite,
// summarize, or embellish. Only responsive line breaks/typography may vary.

export const hobIndex = {
  eyebrow: "ONGOING PRACTICE",
  title: "HOUSE OF BELONGING",
  headline: "House of Belonging is a working theory of how to inhabit a life.",
  intro: [
    "House of Belonging is the ongoing practice that gives the rest of my work a throughline. It moves between homes, writing, gatherings, and research, but keeps returning to the same question: what makes a life feel like one's own?",
    "It is deliberately unfinished. House of Belonging is where I test what home can mean when it is treated as a practice rather than an address."
  ],
  wordmark: {
    src: "/images/house-of-belonging/wordmark.png",
    alt: "House of Belonging wordmark in dark-red serif lettering on a cream background."
  },
  externalLinks: [
    { label: "WEBSITE", href: "https://houseofbelonging.com" },
    { label: "SUBSTACK", href: "https://houseofbelonging.substack.com/" },
    { label: "INSTAGRAM", href: "https://www.instagram.com/house_ofbelonging/" }
  ] as ExternalLink[],

  cards: [
    {
      slug: "writers-evening",
      href: "/house-of-belonging/writers-evening",
      title: "WRITERS' EVENING",
      description: "A recurring gathering for an uninterrupted hour of writing, alone together.",
      metaLine: "COMMUNITY · WRITING · BANGALORE, KENTUCKY & NEW YORK",
      cta: "ENTER THE GATHERING",
      treatment: "image",
      image: {
        src: "/images/house-of-belonging/writers-evening-card.png",
        alt: "WRITER'S EVENING artwork in cream lettering on a deep blue field."
      }
    },
    {
      slug: "forever-home-indiana",
      href: "/house-of-belonging/forever-home-indiana",
      title: "A FOREVER HOME IN INDIANA",
      description: "Interior design and cross-functional project leadership for a bespoke new-build residence.",
      metaLine: "MARCH 2026–PRESENT · IN PROGRESS",
      secondaryLabel: "INTERIOR DESIGN & RESIDENTIAL PROJECT LEAD",
      cta: "VIEW PROJECT",
      treatment: "typography"
    },
    {
      slug: "ongoing-practice",
      href: "/house-of-belonging/ongoing-practice",
      title: "THE ONGOING PRACTICE",
      description: "Writing, images, fragments, and public experiments around home, selfhood, attention, and belonging.",
      metaLine: "WEBSITE · SUBSTACK · INSTAGRAM",
      cta: "FOLLOW THE PRACTICE",
      treatment: "image",
      image: {
        src: "/images/house-of-belonging/wordmark.png",
        alt: "House of Belonging wordmark in dark-red serif lettering on a cream background."
      }
    },
    {
      slug: "becoming-ones-own-audience",
      href: "/house-of-belonging/becoming-ones-own-audience",
      title: "BECOMING ONE'S OWN AUDIENCE",
      description: "An accepted conference paper on self-witnessing, mediation, and the ambiguous conditions through which selfhood takes shape.",
      metaLine: "SOPHERE OTHERNESS CONFERENCE · NOVEMBER 2026 · UPCOMING",
      cta: "READ THE ABSTRACT",
      treatment: "typography"
    }
  ] as IndexCard[],

  closing: {
    line: "For writing, gatherings, or home-related collaborations, say hello.",
    emailLinkText: "say hello"
  }
};
