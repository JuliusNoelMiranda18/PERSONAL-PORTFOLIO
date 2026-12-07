import React from "react";

/**
 * Wrapped's pulsing rings, seen through a GitHub contribution calendar: a static grid of
 * squares (a CSS mask) over a few rings that only scale and fade, so the browser composites
 * them on the GPU instead of repainting hundreds of cells. Decorative.
 */
export default function RippleGrid({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`wr-ripple ${className}`}>
      <span className="wr-ring" style={{ "--i": 0 } as React.CSSProperties} />
      <span className="wr-ring" style={{ "--i": 1 } as React.CSSProperties} />
      <span className="wr-ring" style={{ "--i": 2 } as React.CSSProperties} />
    </div>
  );
}
