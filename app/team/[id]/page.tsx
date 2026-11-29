import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import StructuredData, { breadcrumbData } from "../../components/seo/StructuredData";
import StudioHero from "../../components/layout/StudioHero";
import ArrowIcon from "../../components/ui/ArrowIcon";
import Button from "../../components/ui/Button";
import Heading from "../../components/ui/Heading";
import { teamGrid } from "../../content/pages/team/grid";
import { teamProfiles } from "../../content/pages/team/profiles";
import { absoluteUrl, ORGANIZATION_ID, pageMetadata } from "../../lib/seo";
import { MemberDetails, MemberTags, RelatedMembers } from "./TeamMemberSections";
import "./team-profile.css";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return teamGrid.members.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const member = teamGrid.members.find((entry) => entry.id === id);
  if (!member) notFound();

  return pageMetadata(`/team/${id}`, {
    title: `${member.name}, ${member.role}`,
    description: teamProfiles[id]?.introduction ?? `${member.name}, ${member.role} at Canopy Arc.`,
  });
}

export default async function TeamMemberPage({ params }: Props) {
  const { id } = await params;
  const member = teamGrid.members.find((entry) => entry.id === id);
  if (!member) notFound();

  const profile = teamProfiles[id];
  const colleagues = teamGrid.members.filter((entry) => entry.id !== id);
  const related = [
    ...colleagues.filter((entry) => entry.group === member.group),
    ...colleagues.filter((entry) => entry.group !== member.group),
  ].slice(0, 3);
  const path = `/team/${id}`;

  return (
    <div className="team-profile">
      <StructuredData nodes={[
        breadcrumbData("Team", "/team", member.name, path),
        {
          "@type": "ProfilePage",
          url: absoluteUrl(path),
          mainEntity: {
            "@type": "Person",
            name: member.name,
            jobTitle: member.role,
            description: profile?.introduction,
            affiliation: { "@id": ORGANIZATION_ID },
          },
        },
      ]} />
      <StudioHero className="team-profile-hero" aria-labelledby="team-profile-name">
        <div className="team-profile-shell team-profile-hero-inner">
          <Link href="/team#team-directory" className="team-profile-back">
            <ArrowIcon direction="left" /> Back to Team
          </Link>

          <div className="team-profile-hero-grid">
            <div>
              <p className="team-profile-label team-profile-discipline">{member.group}</p>
              <Heading level={1} id="team-profile-name">{member.name}</Heading>
              <p className="team-profile-role">{member.role}</p>
              {profile && <p className="team-profile-intro">{profile.introduction}</p>}
              <div className="team-profile-actions">
                <Button variant="header-primary" href="/contact#contact-inquiry">
                  Contact Canopy Arc <ArrowIcon />
                </Button>
                <a href="#member-focus" className="team-profile-text-link">
                  Explore expertise <ArrowIcon direction="down" />
                </a>
              </div>
            </div>

            <div className="team-profile-portrait" aria-hidden="true">
              <span className="team-profile-monogram">{member.avatar}</span>
            </div>
          </div>
        </div>
      </StudioHero>

      <div className="team-profile-shell team-profile-body">
        <section className="team-profile-focus" id="member-focus" aria-labelledby="member-focus-title">
          <div>
            <Heading id="member-focus-title">Areas of focus</Heading>
            {member.details?.overview && <p className="team-profile-muted team-profile-overview">{member.details.overview}</p>}
            <MemberTags items={member.tags} />
          </div>
          {profile && (
            <dl className="team-profile-focus-list">
              {profile.focus.map(({ label, description }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd className="team-profile-muted">{description}</dd>
                </div>
              ))}
            </dl>
          )}
        </section>

        {member.details && <MemberDetails details={member.details} />}
        {related.length > 0 && <RelatedMembers members={related} />}
      </div>
    </div>
  );
}
