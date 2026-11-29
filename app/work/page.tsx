import { WorkHero, WorkImpact, WorkContact } from "./WorkSections";
import { publicPageMetadata } from "../lib/seo";
import WorkGrid from "../components/sections/work/WorkGrid";
import "./work-overview.css";

export const metadata = publicPageMetadata("/work");

export default function WorkPage() {
  return (
    <div className="work-overview">
      <WorkHero />

      <WorkImpact />

      <WorkGrid />

      <WorkContact />
    </div>
  );
}
