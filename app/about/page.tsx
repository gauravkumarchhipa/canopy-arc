import { AboutHero } from "./AboutHero";
import { publicPageMetadata } from "../lib/seo";
import StudioMetrics from "../components/layout/StudioMetrics";
import { aboutHero } from "../content/pages/about/hero";
import AboutPillarsSection from "./sections/AboutPillarsSection";
import CapabilitiesSection from "./sections/CapabilitiesSection";
import CtaSection from "./sections/CtaSection";
import PeoplePreviewSection from "./sections/PeoplePreviewSection";
import PrincipleQuoteSection from "./sections/PrincipleQuoteSection";
import TimelineSection from "./sections/TimelineSection";
import ValuesSection from "./sections/ValuesSection";
import WhySection from "./sections/WhySection";
import "./about-overview.css";

export const metadata = publicPageMetadata("/about");

export default function AboutPage() {
  return (
    <div className="about-page">
      <AboutHero />
      <StudioMetrics
        headingId="about-stats-title"
        title="Canopy Arc in numbers"
        shellClassName="about-shell"
        figures={aboutHero.stats}
      />

      <AboutPillarsSection />
      <WhySection />
      <ValuesSection />
      <CapabilitiesSection />
      <TimelineSection />
      <PrincipleQuoteSection />
      <PeoplePreviewSection />
      <CtaSection />
    </div>
  );
}
