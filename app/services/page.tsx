import { ServicesHero, ServicesImpact } from "./ServicesSections";
import { publicPageMetadata } from "../lib/seo";
import { Suspense } from "react";
import ServicesGrid from "../components/sections/services/ServicesGrid";
import "./services-overview.css";

export const metadata = publicPageMetadata("/services");

export default function ServicesPage() {
  return (
    <div className="services-overview">
      <ServicesHero />
      <ServicesImpact />
      <Suspense fallback={null}>
        <ServicesGrid />
      </Suspense>
    </div>
  );
}
