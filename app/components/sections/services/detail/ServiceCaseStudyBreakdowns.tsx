import Heading from "../../../ui/Heading";
import type { Service } from "../../../../content/pages/services/services";
import CheckIcon from "./CheckIcon";

export default function ServiceCaseStudyBreakdowns({ service }: { service: Service }) {
  if (!service.caseStudies.length) return null;

  return (
    <section aria-labelledby="project-breakdowns-title">
      <Heading id="project-breakdowns-title">Detailed project breakdowns</Heading>
      <p className="service-detail-section-intro">The challenge, solution, outcome, and deliverables for each project.</p>

      <div className="service-detail-studies">
        {service.caseStudies.map((study) => (
          <article key={study.id} id={`study-${study.id}`} className="service-detail-panel service-detail-study">
            <header>
              <div className="service-detail-study-meta">
                {study.client && <p className="service-detail-eyebrow">{study.client}</p>}
                <p className="service-detail-muted">{[study.year, study.duration].filter(Boolean).join(" · ")}</p>
              </div>
              <h3>{study.title}</h3>
              <p className="service-detail-muted mt-2">{study.description}</p>
            </header>
            <dl className="service-detail-study-details">
              {([["Challenge", study.challenge], ["Solution", study.solution], ["Outcome", study.outcome]] as const)
                .map(([label, content]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd className="service-detail-muted">{content}</dd>
                  </div>
                ))}
            </dl>
            {study.technologies.length > 0 && (
              <ul className="service-detail-tags" aria-label="Project technologies">
                {[...new Set(study.technologies)].map((tech) => (
                  <li className="service-detail-tag" key={tech}>{tech}</li>
                ))}
              </ul>
            )}
            {study.deliverables.length > 0 && (
              <div className="service-detail-deliverables">
                <h4>Deliverables</h4>
                <ul className="service-detail-checklist">
                  {[...new Set(study.deliverables)].map((item) => (
                    <li key={item}><CheckIcon /><span>{item}</span></li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
