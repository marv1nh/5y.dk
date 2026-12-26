"use client";

import { useEffect } from "react";

/** The old site linked to posts as /?p=slug. Keep those links working. */
export function LegacyRedirect({ slugs }: { slugs: string[] }) {
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("p");
    if (slug && slugs.includes(slug)) window.location.replace(`/writeups/${slug}`);
  }, [slugs]);
  return null;
}
