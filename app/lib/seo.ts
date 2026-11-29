import type { Metadata } from "next";
import { brand } from "../content/shared/brand";

export const SITE_NAME = brand.name;
export const SITE_ALIASES = ["CanopyArc", "Canopy-Arc"];
export const SITE_URL = new URL(
  process.env.SITE_URL || "https://canopy-arc.vercel.app",
).origin;
export const IS_PREVIEW = process.env.VERCEL_ENV === "preview";

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;

export const ORGANIZATION_ID = absoluteUrl("/#organization");
export const WEBSITE_ID = absoluteUrl("/#website");

const DEFAULT_IMAGE = {
  url: "/story/ribbon-preview.webp",
  width: 1200,
  height: 630,
  alt: "Canopy Arc architectural ribbon",
};

export const PRIVATE_ROBOTS = { index: false, follow: false };

export const publicPages = {
  "/": {
    title: "Canopy Arc | Web, Mobile, Cloud & AI Development",
    description: "Canopy Arc designs and builds websites, mobile apps, cloud platforms, and AI tools. Explore our services, meet the team, and see the products we’ve built.",
  },
  "/about": {
    title: "About Canopy Arc",
    description: "Meet the digital product studio behind Canopy Arc. Learn how our engineers and designers plan, build, and support software.",
  },
  "/services": {
    title: "Software Development & Digital Product Services",
    description: "Explore Canopy Arc’s services for web and mobile development, AI, cloud and DevOps, UX design, cybersecurity, and software testing.",
    image: "/services-art/journey.webp",
  },
  "/work": {
    title: "Software Projects & Case Studies",
    description: "See the software Canopy Arc has built, including a voice-first health companion, a wholesale marketplace, and business advisory websites.",
    image: "/work-art/hero.webp",
  },
  "/team": {
    title: "Our Team",
    description: "Meet the people behind Canopy Arc’s engineering, design, and product delivery. Explore team profiles and areas of expertise.",
  },
  "/blog": {
    title: "Software Engineering & Product Design Blog",
    description: "Read practical articles from Canopy Arc on software engineering, AI, product design, cloud infrastructure, and building digital products.",
  },
  "/careers": {
    title: "Careers & Open Roles",
    description: "Explore careers at Canopy Arc, check current openings, and learn how our engineering and design teams work.",
  },
  "/contact": {
    title: "Contact Canopy Arc About Your Project",
    description: "Contact the Canopy Arc team to discuss your project, ask about software development services, or get help with an inquiry.",
  },
  "/faq": {
    title: "Client FAQs on Software Projects",
    description: "Find answers about Canopy Arc’s services, project timelines, pricing, security, collaboration, and support.",
  },
  "/privacy": {
    title: "Canopy Arc Website Privacy Policy",
    description: "Learn how Canopy Arc handles website inquiries, account information, cookies, and privacy requests.",
  },
  "/terms": {
    title: "Website Terms of Service",
    description: "Read the terms for browsing and using the Canopy Arc website, contacting the team, or using a website account.",
  },
  "/cookies": {
    title: "Website Cookie Policy",
    description: "See what the Canopy Arc website stores in your browser and how to manage cookies and site storage.",
  },
  "/features": {
    title: "Sahai AI Features",
    description: "Explore Sahai AI’s voice conversations, medication reminders, family alerts, symptom logging, and doctor connections.",
    image: "/story/sahai-site.webp",
  },
  "/how-it-works": {
    title: "How Sahai AI Works",
    description: "See how Sahai AI turns voice check-ins into logged updates, reminders, and alerts for families.",
    image: "/story/sahai-site.webp",
  },
  "/pricing": {
    title: "Sahai AI Plans & Pricing",
    description: "Compare Sahai AI’s free and paid plans, including Family Care, Premium Care, and NRI Care.",
    image: "/story/sahai-site.webp",
  },
  "/for-doctors": {
    title: "Sahai AI for Doctors",
    description: "Learn how doctors can join the Sahai AI network and use voice or video consultations, patient context, and digital prescriptions.",
    image: "/story/sahai-site.webp",
  },
  "/privacy-policy": {
    title: "Sahai AI Privacy Policy",
    description: "Read Sahai AI’s privacy policy to learn how the app handles health information and personal data.",
  },
  "/delete-account": {
    title: "Delete Your Sahai AI Account",
    description: "Find out how to request deletion of your Sahai AI account and associated personal data.",
  },
} satisfies Record<string, { title: string; description: string; image?: string }>;

type PageSeo = {
  title: string;
  description: string;
  image?: string;
  publishedTime?: string;
};

export function pageMetadata(path: string, page: PageSeo): Metadata {
  const title = path === "/" || page.title.includes(SITE_NAME)
    ? page.title
    : `${page.title} | ${SITE_NAME}`;
  const { description, publishedTime } = page;
  const url = absoluteUrl(path);
  const image = page.image
    ? { url: absoluteUrl(page.image), alt: page.title }
    : { ...DEFAULT_IMAGE, url: absoluteUrl(DEFAULT_IMAGE.url) };
  const openGraph = { title, description, url, siteName: SITE_NAME, images: [image] };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: publishedTime
      ? { ...openGraph, type: "article", publishedTime }
      : { ...openGraph, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function publicPageMetadata(path: keyof typeof publicPages): Metadata {
  return pageMetadata(path, publicPages[path]);
}
