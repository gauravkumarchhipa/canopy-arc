import Link from "next/link";
import Heading from "../../../ui/Heading";
import ArrowIcon from "../../../ui/ArrowIcon";
import ServiceIcon from "../ServiceIcon";

type RelatedService = {
  id: string;
  title: string;
  icon: string;
};

export default function ServiceRelatedServices({ related }: { related: RelatedService[] }) {
  if (!related.length) return null;

  return (
    <section aria-labelledby="related-services-title">
      <Heading id="related-services-title">Related services</Heading>
      <ul className="service-detail-related">
        {related.slice(0, 3).map((item) => (
          <li key={item.id}>
            <Link href={`/services/${item.id}`}>
              <ServiceIcon name={item.icon} />
              <span>{item.title}</span>
              <ArrowIcon />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
