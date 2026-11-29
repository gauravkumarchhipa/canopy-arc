import type { MetadataRoute } from "next";
import { blogPosts, getBlogPost } from "./content/pages/blog/posts";
import { servicesGrid } from "./content/pages/services/grid";
import { teamGrid } from "./content/pages/team/grid";
import { workGrid } from "./content/pages/work/grid";
import { absoluteUrl, IS_PREVIEW, publicPages } from "./lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (IS_PREVIEW) return [];

  const paths = [
    ...Object.keys(publicPages),
    ...servicesGrid.cards.map(({ id }) => `/services/${id}`),
    ...workGrid.projects.map(({ id }) => `/work/${id}`),
    ...teamGrid.members.map(({ id }) => `/team/${id}`),
    ...blogPosts.filter(({ slug }) => getBlogPost(slug)).map(({ slug }) => `/blog/${slug}`),
  ];

  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
