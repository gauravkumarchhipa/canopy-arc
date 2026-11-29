import Image from "next/image";
import Link from "next/link";
import StudioHero from "../../components/layout/StudioHero";
import Heading from "../../components/ui/Heading";
import Button from "../../components/ui/Button";
import ArrowIcon from "../../components/ui/ArrowIcon";
import WorkProductIcon from "../../components/sections/work/WorkProductIcon";
import type { ProductLink } from "../../content/pages/work/grid";
import ProjectModel from "./ProjectModel";

export function ProjectHero({ project }: { project: ProductLink }) {
  return (
    <StudioHero className="project-detail-hero" aria-labelledby="project-detail-title">
      <div className="project-detail-shell project-detail-hero-inner">
        <Link href="/work#work-projects" className="project-detail-link project-detail-back">
          <ArrowIcon direction="left" /> Back to Our Work
        </Link>
        <div className="project-detail-hero-grid">
          <div>
            <p className="project-detail-label project-detail-category">{project.category}</p>
            <Heading level={1} id="project-detail-title">{project.name}</Heading>
            <p className="project-detail-summary">{project.description}</p>
            <div className="project-detail-actions">
              <Button as="a" variant="header-primary" href="#project-overview">
                Explore Case Study <ArrowIcon direction="down" />
              </Button>
              <a className="project-detail-link" href={project.url} target="_blank" rel="noopener noreferrer">
                {project.liveLabel ?? "Open Live Project"} <ArrowIcon /><span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <ProjectModel key={project.id} id={project.id} name={project.name} icon={project.icon} />
        </div>
      </div>
    </StudioHero>
  );
}

export function ProjectOverview({ project }: { project: ProductLink }) {
  return (
    <>
      <section id="project-overview" className="project-detail-overview" aria-labelledby="project-overview-title">
        <div>
          <Heading id="project-overview-title">Project overview</Heading>
          <p className="project-detail-summary">{project.overview ?? project.description}</p>
        </div>
        <dl className="project-detail-facts">
          <div><dt>Year</dt><dd>{project.year}</dd></div>
          {project.highlight && <div><dt>Project type</dt><dd>{project.highlight}</dd></div>}
        </dl>
      </section>
      {project.id === "sahai-ai" && (
        <section className="project-detail-panel" aria-labelledby="sahai-resources">
          <Heading id="sahai-resources">Explore Sahai AI</Heading>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            <li><Link className="project-detail-link" href="/features">Sahai AI features</Link></li>
            <li><Link className="project-detail-link" href="/how-it-works">How Sahai AI works</Link></li>
            <li><Link className="project-detail-link" href="/pricing">Sahai AI plans</Link></li>
            <li><Link className="project-detail-link" href="/for-doctors">Sahai AI for doctors</Link></li>
            <li><Link className="project-detail-link" href="/privacy-policy">Sahai AI privacy policy</Link></li>
            <li><Link className="project-detail-link" href="/delete-account">Sahai AI account deletion</Link></li>
          </ul>
        </section>
      )}
      {!!project.capabilities?.length && (
        <section aria-labelledby="project-capabilities-title">
          <Heading id="project-capabilities-title">What the project delivers</Heading>
          <div className="project-detail-capabilities">
            {project.capabilities.map(({ title, description }) => (
              <article className="project-detail-panel" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      {project.image && (
        <figure className="project-detail-preview" aria-labelledby="project-preview-title">
          <figcaption>
            <Heading id="project-preview-title">Project preview</Heading>
          </figcaption>
          <Image src={project.image} alt={`${project.name} website homepage`} width={1120} height={700}
            sizes="(max-width: 640px) 90vw, (max-width: 1600px) 87vw, 1440px" />
        </figure>
      )}
    </>
  );
}

export function ProjectFooter({ nextProject }: { nextProject?: ProductLink }) {
  return (
    <div className="project-detail-footer">
      <section className="project-detail-panel" aria-labelledby="project-contact-title">
        <Heading id="project-contact-title">Have a project in mind?</Heading>
        <Button variant="header-primary" href="/contact#contact-inquiry">Start a Project <ArrowIcon /></Button>
      </section>
      {nextProject && (
        <Link className="project-detail-panel project-detail-next" href={`/work/${nextProject.id}`} prefetch={false}>
          <span className="project-detail-next-icon" aria-hidden="true"><WorkProductIcon name={nextProject.icon} /></span>
          <span><span className="project-detail-label">Next project</span><strong>{nextProject.name}</strong></span>
          <ArrowIcon />
        </Link>
      )}
    </div>
  );
}
