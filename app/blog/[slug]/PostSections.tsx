import Link from "next/link";
import Heading from "../../components/ui/Heading";
import StudioHero from "../../components/layout/StudioHero";
import Button from "../../components/ui/Button";
import ArrowIcon from "../../components/ui/ArrowIcon";
import { formatBlogDate, type BlogPost, type BlogPostBody } from "../../content/pages/blog/posts";
import { brand } from "../../content/shared/brand";
import PostModel from "./PostModel";

export function PostHero({ post }: { post: BlogPost & BlogPostBody }) {
  return (
    <StudioHero className="post-detail-hero" aria-labelledby="post-title">
      <div className="post-detail-shell post-detail-hero-inner">
        <Link className="post-detail-link" href="/blog#blog-articles">
          <ArrowIcon direction="left" /> Back to Blog
        </Link>
        <div className="post-detail-hero-grid">
          <div>
            <p className="post-detail-category">{post.category}</p>
            <Heading level={1} id="post-title">{post.title}</Heading>
            <p className="post-detail-excerpt">{post.excerpt}</p>
            <div className="post-detail-meta">
              <Link href="/about">{brand.name}</Link>
              <span aria-hidden="true">·</span>
              <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>
            <ul className="post-detail-tags" aria-label="Article topics">
              {post.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            <Button as="a" href="#post-article" variant="header-primary" className="post-detail-read">
              Read Article <ArrowIcon direction="down" />
            </Button>
          </div>
          <PostModel key={post.slug} title={post.title} model={post.model} />
        </div>
      </div>
    </StudioHero>
  );
}

export function PostArticle({ post }: { post: BlogPostBody }) {
  return (
    <div className="post-detail-reading" id="post-article">
      <nav className="post-detail-contents" aria-labelledby="post-contents-title">
        <p id="post-contents-title">On this page</p>
        <ul>
          {post.sections.map(({ id, title }) => (
            <li key={id}><a href={`#${id}`}>{title}</a></li>
          ))}
        </ul>
      </nav>

      <div className="post-detail-copy">
        <p className="post-detail-intro">{post.intro}</p>
        {post.sections.map(({ id, title, text }) => (
          <section id={id} key={id} aria-labelledby={`${id}-title`}>
            <Heading id={`${id}-title`}>{title}</Heading>
            <p>{text}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

export function RelatedPosts({ posts }: { posts: BlogPost[] }) {
  if (!posts.length) return null;

  return (
    <section className="post-detail-related" aria-labelledby="related-posts-title">
      <header>
        <Heading id="related-posts-title">Keep reading</Heading>
        <Link className="post-detail-link" href="/blog#blog-articles">All Articles <ArrowIcon /></Link>
      </header>
      <ul>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} prefetch={false} className="post-detail-panel post-detail-related-link">
              <div className="post-detail-meta"><span>{post.category}</span><span aria-hidden="true">·</span><span>{post.readTime}</span></div>
              <strong>{post.title}</strong>
              <span className="post-detail-related-excerpt">{post.excerpt}</span>
              <ArrowIcon />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PostContact() {
  return (
    <section className="post-detail-panel post-detail-contact" aria-labelledby="post-contact-title">
      <div>
        <Heading id="post-contact-title">Ready to start your project?</Heading>
        <p>We help teams build and launch web, mobile, and AI products.</p>
      </div>
      <Button variant="header-primary" href="/contact#contact-inquiry">Contact Us <ArrowIcon /></Button>
    </section>
  );
}
