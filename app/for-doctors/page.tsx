import { publicPageMetadata } from "../lib/seo";
import PageHero from "../components/PageHero";
import BenefitsSection from "./sections/BenefitsSection";
import HowItWorksSection from "./sections/HowItWorksSection";
import SpecialtiesSection from "./sections/SpecialtiesSection";
import SocialProofSection from "./sections/SocialProofSection";
import CtaSection from "./sections/CtaSection";
import { tw } from "../lib/tw";

export const metadata = publicPageMetadata("/for-doctors");

export default function ForDoctorsPage() {
  return (
    <div className={tw.pageShellBottom}>
      <PageHero
        eyebrow="For doctors"
        title={
          <>
            Care, with
            <br />
            <span className="text-muted">continuity</span>
            <br />
            built in.
          </>
        }
        blurb="Join the SAHAI verified doctor network. Voice and video consultations from your phone, full patient context before every call, and digital prescriptions that actually get followed."
      />
      <BenefitsSection />
      <HowItWorksSection />
      <SpecialtiesSection />
      <SocialProofSection />
      <CtaSection />
    </div>
  );
}
