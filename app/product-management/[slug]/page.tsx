import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies } from "@/content/product-projects";
import { CaseStudyTemplate } from "@/components/CaseStudyTemplate";

export function generateStaticParams() {
  return caseStudies.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = caseStudies.find((s) => s.slug === params.slug);
  return { title: study ? `${study.title} · Priya Parikh` : "Case study" };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = caseStudies.find((s) => s.slug === params.slug);
  if (!study) notFound();
  return <CaseStudyTemplate study={study} />;
}
