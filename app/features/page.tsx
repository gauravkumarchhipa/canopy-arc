import { publicPageMetadata } from "../lib/seo";
import PageHero from "../components/PageHero";
import FeatureGridSection from "./sections/FeatureGridSection";
import DeliberateNoSection from "./sections/DeliberateNoSection";
import CtaSection from "./sections/CtaSection";
import { tw } from "../lib/tw";

export const metadata = publicPageMetadata("/features");

export default function FeaturesPage() {
  return (
    <div className={tw.pageShellBottom}>
      <PageHero
        eyebrow="Features"
        title={
          <>
            Everything inside,
            <br />
            <span className="text-muted">designed to disappear</span>
            <br />
            into care.
          </>
        }
        blurb="Eight focused capabilities — voice, reminders, escalation, SOS, memory, records, doctors, family. Health, medicines, symptoms, family safety. Nothing else."
      />
      <FeatureGridSection />
      <DeliberateNoSection />
      <CtaSection />
    </div>
  );
}
