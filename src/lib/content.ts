import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const contentRoot = path.join(process.cwd(), "content");

export interface Writeup {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  category: string;
  event?: string;
  description: string;
  readingMinutes: number;
  body: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  repo?: string;
  /** Path under public/, shown at 16:9 on the portfolio page */
  image?: string;
  imageAlt?: string;
  body: string;
}

function readFolder(folder: string) {
  const directory = path.join(contentRoot, folder);
  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(directory, file), "utf8"));

      // Fail the build on a typo in the front matter instead of publishing it.
      const required = (key: string): string => {
        const value: unknown = data[key];
        if (typeof value !== "string" || !value.trim()) {
          throw new Error(`content/${folder}/${file}: "${key}" must be a quoted, non-empty string`);
        }
        return value;
      };
      const optional = (key: string) => (data[key] === undefined ? undefined : required(key));

      return { slug: file.replace(/\.md$/, ""), body: content, required, optional };
    });
}

export function getWriteups(): Writeup[] {
  return readFolder("writeups")
    .map(({ slug, body, required, optional }) => {
      const date = required("date");
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        throw new Error(`content/writeups/${slug}.md: "date" must be YYYY-MM-DD`);
      }
      return {
        slug,
        title: required("title"),
        date,
        category: required("category"),
        event: optional("event"),
        description: required("description"),
        readingMinutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
        body,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export function getProjects(): Project[] {
  return readFolder("projects").map(({ slug, body, required, optional }) => ({
    slug,
    title: required("title"),
    description: required("description"),
    repo: optional("repo"),
    image: optional("image"),
    imageAlt: optional("imageAlt"),
    body,
  }));
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
