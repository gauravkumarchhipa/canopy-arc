import StructuredData from "./components/seo/StructuredData";
import { HomeChapters, HomeEpilogue } from "./components/sections/home/StoryContent";
import StoryExperience from "./components/sections/home/StoryExperience";
import { absoluteUrl, ORGANIZATION_ID, publicPageMetadata, publicPages, SITE_ALIASES, SITE_NAME, WEBSITE_ID } from "./lib/seo";
import "./home-story.css";

export const metadata = publicPageMetadata("/");

export default function Home() {
  return (
    <div className="story-home">
      <StructuredData nodes={[
        {
          "@type": "Organization",
          "@id": ORGANIZATION_ID,
          name: SITE_NAME,
          alternateName: SITE_ALIASES,
          url: absoluteUrl("/"),
          logo: absoluteUrl("/icon-512.png"),
          description: publicPages["/"].description,
        },
        {
          "@type": "WebSite",
          "@id": WEBSITE_ID,
          name: SITE_NAME,
          alternateName: SITE_ALIASES,
          url: absoluteUrl("/"),
          publisher: { "@id": ORGANIZATION_ID },
          inLanguage: "en",
        },
      ]} />
      <StoryExperience>
        <HomeChapters />
      </StoryExperience>
      <HomeEpilogue />
    </div>
  );
}
