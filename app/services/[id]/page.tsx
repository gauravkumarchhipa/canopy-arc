import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StructuredData, { breadcrumbData } from "../../components/seo/StructuredData";
import ServiceDetailView from "../../components/sections/services/detail/ServiceDetailView";
import { absoluteUrl, ORGANIZATION_ID, pageMetadata } from "../../lib/seo";
import "./service-detail.css";
import {
  getServiceById,
  servicesGrid,
} from "../../content/pages/services/grid";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return servicesGrid.cards.map((card) => ({ id: card.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const service = getServiceById(id);
  if (!service) notFound();
  return pageMetadata(`/services/${id}`, {
    title: service.name,
    description: service.description,
    image: `/services-art/${id}.webp`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { id } = await params;
  const service = getServiceById(id);
  if (!service) notFound();

  const related = servicesGrid.cards
    .filter((card) => card.tag === service.category && card.id !== service.id)
    .map(({ id, title, icon }) => ({ id, title, icon }));

  const path = `/services/${id}`;
  return (
    <>
      <StructuredData nodes={[
        breadcrumbData("Services", "/services", service.name, path),
        {
          "@type": "Service",
          name: service.name,
          url: absoluteUrl(path),
          description: service.description,
          provider: { "@id": ORGANIZATION_ID },
        },
      ]} />
      <ServiceDetailView service={service} related={related} />
    </>
  );
}
