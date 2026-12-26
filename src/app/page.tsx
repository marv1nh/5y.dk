import Link from "next/link";
import { AsciiTexture } from "@/components/ascii-texture";
import { LegacyRedirect } from "@/components/legacy-redirect";
import { ProjectEntry } from "@/components/project-entry";
import { WriteupEntry } from "@/components/writeup-entry";
import { getProjects, getWriteups } from "@/lib/content";
import { site } from "@/lib/site";

export default function HomePage() {
  const writeups = getWriteups();
  return (
    <>
      <LegacyRedirect slugs={writeups.map(({ slug }) => slug)} />
      <AsciiTexture />
      <section className="intro">
        <h1>{site.author}</h1>
        <p>
          I am a Danish CTF player, cyber security enthusiast and challenge developer. This site
          contains my CTF writeups and technical projects.
        </p>
      </section>

      <section className="block">
        <div className="block-heading">
          <h2>Latest writeups</h2>
          <Link href="/writeups">All writeups</Link>
        </div>
        <ul className="entries">
          {writeups.slice(0, 4).map((writeup) => (
            <li key={writeup.slug}>
              <WriteupEntry writeup={writeup} />
            </li>
          ))}
        </ul>
      </section>

      <section className="block">
        <div className="block-heading">
          <h2>Projects</h2>
          <Link href="/portfolio">Portfolio</Link>
        </div>
        <ul className="entries">
          {getProjects().map((project) => (
            <li key={project.slug}>
              <ProjectEntry project={project} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
