import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StructuredData, { breadcrumbData } from "../../components/seo/StructuredData";
import { absoluteUrl, ORGANIZATION_ID, pageMetadata, SITE_NAME } from "../../lib/seo";
import {
  getBlogPost,
  blogPosts,
} from "../../content/pages/blog/posts";
import { PostArticle, PostContact, PostHero, RelatedPosts } from "./PostSections";
import "./post-detail.css";

export async function generateStaticParams() {
  return blogPosts.filter(({ slug }) => getBlogPost(slug)).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  return pageMetadata(`/blog/${slug}`, {
    title: post.title,
    description: post.excerpt,
    publishedTime: post.date,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((candidate) => candidate.slug !== slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 2);
  const path = `/blog/${slug}`;

  return (
    <article className="post-detail" aria-labelledby="post-title">
      <StructuredData nodes={[
        breadcrumbData("Blog", "/blog", post.title, path),
        {
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          url: absoluteUrl(path),
          mainEntityOfPage: absoluteUrl(path),
          datePublished: post.date,
          articleSection: post.category,
          keywords: post.tags,
          author: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: absoluteUrl("/") },
          publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME },
        },
      ]} />
      <PostHero post={post} />
      <div className="post-detail-shell post-detail-body">
        <PostArticle post={post} />
        <RelatedPosts posts={related} />
        <PostContact />
      </div>
    </article>
  );
}
