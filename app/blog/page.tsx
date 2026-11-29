import { BlogHero, BlogArticles, BlogContact } from "./BlogSections";
import { publicPageMetadata } from "../lib/seo";
import "./blog-overview.css";

export const metadata = publicPageMetadata("/blog");

export default function BlogPage() {
  return (
    <div className="blog-overview">
      <BlogHero />

      <BlogArticles />

      <BlogContact />
    </div>
  );
}
