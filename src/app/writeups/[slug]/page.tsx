import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/article";
import { formatDate, getWriteups } from "@/lib/content";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getWriteups().map(({ slug }) => ({ slug }));
}

async function findWriteup({ params }: Props) {
  const { slug } = await params;
  return getWriteups().find((writeup) => writeup.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, title, description, date } = await findWriteup(props);
  return {
    title,
    description,
    alternates: { canonical: `/writeups/${slug}` },
    openGraph: { type: "article", title, description, publishedTime: date },
  };
}

export default async function WriteupPage(props: Props) {
  const writeup = await findWriteup(props);
  return (
    <Article
      title={writeup.title}
      description={writeup.description}
      body={writeup.body}
      back={{ href: "/writeups", label: "All writeups" }}
      meta={
        <>
          <time dateTime={writeup.date}>{formatDate(writeup.date)}</time>
          <span>{writeup.category}</span>
          {writeup.event && <span>{writeup.event}</span>}
          <span>{writeup.readingMinutes} min read</span>
        </>
      }
    />
  );
}
