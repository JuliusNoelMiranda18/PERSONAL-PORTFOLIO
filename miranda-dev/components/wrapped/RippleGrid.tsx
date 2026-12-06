import React from "react";

const COLS = 53;
const ROWS = 7;

// Precomputed once: each square's distance from the centre drives its ripple delay.
const CELLS = Array.from({ length: COLS * ROWS }, (_, i) => {
  const c = i % COLS;
  const r = Math.floor(i / COLS);
  const d = Math.hypot((c - (COLS - 1) / 2) / 1.6, r - (ROWS - 1) / 2);
  return Math.round(d * 90);
});

/**
 * Wrapped's pulsing rings, told as a GitHub contribution calendar: 53 weeks × 7 days of
 * squares that light up in waves from the centre. Decorative.
 */
export default function RippleGrid({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`wr-ripple ${className}`}>
      {CELLS.map((delay, i) => (
        <span key={i} style={{ "--delay": `${delay}ms` } as React.CSSProperties} />
      ))}
    </div>
  );
}
