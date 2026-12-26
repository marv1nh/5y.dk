import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/article";
import { getProjects } from "@/lib/content";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

async function findProject({ params }: Props) {
  const { slug } = await params;
  return getProjects().find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, title, description } = await findProject(props);
  return {
    title,
    description,
    alternates: { canonical: `/portfolio/${slug}` },
    openGraph: { title, description },
  };
}

export default async function ProjectPage(props: Props) {
  const project = await findProject(props);
  return (
    <Article
      title={project.title}
      description={project.description}
      body={project.body}
      back={{ href: "/portfolio", label: "Portfolio" }}
      meta={project.repo && <a href={project.repo}>Source on GitHub</a>}
    />
  );
}
