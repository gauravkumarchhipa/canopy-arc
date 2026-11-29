import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StructuredData, { breadcrumbData } from "../../components/seo/StructuredData";
import { absoluteUrl, pageMetadata, WEBSITE_ID } from "../../lib/seo";
import { workGrid } from "../../content/pages/work/grid";
import { ProjectHero, ProjectOverview, ProjectFooter } from "./ProjectSections";
import "./project-detail.css";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return workGrid.projects.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = workGrid.projects.find((entry) => entry.id === id);
  if (!project) notFound();
  return pageMetadata(`/work/${id}`, {
    title: `${project.name} Case Study`,
    description: project.description,
    image: project.image,
  });
}

export default async function WorkDetailPage({ params }: Props) {
  const { id } = await params;
  const index = workGrid.projects.findIndex((entry) => entry.id === id);
  if (index < 0) notFound();

  const project = workGrid.projects[index];
  const nextProject = workGrid.projects[(index + 1) % workGrid.projects.length];
  const path = `/work/${id}`;

  return (
    <div className="project-detail">
      <StructuredData nodes={[
        breadcrumbData("Work", "/work", project.name, path),
        {
          "@type": "WebPage",
          name: project.name,
          url: absoluteUrl(path),
          description: project.description,
          image: project.image ? absoluteUrl(project.image) : undefined,
          isPartOf: { "@id": WEBSITE_ID },
        },
      ]} />
      <ProjectHero project={project} />
      <div className="project-detail-shell project-detail-body">
        <ProjectOverview project={project} />
        <ProjectFooter nextProject={nextProject.id === id ? undefined : nextProject} />
      </div>
    </div>
  );
}
