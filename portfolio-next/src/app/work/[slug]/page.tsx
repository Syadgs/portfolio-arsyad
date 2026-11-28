import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/portfolio";
import { CaseStudyClient } from "@/components/CaseStudyClient";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return <CaseStudyClient project={project} nextProject={nextProject} />;
}
