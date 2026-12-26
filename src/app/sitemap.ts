import type { MetadataRoute } from "next";
import { getProjects, getWriteups } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    { url: `${site.url}/writeups` },
    { url: `${site.url}/portfolio` },
    ...getWriteups().map(({ slug, date }) => ({
      url: `${site.url}/writeups/${slug}`,
      lastModified: date,
    })),
    ...getProjects().map(({ slug }) => ({ url: `${site.url}/portfolio/${slug}` })),
  ];
}
