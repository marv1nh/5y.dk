import Link from "next/link";
import type { Project } from "@/lib/content";

export function ProjectEntry({ project }: { project: Project }) {
  return (
    <Link href={`/portfolio/${project.slug}`} className="entry entry-project">
      <div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </Link>
  );
}
