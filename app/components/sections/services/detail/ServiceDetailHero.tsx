import type { ReactNode } from "react";
import Heading from "../../../ui/Heading";
import StudioHero from "../../../layout/StudioHero";
import Button from "../../../ui/Button";
import ArrowIcon from "../../../ui/ArrowIcon";
import type { Service } from "../../../../content/pages/services/services";
import ServiceModelPreview from "./ServiceModelPreview";

type Props = {
  service: Service;
  iconName: string;
  children: ReactNode;
};

export default function ServiceDetailHero({ service, iconName, children }: Props) {
  return (
    <StudioHero className="service-detail-hero" aria-labelledby="service-detail-title">
      <div className="service-detail-shell service-detail-hero-inner">
        {children}
        <div className="service-detail-hero-grid">
          <div className="service-detail-copy">
            <p className="service-detail-eyebrow">{service.category}</p>
            <Heading id="service-detail-title" level={1}>{service.name}</Heading>
            <p className="service-detail-intro">{service.description}</p>
            <ul className="service-detail-tags mt-5" aria-label="Service capabilities">
              {service.subDomains.map((tag) => (
                <li key={tag} className="service-detail-tag">{tag}</li>
              ))}
            </ul>
            <div className="service-detail-actions">
              <Button variant="header-primary" as="a" href="#case-studies">
                View Case Studies <ArrowIcon direction="down" />
              </Button>
              <Button variant="header-ghost" href="/contact#book">
                Book Consultation <ArrowIcon />
              </Button>
            </div>
          </div>
          <ServiceModelPreview modelId={service.id} label={service.name} iconName={iconName} />
        </div>
      </div>
    </StudioHero>
  );
}
