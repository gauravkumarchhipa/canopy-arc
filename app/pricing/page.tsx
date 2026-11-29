import { publicPageMetadata } from "../lib/seo";
import PageHero from "../components/PageHero";
import PlanGridSection from "./sections/PlanGridSection";
import ComparisonStripSection from "./sections/ComparisonStripSection";
import MiniFaqSection from "./sections/MiniFaqSection";
import CtaSection from "./sections/CtaSection";
import { tw } from "../lib/tw";

export const metadata = publicPageMetadata("/pricing");

export default function PricingPage() {
  return (
    <div className={tw.pageShellBottom}>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Free for the basics.
            <br />
            <span className="text-muted">Paid for everything</span>
            <br />
            else.
          </>
        }
        blurb="No surprise charges. No hidden tiers. The free plan stays free forever — the paid plans add unlimited reminders, doctor access, and family-wide tools."
      />
      <PlanGridSection />
      <ComparisonStripSection />
      <MiniFaqSection />
      <CtaSection />
    </div>
  );
}
