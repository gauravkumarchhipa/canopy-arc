import StudioHero from "../components/layout/StudioHero";
import SculptureVisual from "../components/three/SculptureVisual";
import ArrowIcon from "../components/ui/ArrowIcon";
import Button from "../components/ui/Button";
import Heading from "../components/ui/Heading";

const benefits = [
  "Build web, mobile, and AI products used by real people.",
  "Work flexible hours with a distributed, async-friendly team.",
  "Use Next.js, React Native, cloud platforms, and AI tooling.",
  "Grow your craft alongside engineers, designers, and project leads.",
];

const hiringSteps = [
  { title: "Send your application", detail: "Share your experience, portfolio, and a short cover note." },
  { title: "Meet the team", detail: "Talk through the role, your interests, and how we work." },
  { title: "Show us your work", detail: "Walk us through a portfolio or a technical exercise, depending on the role." },
  { title: "Have a final conversation", detail: "Discuss next steps and the offer within two weeks." },
];

export function CareersHero() {
  return (
    <StudioHero className="careers-hero" aria-labelledby="careers-title">
      <div className="careers-shell careers-hero-inner">
        <div className="careers-hero-copy">
          <p className="careers-label">Careers</p>
          <Heading level={1} id="careers-title">
            Build what&apos;s <span>next with us.</span>
          </Heading>
          <p className="careers-hero-summary">
            Join a global team designing and shipping web, mobile, and AI products for startups and enterprises.
          </p>
          <div className="careers-hero-actions">
            <Button as="a" href="#open-roles" variant="header-primary">
              Explore open roles <ArrowIcon direction="down" />
            </Button>
            <Button href="/team" variant="unstyled" className="careers-text-link">
              Meet the team <ArrowIcon />
            </Button>
          </div>
        </div>
        <SculptureVisual variant="careers" compact />
      </div>
    </StudioHero>
  );
}

export function CareersSidebar() {
  return (
    <aside className="careers-sidebar" aria-label="Working at Canopy Arc">
      <section className="careers-side-panel" aria-labelledby="careers-benefits-title">
        <Heading id="careers-benefits-title" level={3}>Why join Canopy Arc?</Heading>
        <ul className="careers-benefits">
          {benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
        </ul>
      </section>

      <section className="careers-side-panel" aria-labelledby="careers-hiring-title">
        <Heading id="careers-hiring-title" level={3}>How hiring works</Heading>
        <ol className="careers-hiring-steps">
          {hiringSteps.map(({ title, detail }, index) => (
            <li key={title}>
              <span className="careers-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div><strong>{title}</strong><p>{detail}</p></div>
            </li>
          ))}
        </ol>
      </section>
    </aside>
  );
}
