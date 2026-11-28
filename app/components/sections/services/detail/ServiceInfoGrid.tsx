import Heading from "../../../ui/Heading";
import type { CaseStudy } from "../../../../content/pages/services/services";
import { SERVICE_PROCESS_STEPS, SERVICE_WHY_CHOOSE } from "../../../../content/pages/services/detail-shared";
import CheckIcon from "./CheckIcon";

type Props = {
  whatWeBuild: string[];
  outcomeStudy: CaseStudy | undefined;
};

export default function ServiceInfoGrid({ whatWeBuild, outcomeStudy }: Props) {
  const extraItems = whatWeBuild.length - 8;

  return (
    <section className="service-detail-info" aria-label="Service overview">
      <div>
        <Heading>What we build</Heading>
        <ul className="service-detail-checklist">
          {whatWeBuild.slice(0, 8).map((item) => (
            <li key={item}><CheckIcon /><span>{item}</span></li>
          ))}
        </ul>
        {extraItems > 0 && (
          <details className="service-detail-disclosure">
            <summary>Show {extraItems} more deliverables</summary>
            <ul className="service-detail-checklist">
              {whatWeBuild.slice(8).map((item) => (
                <li key={item}><CheckIcon /><span>{item}</span></li>
              ))}
            </ul>
          </details>
        )}
      </div>

      <div>
        <Heading>How we deliver</Heading>
        <ol className="service-detail-process">
          {SERVICE_PROCESS_STEPS.map((step) => (
            <li key={step.step}>
              <span className="service-detail-step" aria-hidden="true">{step.step}</span>
              <div>
                <h3>{step.title}</h3>
                <p className="service-detail-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <Heading>Why Canopy Arc</Heading>
        <ul className="service-detail-checklist">
          {SERVICE_WHY_CHOOSE.map((item) => (
            <li key={item}><CheckIcon /><span>{item}</span></li>
          ))}
        </ul>
        {outcomeStudy && (
          <div className="service-detail-outcome">
            <p className="service-detail-eyebrow">{outcomeStudy.client ?? "Project outcome"}</p>
            <p className="service-detail-muted mt-2">{outcomeStudy.outcome}</p>
          </div>
        )}
      </div>
    </section>
  );
}
