"use client";
import { useEffect, useState } from "react";

/**
 * Cycles through words in place. All words share one grid cell, so the line never reflows;
 * the active word blurs in from below. Reduced-motion users see the first word only.
 */
export default function RotatingWord({
  words,
  interval = 2600,
  className = "",
}: {
  words: readonly string[];
  interval?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (document.visibilityState === "visible") setIndex((i) => (i + 1) % words.length);
    }, interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className={`relative inline-grid align-bottom ${className}`}>
      <span className="sr-only">{words[0]}</span>
      {words.map((word, i) => {
        const state = i === index ? "in" : "out";
        return (
          <span
            key={word}
            aria-hidden
            className="col-start-1 row-start-1 whitespace-nowrap transition-[opacity,transform,filter] duration-300 ease-out motion-reduce:transition-none"
            style={{
              opacity: state === "in" ? 1 : 0,
              transform: state === "in" ? "translateY(0)" : "translateY(0.35em)",
              filter: state === "in" ? "blur(0)" : "blur(4px)",
              transitionDuration: state === "in" ? "320ms" : "200ms",
            }}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}
