"use client";

import { useEffect, useRef } from "react";

const RAMP = " .:-=+*";
const CELL_WIDTH = 12;
const CELL_HEIGHT = 18;
const FRAME_MS = 90;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Slowly drifting ASCII characters in the empty margins beside the page content.
 * It measures the content column, so characters are never drawn behind text.
 */
export function AsciiTexture() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    const main = document.getElementById("main");
    if (!canvas || !context || !main) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cells: { x: number; y: number; strength: number }[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let onScreen = true;

    function layout() {
      if (!canvas || !context || !main) return;
      const box = canvas.getBoundingClientRect();
      width = box.width;
      height = box.height;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.font = '13px "IBM Plex Mono", monospace';
      context.textBaseline = "top";

      const padding = parseFloat(getComputedStyle(main).paddingLeft);
      const mainBox = main.getBoundingClientRect();
      const contentLeft = mainBox.left + padding;
      const contentRight = mainBox.right - padding;

      cells = [];
      for (let y = 0; y < height; y += CELL_HEIGHT) {
        for (let x = 0; x < width; x += CELL_WIDTH) {
          // Distance from the content column, in pixels.
          const gap = Math.max(contentLeft - (x + CELL_WIDTH), x - contentRight);
          const fade = 1 - y / height;
          const strength = clamp((gap - 12) / 160) * 0.75 + (gap > 12 ? 0.25 : 0);
          if (gap > 12 && fade > 0.02) cells.push({ x, y, strength: strength * fade });
        }
      }
    }

    function draw(time: number) {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      const t = time / 1000;
      for (const { x, y, strength } of cells) {
        const u = x / 90;
        const v = y / 70;
        const wave =
          Math.sin(u + t * 0.22) +
          Math.sin(v * 1.3 - t * 0.17 + Math.sin(u * 0.6)) +
          Math.sin((u + v) * 0.7 + t * 0.13);
        const level = clamp((wave + 3) / 6);
        const character = RAMP[Math.floor(level * (RAMP.length - 0.01))];
        if (character === " ") continue;
        context.globalAlpha = strength * (0.2 + level * 0.4);
        context.fillStyle = level > 0.72 ? "#1d4ed8" : "#7b8794";
        context.fillText(character, x, y);
      }
    }

    function loop(time: number) {
      frame = requestAnimationFrame(loop);
      if (time - last < FRAME_MS) return;
      last = time;
      draw(time);
    }

    function restart() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (reducedMotion.matches) draw(0);
      else if (onScreen) frame = requestAnimationFrame(loop);
    }

    function relayout() {
      layout();
      restart();
    }

    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      restart();
    });
    const resize = new ResizeObserver(relayout);
    visibility.observe(canvas);
    resize.observe(canvas);
    reducedMotion.addEventListener("change", restart);
    document.fonts.load('13px "IBM Plex Mono"').then(relayout, () => {});

    return () => {
      cells = [];
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resize.disconnect();
      reducedMotion.removeEventListener("change", restart);
    };
  }, []);

  return <canvas ref={ref} className="texture" aria-hidden="true" />;
}
