import { CareersHero, CareersSidebar } from "./CareersSections";
import CareersOpenings from "./CareersOpenings";
import type { FooterContact } from "../lib/footer/types";
import "./careers.css";

export default function CareersPageContent({ contact }: { contact: FooterContact }) {
  return (
    <div className="careers-page">
      <CareersHero />
      <CareersOpenings contact={contact} sidebar={<CareersSidebar />} />
    </div>
  );
}
