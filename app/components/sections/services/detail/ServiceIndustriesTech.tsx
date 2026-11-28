import Heading from "../../../ui/Heading";

type Props = {
  clients: string[];
  techGroups: { label: string; items: string[] }[];
};

export default function ServiceIndustriesTech({ clients, techGroups }: Props) {
  if (!clients.length && !techGroups.length) return null;

  return (
    <section className="service-detail-resources" aria-label="Clients and technologies">
      {clients.length > 0 && (
        <div className="service-detail-panel">
          <Heading>Featured clients</Heading>
          <ul className="service-detail-clients">
            {clients.map((client) => <li key={client}>{client}</li>)}
          </ul>
        </div>
      )}

      {techGroups.length > 0 && (
        <div className="service-detail-panel">
          <Heading>Technology we work with</Heading>
          <div className="service-detail-tech">
            {techGroups.map((group) => (
              <div key={group.label}>
                <h3 className="service-detail-eyebrow">{group.label}</h3>
                <ul className="service-detail-tags mt-2">
                  {group.items.map((tech) => (
                    <li className="service-detail-tag" key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
