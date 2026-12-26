import Link from "next/link";
import type { ReactNode } from "react";
import { ReadingProgress } from "@/components/reading-progress";
import { Toc } from "@/components/toc";
import { renderMarkdown } from "@/lib/markdown";

interface ArticleProps {
  title: string;
  description: string;
  body: string;
  back: { href: string; label: string };
  meta?: ReactNode;
}

export async function Article({ title, description, body, back, meta }: ArticleProps) {
  const { content, headings } = await renderMarkdown(body);
  return (
    <article>
      <ReadingProgress />
      <header className="article-header">
        <Link href={back.href}>← {back.label}</Link>
        <h1>{title}</h1>
        <p>{description}</p>
        {meta && <div className="meta">{meta}</div>}
      </header>
      <div className="article-layout">
        <div className="prose">{content}</div>
        {headings.length > 1 && <Toc headings={headings} />}
      </div>
    </article>
  );
}
