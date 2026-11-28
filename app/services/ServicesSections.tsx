import Heading from "../components/ui/Heading";
import StudioHero from "../components/layout/StudioHero";
import Button from "../components/ui/Button";
import ArrowIcon from "../components/ui/ArrowIcon";
import ServiceJourneyVisual from "../components/sections/services/ServiceJourneyVisual";
import StudioMetrics from "../components/layout/StudioMetrics";
import { servicesHero } from "../content/pages/services/hero";
import impact from "../content/pages/home/impact.json";

const figures = [
  { ...impact.stats[2], label: "Core Services" },
  impact.featured,
  impact.stats[0],
  impact.stats[1],
];

export function ServicesHero() {
  const { eyebrow, title, titleAccent, subtitle } = servicesHero;
  return (
    <StudioHero className="services-overview-hero" aria-labelledby="services-overview-title">
      <div className="services-overview-shell services-overview-hero-inner">
        <div className="services-overview-copy">
          <p className="services-overview-label">/ {eyebrow}</p>
          <Heading level={1} id="services-overview-title">{title} <span>{titleAccent}</span></Heading>
          <p className="services-overview-summary">{subtitle}</p>
          <div className="services-overview-actions">
            <Button variant="unstyled" className="services-overview-primary" href="/services#services-grid">
              Explore All Services <span aria-hidden="true"><ArrowIcon direction="right" /></span>
            </Button>
            <a href="#service-journey">
              <span className="services-overview-play" aria-hidden="true" /> See Our Journey
            </a>
          </div>
        </div>
        <ServiceJourneyVisual />
      </div>
    </StudioHero>
  );
}

export function ServicesImpact() {
  return (
    <StudioMetrics
      headingId="services-overview-impact-title"
      title="Our expertise at a glance"
      shellClassName="services-overview-shell"
      figures={figures}
    />
  );
}
