"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef, useState } from "react";
import {
  RepoIcon,
  CalendarIcon,
  TrophyIcon,
  ImageIcon,
  GrabberIcon,
} from "@primer/octicons-react";
import { CONTENT } from "@/lib/content";

/* ---- Tunable: the bento's frame ---------------------------------------------------------
   On lg+ the grid is one screen: viewport height minus the sticky header and section header,
   clamped so it is never tiny or huge. 24 columns x 2 rows (champions on top, 3fr / 2fr).    */
const FRAME_H = "lg:h-[clamp(480px,calc(100svh-17rem),640px)]";

/** Dot color per tier, standing in for GitHub's language dot. */
const DOT: Record<string, string> = {
  champion: "var(--star)",
  podium: "var(--star)",
  finalist: "#3fb950",
  invited: "#a371f7",
  participant: "var(--muted)",
};

/**
 * Where each tile sits on the lg grid: [row-start / col-start / row-end / col-end].
 * Champions take the tall top row; everyone else shares the bottom row. `big` tiles are wide
 * enough to keep the result pill beside the repo name; small ones move it to the meta row.
 *
 *   |        AppCon (10)        |  HackFest (7)  |  Ideathon (7)  |
 *   | Innolympics | Hackathon | PJDSC | Spark | iThink (5/5/5/5/4) |
 */
const TILE: Record<string, { area: string; span: string; big: boolean }> = {
  a: { area: "lg:[grid-area:1/1/2/11]", span: "md:col-span-2", big: true },
  b: { area: "lg:[grid-area:1/11/2/18]", span: "", big: true },
  c: { area: "lg:[grid-area:1/18/2/25]", span: "", big: true },
  d: { area: "lg:[grid-area:2/1/3/6]", span: "", big: false },
  e: { area: "lg:[grid-area:2/6/3/11]", span: "", big: false },
  f: { area: "lg:[grid-area:2/11/3/16]", span: "", big: false },
  g: { area: "lg:[grid-area:2/16/3/21]", span: "", big: false },
  h: { area: "lg:[grid-area:2/21/3/25]", span: "", big: false },
};

/** "September 2026" -> "Sep 2026" so the meta row stays on one line. */
const shortDate = (d: string) => d.replace(/^([A-Za-z]{3})[a-z]*/, "$1");

/**
 * Achievements as a one-screen bento of GitHub pinned-repo cards: picture on top, then the
 * standard repo text box (icon, name, pill, grip, description, meta row). The picture absorbs
 * whatever height the text box leaves, so nothing can overflow the frame.
 */
export default function AchievementsSection() {
  const { title, subtitle, items } = CONTENT.achievements;
  const gridRef = useRef<HTMLUListElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="achievements"
      className="relative isolate mx-auto max-w-[1280px] overflow-x-clip px-4 py-10 md:px-8 md:py-12"
    >
      <div className="reveal">
        <h2 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h2>
        <p className="mt-1 text-muted">{subtitle}</p>
      </div>

      <ul
        ref={gridRef}
        className={`mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-[repeat(24,minmax(0,1fr))] lg:grid-rows-[3fr_2fr] ${FRAME_H}`}
      >
        {items.map((a, i) => {
          const t = TILE[a.size];
          const pill = (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-line px-2 py-px text-xs font-medium text-muted">
              <TrophyIcon size={11} />
              {a.result}
            </span>
          );
          return (
            <li
              key={a.event}
              style={{ transitionDelay: shown ? `${Math.min(i, 7) * 70}ms` : "0ms" }}
              className={`group flex min-h-0 min-w-0 flex-col overflow-hidden rounded-md border bg-bg transition-[opacity,translate,border-color,box-shadow] duration-500 ease-(--ease-out) motion-reduce:transition-none [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-line-strong [@media(hover:hover)]:hover:shadow-[0_12px_24px_-14px_var(--border-strong)] ${
                a.tier === "champion" ? "border-star/50" : "border-line"
              } ${t.span} ${t.area} ${
                shown ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 motion-reduce:translate-y-0"
              }`}
            >
              {/* Picture: fills what the text box leaves (fixed ratio below lg) */}
              <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-surface lg:aspect-auto lg:min-h-0 lg:flex-1">
                {a.image ? (
                  <img
                    src={a.image}
                    alt={`${a.event}: ${a.result}`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-(--ease-out) motion-reduce:transition-none [@media(hover:hover)]:group-hover:scale-[1.04]"
                    style={{ objectPosition: a.pos }}
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-muted">
                    <ImageIcon size={20} />
                    <span className="text-xs">[Photo coming soon]</span>
                  </div>
                )}
              </div>

              {/* GitHub pinned-repo text box */}
              <div className="flex shrink-0 flex-col gap-1.5 p-3">
                <div className="flex items-center gap-2">
                  <RepoIcon size={16} className="shrink-0 text-muted" />
                  <h3 title={a.event} className="min-w-0 line-clamp-2 text-sm font-semibold leading-snug text-link">
                    {a.event}
                  </h3>
                  {t.big && <span className="hidden shrink-0 xl:inline-flex">{pill}</span>}
                  <GrabberIcon size={16} className="ml-auto shrink-0 text-muted" aria-hidden />
                </div>
                <p className="line-clamp-2 text-xs leading-snug text-muted text-pretty">{a.detail}</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                  <span className={t.big ? "xl:hidden" : ""}>{pill}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: DOT[a.tier] }} />
                    {a.project}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CalendarIcon size={12} />
                    {shortDate(a.date)}
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
