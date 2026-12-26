"use client";

import { useState, type ReactNode } from "react";

export interface FilterItem {
  slug: string;
  category: string;
  /** Lowercase text the search box matches against. */
  text: string;
  node: ReactNode;
}

export function WriteupFilter({ items }: { items: FilterItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(items.map((item) => item.category))];
  const needle = query.trim().toLowerCase();
  const visible = items.filter(
    (item) => (category === "All" || item.category === category) && item.text.includes(needle),
  );

  return (
    <>
      <div className="filter">
        <input
          type="search"
          aria-label="Search writeups"
          placeholder="Search writeups"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div role="group" aria-label="Category">
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === category}
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <ul className="entries">
        {visible.map((item) => (
          <li key={item.slug}>{item.node}</li>
        ))}
      </ul>
      <p className="empty" role="status">
        {visible.length === 0 && "No writeups match. Try another search or category."}
      </p>
    </>
  );
}
