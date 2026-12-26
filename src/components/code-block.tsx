"use client";

import { useRef, useState, type ComponentProps } from "react";

export function CodeBlock({ children, className, style: _style, ...props }: ComponentProps<"pre">) {
  const pre = useRef<HTMLPreElement>(null);
  const [label, setLabel] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(pre.current?.textContent ?? "");
      setLabel("Copied");
    } catch {
      setLabel("Copy failed");
    }
    setTimeout(() => setLabel("Copy"), 1500);
  }

  return (
    <div className="code-block">
      <button type="button" onClick={copy} aria-live="polite">
        {label}
      </button>
      <pre ref={pre} className={className} {...props}>
        {children}
      </pre>
    </div>
  );
}
