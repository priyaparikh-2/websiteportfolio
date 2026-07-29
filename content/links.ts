// Central link registry. Every external/internal link on the site should be
// sourced from here so link labels and destinations stay consistent.
// isPublic: false hides the link from render until confirmed.

export type SiteLink = {
  label: string;
  href: string;
  external: boolean;
  isPublic: boolean;
  note?: string;
};

export const primaryLinks: SiteLink[] = [
  {
    label: "Resume",
    href: "/resume.pdf",
    external: false,
    isPublic: true
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/priyacparikh/",
    external: true,
    isPublic: true
  },
  {
    label: "Email",
    href: "mailto:priyaparikh@gmail.com",
    external: false,
    isPublic: true
  },
  {
    label: "Substack",
    href: "https://houseofbelonging.substack.com/",
    external: true,
    isPublic: true
  }
];
