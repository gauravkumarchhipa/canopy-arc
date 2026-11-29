import { publicPageMetadata } from "../lib/seo";
import PageHero from "../components/PageHero";
import SummarySection from "./sections/SummarySection";
import SectionsSection from "./sections/SectionsSection";
import MetaSection from "./sections/MetaSection";
import ClosingSection from "./sections/ClosingSection";
import { tw } from "../lib/tw";

export const metadata = publicPageMetadata("/privacy-policy");

export default function PrivacyPage() {
  return (
    <div className={tw.pageShellBottom}>
      <PageHero
        eyebrow="Privacy policy"
        title={
          <>
            Privacy here is
            <br />
            <span className="text-muted">absolute,</span>
            <br />
            not a setting.
          </>
        }
        blurb="A short, plainly-written summary of what we collect, how we use it, and what we will never do — followed by the longer policy."
      />

      <SummarySection />

      {/* SECTIONS */}
      <SectionsSection />

      {/* META */}
      <MetaSection />

      <ClosingSection />
    </div>
  );
}
