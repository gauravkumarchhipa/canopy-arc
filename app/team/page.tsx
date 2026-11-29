import { publicPageMetadata } from "../lib/seo";
import TeamGrid from "../components/sections/team/TeamGrid";
import TeamHero from "../components/sections/team/TeamHero";
import "./team-overview.css";

export const metadata = publicPageMetadata("/team");

export default function TeamPage() {
  return (
    <div className="team-page">
      <TeamHero />
      <TeamGrid />
    </div>
  );
}
