import { MetadataRoute } from "next";
import { caseStudies } from "@/content/product-projects";

const base = "https://priyacparikh.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/product-management`, lastModified: new Date() },
    { url: `${base}/product-management/rivet-ai`, lastModified: new Date() },
    { url: `${base}/product-management/rivet-ai/actor-availability`, lastModified: new Date() },
    { url: `${base}/product-management/rivet-ai/enterprise-pivot`, lastModified: new Date() },
    { url: `${base}/product-management/ordinary-pleasures`, lastModified: new Date() },
    { url: `${base}/product-management/navota`, lastModified: new Date() },
    { url: `${base}/product-management/nurishi`, lastModified: new Date() },
    { url: `${base}/product-management/place-by-pcp`, lastModified: new Date() },
    { url: `${base}/house-of-belonging`, lastModified: new Date() },
    { url: `${base}/house-of-belonging/writers-evening`, lastModified: new Date() },
    { url: `${base}/house-of-belonging/forever-home-indiana`, lastModified: new Date() },
    { url: `${base}/house-of-belonging/ongoing-practice`, lastModified: new Date() },
    { url: `${base}/house-of-belonging/becoming-ones-own-audience`, lastModified: new Date() },
    ...caseStudies.map((s) => ({
      url: `${base}/product-management/${s.slug}`,
      lastModified: new Date()
    }))
  ];
}
