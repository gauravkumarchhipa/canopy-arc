import Link from "next/link";
import Heading from "../../../ui/Heading";
import ArrowIcon from "../../../ui/ArrowIcon";
import type { Service } from "../../../../content/pages/services/services";
import ServiceModelPreview from "./ServiceModelPreview";
import { getProjectModel } from "./service-detail-utils";

type Props = {
  service: Service;
  iconName: string;
};

export default function ServiceFeaturedCaseStudies({ service, iconName }: Props) {
  if (!service.caseStudies.length) return null;

  return (
    <section id="case-studies" aria-labelledby="featured-studies-title">
      <div className="service-detail-section-header">
        <div>
          <Heading id="featured-studies-title">Featured case studies</Heading>
          <p className="service-detail-section-intro">See what we built and the results it delivered.</p>
        </div>
        <Link href="/work" className="service-detail-link">
          View All Projects <ArrowIcon />
        </Link>
      </div>

      <div className="service-detail-projects">
        {service.caseStudies.map((study) => {
          const [modelId, modelIcon] = getProjectModel(study, service.id, iconName);
          return (
            <article key={study.id} className="service-detail-project">
              <ServiceModelPreview modelId={modelId} label={study.title} iconName={modelIcon} />
              <div className="service-detail-project-copy">
                <p className="service-detail-eyebrow">{study.client ?? service.category}</p>
                <h3>{study.title}</h3>
                <p className="service-detail-muted">{study.description}</p>
                <ul className="service-detail-tags mt-3" aria-label="Project technologies">
                  {[...new Set(study.technologies)].map((tech) => (
                    <li className="service-detail-tag" key={tech}>{tech}</li>
                  ))}
                </ul>
                <a
                  href={`#study-${study.id}`}
                  className="service-detail-link service-detail-project-link"
                  aria-label={`View case study for ${study.title}`}
                >
                  View Case Study <ArrowIcon />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
