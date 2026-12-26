import type { Metadata } from "next";
import { ProjectEntry } from "@/components/project-entry";
import { getProjects } from "@/lib/content";
import { education, experience, focusAreas, site, type Role } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description: `Experience, education and projects of ${site.author}.`,
  alternates: { canonical: "/portfolio" },
};

function Roles({ roles }: { roles: Role[] }) {
  return (
    <ul className="roles">
      {roles.map((role) => (
        <li key={role.title} data-current={role.current || undefined}>
          <span className="period">{role.period}</span>
          <div>
            <h3>{role.title}</h3>
            <p>{role.organization}</p>
            {role.detail && <p>{role.detail}</p>}
            {role.description && <p className="role-description">{role.description}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function PortfolioPage() {
  return (
    <>
      <header className="page-header">
        <h1>Portfolio</h1>
        <p>My focus areas are {new Intl.ListFormat("en-GB").format(focusAreas)}.</p>
      </header>
      <section className="block">
        <h2>Experience</h2>
        <Roles roles={experience} />
      </section>
      <section className="block">
        <h2>Education</h2>
        <Roles roles={education} />
      </section>
      <section className="block">
        <h2>Projects</h2>
        <ul className="entries">
          {getProjects().map((project) => (
            <li key={project.slug}>
              <ProjectEntry project={project} />
            </li>
          ))}
        </ul>
      </section>
      <section className="block">
        <h2>Contact</h2>
        <p>
          Email me at <a href={`mailto:${site.email}`}>{site.email}</a>, or find me on{" "}
          <a href={site.linkedin}>LinkedIn</a>, <a href={site.github}>GitHub</a> or Discord as{" "}
          {site.discord}.
        </p>
      </section>
    </>
  );
}
