import type { Root } from "hast";
import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import { toString } from "hast-util-to-string";
import type { ComponentProps, ReactElement } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import rehypeShiki from "@shikijs/rehype";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit } from "unist-util-visit";
import { CodeBlock } from "@/components/code-block";

export interface Heading {
  id: string;
  label: string;
  level: 2 | 3;
}

// Raw HTML in the markdown is dropped by remark-rehype, so exploit snippets
// pasted outside a code block can never end up live on the page.
const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeSlug)
  .use(rehypeShiki, {
    theme: "github-light-high-contrast",
    langs: ["bash", "c", "html", "http", "javascript", "json", "python", "sql"],
    defaultLanguage: "text",
    fallbackLanguage: "text",
    addLanguageClass: true,
  });

function Anchor({ href = "", children, ...props }: ComponentProps<"a">) {
  const external = /^https?:\/\//.test(href);
  return (
    <a href={href} {...props} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {children}
    </a>
  );
}

function Table(props: ComponentProps<"table">) {
  return (
    <div className="table-wrap" tabIndex={0}>
      <table {...props} />
    </div>
  );
}

export async function renderMarkdown(
  markdown: string,
): Promise<{ content: ReactElement; headings: Heading[] }> {
  const tree = (await processor.run(processor.parse(markdown))) as Root;

  const headings: Heading[] = [];
  visit(tree, "element", (node) => {
    if ((node.tagName === "h2" || node.tagName === "h3") && node.properties.id) {
      headings.push({
        id: String(node.properties.id),
        label: toString(node),
        level: node.tagName === "h2" ? 2 : 3,
      });
    }
  });

  const content = toJsxRuntime(tree, {
    Fragment,
    jsx,
    jsxs,
    components: { a: Anchor, pre: CodeBlock, table: Table },
  });

  return { content, headings };
}
