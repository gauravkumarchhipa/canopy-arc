"use client";

import Button from "../../ui/Button";
import Heading from "../../ui/Heading";
import { useState } from "react";
import type { BlogPost } from "../../../content/pages/blog/posts";
import { blogCategories } from "../../../content/pages/blog/posts";
import BlogPostCard from "./BlogPostCard";

type Props = {
  posts: BlogPost[];
};

export default function BlogPostGrid({ posts }: Props) {
  const [active, setActive] = useState(blogCategories[0]);

  const filtered = active === "All" ? posts : posts.filter((post) => post.category === active);

  return (
    <>
      <div className="blog-article-toolbar">
        <Heading id="blog-articles-title">Latest articles</Heading>
        <div className="blog-filters" role="group" aria-label="Filter articles by topic">
          {blogCategories.map((category) => (
            <Button variant="unstyled" key={category} type="button"
              aria-pressed={active === category} onClick={() => setActive(category)}>
              {category}
            </Button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">{filtered.length} {filtered.length === 1 ? "article" : "articles"}</p>

      <div className="blog-article-grid">
        {filtered.map((post) => (
          <BlogPostCard key={post.slug} post={post} />
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="blog-empty">No posts in this category yet.</p>
      ) : null}
    </>
  );
}
