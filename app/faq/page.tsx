import { publicPageMetadata } from "../lib/seo";
import PageHero from "../components/PageHero";
import FaqList from "../components/FaqList";
import { SECTIONS } from "./sections/faq-data";
import StillCuriousSection from "./sections/StillCuriousSection";
import { tw } from "../lib/tw";

export const metadata = publicPageMetadata("/faq");

export default function FaqPage() {
  return (
    <div className={tw.pageShellBottom}>
      <PageHero
        warmGlow={false}
        eyebrow="FAQ"
        title={
          <>
            Plain answers.
            <br />
            <span className="text-muted">Anything we missed —</span>
            <br />
            ask us.
          </>
        }
        blurb="Six topics, real questions clients ask before and during a build. If yours isn't here, write to us — we read every message and reply within two business days."
      />

      <FaqList sections={SECTIONS} />

      <StillCuriousSection />
    </div>
  );
}
