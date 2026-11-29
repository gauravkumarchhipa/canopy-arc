import { absoluteUrl } from "../../lib/seo";

type Schema = Record<string, unknown>;

export default function StructuredData({ nodes }: { nodes: Schema[] }) {
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": nodes,
  }).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function breadcrumbData(section: string, sectionPath: string, name: string, path: string): Schema {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: "Home", path: "/" },
      { name: section, path: sectionPath },
      { name, path },
    ].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
