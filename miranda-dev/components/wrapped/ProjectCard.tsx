"use client";
import React, { useEffect, useRef } from "react";
import { MarkGithubIcon, RepoIcon, ArrowUpRightIcon, BookIcon, ImageIcon } from "@primer/octicons-react";
import { CONTENT } from "@/lib/content";

export type Project = (typeof CONTENT.projects.items)[number];

const ORDINAL = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th"];

/**
 * A Wrapped "top artist" trading card, as a repository: clip + stats on the front, the
 * description, stack and links on the back. The whole card is one button that flips it.
 */
export default function ProjectCard({
  project: p,
  rank,
  size = "lg",
  active = true,
  flipped,
  onFlip,
}: {
  project: Project;
  rank: number;
  size?: "lg" | "sm";
  active?: boolean;
  flipped: boolean;
  onFlip: () => void;
}) {
  const video = useRef<HTMLVideoElement>(null);

  // Clips play only on the visible face of the card on screen, and never for reduced motion.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (active && !flipped && !reduce) v.play().catch(() => {});
    else v.pause();
  }, [active, flipped]);

  const lg = size === "lg";
  const stats = p.stats
    ? [
        { label: "Commits", value: String(p.stats.commits) },
        { label: "Contributors", value: String(p.stats.contributors) },
      ]
    : [
        { label: "Type", value: p.kind },
        { label: "Repo", value: "Soon" },
      ];

  return (
    <div className={`wr-card-wrap ${lg ? "wr-lg" : "wr-sm"}`}>
      <button
        type="button"
        onClick={onFlip}
        aria-pressed={flipped}
        aria-label={`${p.name} card, ${flipped ? "showing details" : "showing preview"}. Flip`}
        className="wr-flip"
        data-flipped={flipped}
      >
        <span className="wr-flip-inner">
          {/* Front */}
          <span className="wr-face wr-front" aria-hidden={flipped}>
            <span className="wr-body">
              <span className="wr-media">
                {p.media ? (
                  <video
                    ref={video}
                    src={p.media.video}
                    poster={p.media.poster}
                    muted
                    loop
                    playsInline
                    preload={active ? "auto" : "none"}
                    tabIndex={-1}
                  />
                ) : (
                  <span className="flex h-full w-full flex-col items-center justify-center gap-1.5 opacity-70">
                    <ImageIcon size={lg ? 24 : 16} />
                    <span className="text-[11px]">Clip coming soon</span>
                  </span>
                )}
              </span>
              <span className={`wr-name ${p.name.length > 14 ? "wr-name-long" : ""}`}>{p.name}</span>
              <span className="wr-stats">
                {stats.map((s) => (
                  <span key={s.label} className="flex flex-col">
                    <span className="wr-stat-label">{s.label}</span>
                    <span className="wr-stat-value">{s.value}</span>
                  </span>
                ))}
              </span>
            </span>
            <span className="wr-spine">
              <MarkGithubIcon size={lg ? 16 : 12} />
              <span className="wr-spine-title">GITHUB WRAPPED {CONTENT.projects.year}</span>
              <span className="wr-spine-sub">{ORDINAL[rank - 1]} top project</span>
              <span className="wr-spine-sub tabular-nums">#{rank}</span>
            </span>
          </span>

          {/* Back */}
          <span className="wr-face wr-back" aria-hidden={!flipped}>
            <span className="flex items-center justify-between gap-2">
              <span className="wr-chip">{p.kind}</span>
              <span className="wr-stat-label tabular-nums">#{rank}</span>
            </span>
            <span className={`mt-3 font-extrabold leading-tight tracking-[-0.02em] text-balance ${lg ? "text-xl" : "text-base"}`}>
              {p.name}
            </span>
            <span className={`mt-2 text-pretty opacity-85 ${lg ? "text-sm leading-relaxed" : "line-clamp-4 text-xs leading-snug"}`}>
              {p.description}
            </span>
            <span className="wr-stat-label mt-auto pt-3">Built with</span>
            <span className="mt-1.5 flex flex-wrap gap-1">
              {p.stack.slice(0, lg ? 6 : 4).map((t) => (
                <span key={t} className="wr-chip">{t}</span>
              ))}
            </span>
            <span className="mt-3 flex items-center gap-1.5 text-xs">
              <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.languageColor }} />
              {p.language}
              {p.stats && <span className="opacity-70">· shipped {p.stats.shipped}</span>}
            </span>
          </span>
        </span>
      </button>

      {/* Links sit outside the flip button so they stay real, focusable links. */}
      <span className={`wr-links ${flipped ? "is-shown" : ""}`}>
        {p.url ? (
          <a href={p.url} target="_blank" rel="noreferrer" tabIndex={flipped ? 0 : -1} className="wr-link">
            <RepoIcon size={14} />
            <span className="truncate">{p.repo}</span>
            <ArrowUpRightIcon size={14} className="shrink-0" />
          </a>
        ) : (
          <span className="wr-link opacity-70">
            <RepoIcon size={14} /> Repo coming soon
          </span>
        )}
        {"notebook" in p && p.notebook && (
          <a href={p.notebook} target="_blank" rel="noreferrer" tabIndex={flipped ? 0 : -1} className="wr-link">
            <BookIcon size={14} /> Notebook <ArrowUpRightIcon size={14} />
          </a>
        )}
      </span>
    </div>
  );
}
