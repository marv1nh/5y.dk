"use client";

import { useEffect, useRef, useState } from "react";
import type { Heading } from "@/lib/markdown";

export function Toc({ headings }: { headings: Heading[] }) {
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string>();

  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = headings.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top <= 100;
      });
      setActive((atBottom ? headings : passed).at(-1)?.id);
    }

    function schedule() {
      frame ||= requestAnimationFrame(update);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [headings]);

  // A long list scrolls by itself, so keep the current section inside it.
  useEffect(() => {
    const link = nav.current?.querySelector<HTMLElement>("[aria-current]");
    if (!nav.current || !link) return;
    const box = nav.current.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.top < box.top || item.bottom > box.bottom) {
      nav.current.scrollTop += item.top - box.top - box.height / 2;
    }
  }, [active]);

  return (
    <nav className="toc" aria-label="On this page" ref={nav}>
      <p>On this page</p>
      <ul>
        {headings.map(({ id, label, level }) => (
          <li key={id} data-level={level}>
            <a href={`#${id}`} aria-current={id === active ? "location" : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
