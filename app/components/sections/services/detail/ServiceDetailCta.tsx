import Heading from "../../../ui/Heading";
import Button from "../../../ui/Button";
import ArrowIcon from "../../../ui/ArrowIcon";

export default function ServiceDetailCta({ serviceName }: { serviceName: string }) {
  return (
    <section className="service-detail-panel service-detail-cta" aria-labelledby="service-detail-cta-title">
      <div>
        <Heading id="service-detail-cta-title">Let’s talk about your project</Heading>
        <p className="service-detail-section-intro">Tell us what you’re looking for and where {serviceName} could help.</p>
      </div>
      <div className="service-detail-actions">
        <Button variant="header-primary" href="/contact#book">
          Schedule a Call <ArrowIcon direction="right" />
        </Button>
        <Button variant="header-ghost" href="/contact#contact-inquiry">
          Get a Proposal <ArrowIcon />
        </Button>
      </div>
    </section>
  );
}
