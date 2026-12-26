"use client";

import { useEffect, useRef } from "react";

/** A terminal style progress line: [=======>-----------]  42% */
export function ReadingProgress() {
  const root = useRef<HTMLDivElement>(null);
  const done = useRef<HTMLSpanElement>(null);
  const rest = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;

    function draw() {
      frame = 0;
      if (!root.current || !done.current || !rest.current) return;
      const page = document.documentElement;
      const distance = page.scrollHeight - window.innerHeight;
      const progress = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;

      // The font is monospaced, so the measured "ch" tells how many characters fit.
      const probe = root.current.querySelector<HTMLElement>("[data-probe]");
      const character = (probe?.getBoundingClientRect().width ?? 0) / 10;
      if (!character) return;
      const columns = Math.max(10, Math.floor(root.current.clientWidth / character) - 7);

      const filled = Math.round(progress * columns);
      const head = filled > 0 && filled < columns ? ">" : "";
      done.current.textContent = "=".repeat(filled - head.length) + head;
      rest.current.textContent = `${"-".repeat(columns - filled)}] ${String(Math.round(progress * 100)).padStart(3)}%`;
      root.current.closest(".progress")?.toggleAttribute("data-visible", window.scrollY > 80);
    }

    function schedule() {
      frame ||= requestAnimationFrame(draw);
    }

    schedule();
    document.fonts.ready.then(schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div className="progress" aria-hidden="true">
      <div className="container">
        <div ref={root}>
          <span data-probe>==========</span>[<span ref={done} className="progress-done" />
          <span ref={rest} />
        </div>
      </div>
    </div>
  );
}
