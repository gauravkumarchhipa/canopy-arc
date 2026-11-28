import StudioHero from "../components/layout/StudioHero";
import SculptureVisual from "../components/three/SculptureVisual";
import Button from "../components/ui/Button";
import ArrowIcon from "../components/ui/ArrowIcon";
import Heading from "../components/ui/Heading";
import BlogPostGrid from "../components/sections/blog/BlogPostGrid";
import { blogPosts } from "../content/pages/blog/posts";

export function BlogHero() {
  return (
    <StudioHero className="blog-hero" aria-labelledby="blog-title">
      <div className="blog-shell blog-hero-inner">
        <div className="blog-hero-copy">
          <p className="blog-label">Blog</p>
          <Heading level={1} id="blog-title">Updates, guides, and <span>practical insights.</span></Heading>
          <p className="blog-hero-summary">Insights from our team on engineering, UX, cloud, AI, and the craft of shipping software that lasts.</p>
          <Button as="a" variant="unstyled" href="#blog-articles" className="blog-button">
            Browse articles <ArrowIcon direction="down" />
          </Button>
        </div>
        <SculptureVisual variant="blog" compact />
      </div>
    </StudioHero>
  );
}

export function BlogArticles() {
  return (
    <section className="blog-shell blog-articles" id="blog-articles" aria-labelledby="blog-articles-title">
      <BlogPostGrid posts={blogPosts} />
    </section>
  );
}

export function BlogContact() {
  return (
    <section className="blog-shell blog-contact" aria-labelledby="blog-contact-title">
      <div>
        <Heading id="blog-contact-title">Want to build with us?</Heading>
        <p>Tell us about your product and we&apos;ll share how we can help you ship.</p>
      </div>
      <Button variant="unstyled" href="/contact" className="blog-button">
        Get in Touch <ArrowIcon direction="right" />
      </Button>
    </section>
  );
}
