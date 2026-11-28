import type { Service } from "../../../../content/pages/services/services";
import ServiceBreadcrumb from "./ServiceBreadcrumb";
import ServiceCaseStudyBreakdowns from "./ServiceCaseStudyBreakdowns";
import ServiceDetailCta from "./ServiceDetailCta";
import ServiceDetailHero from "./ServiceDetailHero";
import ServiceDetailModels from "./ServiceDetailModels";
import ServiceFeaturedCaseStudies from "./ServiceFeaturedCaseStudies";
import ServiceIndustriesTech from "./ServiceIndustriesTech";
import ServiceInfoGrid from "./ServiceInfoGrid";
import ServiceRelatedServices from "./ServiceRelatedServices";
import ServiceStatsBar from "./ServiceStatsBar";
import { buildPageData } from "./service-detail-utils";

type Props = {
  service: Service;
  related: { id: string; title: string; icon: string }[];
};

export default function ServiceDetailView({ service, related }: Props) {
  const { card, whatWeBuild, clients, techGroups, outcomeStudy } = buildPageData(service);
  const iconName = card?.icon ?? "code";

  return (
    <ServiceDetailModels key={service.id}>
      <ServiceDetailHero service={service} iconName={iconName}>
        <ServiceBreadcrumb serviceName={service.name} />
      </ServiceDetailHero>
      <div className="service-detail-shell service-detail-body">
        <ServiceStatsBar />
        <ServiceInfoGrid
          whatWeBuild={whatWeBuild}
          outcomeStudy={outcomeStudy}
        />
        <ServiceFeaturedCaseStudies service={service} iconName={iconName} />
        <ServiceIndustriesTech clients={clients} techGroups={techGroups} />
        <ServiceCaseStudyBreakdowns service={service} />
        <ServiceDetailCta serviceName={service.name} />
        <ServiceRelatedServices related={related} />
      </div>
    </ServiceDetailModels>
  );
}
