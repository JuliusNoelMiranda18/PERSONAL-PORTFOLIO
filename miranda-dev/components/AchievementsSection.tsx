/* eslint-disable @next/next/no-img-element */
import React from "react";
import { RepoIcon, CalendarIcon, CodeIcon, TrophyIcon, ImageIcon } from "@primer/octicons-react";
import { CONTENT } from "@/lib/content";

/** Badge tone per result tier; "champion" borrows the star color, the rest stay neutral. */
const TIER_STYLE: Record<string, string> = {
  champion: "border-star text-star",
  podium: "border-star/60 text-star",
  finalist: "border-line-strong text-fg",
  invited: "border-line-strong text-fg",
  participant: "border-line text-muted",
};

/**
 * Achievements as GitHub repository cards: a screenshot up top, then repo-style header
 * (icon, name, outlined "Public"-style pill), description and a meta row.
 */
export default function AchievementsSection() {
  const { title, subtitle, items } = CONTENT.achievements;

  return (
    <section id="achievements" className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 md:py-24">
      <div className="reveal">
        <h2 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h2>
        <p className="mt-1 text-muted">{subtitle}</p>
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((a, i) => (
          <li
            key={a.event}
            className="reveal group flex flex-col overflow-hidden rounded-md border border-line bg-bg transition-colors duration-150 hover:border-line-strong"
            style={{ "--r": `${(i % 3) * 6}%` } as React.CSSProperties}
          >
            {/* Picture */}
            <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-surface">
              {a.image ? (
                <img
                  src={a.image}
                  alt={`${a.event}: ${a.result}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 ease-(--ease-out) motion-reduce:transition-none [@media(hover:hover)]:group-hover:scale-[1.03]"
                  style={{ objectPosition: a.pos }}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted">
                  <ImageIcon size={28} />
                  <span className="text-sm">[Photo coming soon]</span>
                </div>
              )}
            </div>

            {/* Repo-style body */}
            <div className="flex flex-1 flex-col gap-3 p-4">
              <div className="flex items-start gap-2">
                <RepoIcon size={16} className="mt-1 shrink-0 text-muted" />
                <h3 className="min-w-0 flex-1 text-balance font-semibold leading-snug text-link">{a.event}</h3>
              </div>

              <span
                className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium ${TIER_STYLE[a.tier]}`}
              >
                <TrophyIcon size={12} />
                {a.result}
              </span>

              <p className="text-sm leading-relaxed text-muted text-pretty">{a.detail}</p>

              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CodeIcon size={14} />
                  {a.project}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarIcon size={14} />
                  {a.date}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
