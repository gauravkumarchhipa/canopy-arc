import Link from "next/link";
import ArrowIcon from "../../components/ui/ArrowIcon";
import Heading from "../../components/ui/Heading";
import type { TeamMember } from "../../content/pages/team/grid";

export function MemberTags({ items }: { items: string[] }) {
  return (
    <ul className="team-profile-tags">
      {[...new Set(items)].map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export function MemberDetails({ details }: { details: NonNullable<TeamMember["details"]> }) {
  return (
    <>
      <section aria-labelledby="member-highlights-title" className="team-profile-panel">
        <Heading id="member-highlights-title">Career highlights</Heading>
        <dl className="team-profile-stats">
          {details.stats.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <ul className="team-profile-highlights">
          {details.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
      </section>

      <div className="team-profile-experience">
        <section aria-labelledby="member-experience-title">
          <Heading id="member-experience-title">Experience</Heading>
          <ol className="team-profile-timeline">
            {details.timeline.map(({ from, to, title, company, description }) => (
              <li key={`${from}-${company}-${title}`}>
                <p className="team-profile-label">{from} – {to}</p>
                <h3>{title}</h3>
                <p>{company}</p>
                <p className="team-profile-muted">{description}</p>
              </li>
            ))}
          </ol>
        </section>
        <div className="team-profile-panel team-profile-skills">
          <Heading>Skills and tools</Heading>
          <MemberTags items={details.skills} />
          <dl className="team-profile-facts">
            {details.quickInfo.map(({ label, value }) => (
              <div key={label}>
                <dt className="team-profile-muted">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section aria-labelledby="member-projects-title">
        <div className="team-profile-section-header">
          <Heading id="member-projects-title">Selected projects</Heading>
          <Link href="/work" className="team-profile-text-link">View All Work <ArrowIcon /></Link>
        </div>
        <div className="team-profile-cards">
          {details.featuredProjects.map(({ href, title, subtitle, stack }) => (
            <article key={href} className="team-profile-panel team-profile-project">
              <h3><Link href={href}>{title} <ArrowIcon /></Link></h3>
              <p className="team-profile-muted">{subtitle}</p>
              <MemberTags items={stack} />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export function RelatedMembers({ members }: { members: TeamMember[] }) {
  return (
    <section aria-labelledby="member-related-title" className="team-profile-related">
      <div className="team-profile-section-header">
        <Heading id="member-related-title">Meet more of the team</Heading>
        <Link href="/team#team-directory" className="team-profile-text-link">
          View Team Directory <ArrowIcon />
        </Link>
      </div>
      <ul className="team-profile-cards">
        {members.map(({ id, avatar, name, role }) => (
          <li key={id}>
            <Link href={`/team/${id}`} className="team-profile-colleague">
              <span className="team-profile-colleague-monogram" aria-hidden="true">{avatar}</span>
              <span>
                <strong>{name}</strong>
                <span className="team-profile-muted">{role}</span>
              </span>
              <ArrowIcon />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
