"use client";
import React, { useEffect, useRef, useState } from "react";
import { MarkGithubIcon, ArrowUpRightIcon, BookIcon, CheckIcon, RepoIcon } from "@primer/octicons-react";
import { CONTENT } from "@/lib/content";

export type Project = (typeof CONTENT.projects.items)[number];

const ORDINAL = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th"];

/** Shown in place of a clip: the repo's README header, GitHub style. */
function ReadmePreview({ p }: { p: Project }) {
  return (
    <span className="wr-readme">
      <span className="flex items-center gap-1.5 opacity-80">
        <RepoIcon size={12} />
        <span className="truncate">{p.repo}</span>
      </span>
      <span className="mt-2 block text-[0.95em] font-bold"># {p.name}</span>
      <span className="mt-1 line-clamp-3 block opacity-80">{p.description}</span>
      <span className="mt-auto flex h-1.5 overflow-hidden rounded-full" aria-hidden>
        <span className="h-full w-full" style={{ backgroundColor: p.languageColor }} />
      </span>
    </span>
  );
}

/**
 * A Wrapped "top artist" trading card, as a repository: clip and stats on the front;
 * description, features and stack on the back. The card itself is the flip button.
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
  const [hover, setHover] = useState(false);
  const lg = size === "lg";
  const colab = p.url.includes("colab.research.google.com");

  // Only one clip decodes at a time: the large card on screen, or a small card under the pointer.
  const play = active && !flipped && (lg || hover);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (play && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {});
    else v.pause();
  }, [play]);

  const stats = p.stats
    ? [
        { label: "Commits", value: String(p.stats.commits) },
        { label: "Contributors", value: String(p.stats.contributors) },
      ]
    : [{ label: "Type", value: p.kind }];

  return (
    <div
      className={`wr-card-wrap ${lg ? "wr-lg" : "wr-sm"}`}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <button
        type="button"
        onClick={onFlip}
        aria-pressed={flipped}
        aria-label={`${p.name}: ${flipped ? "details" : "preview"}. Flip card`}
        className="wr-flip"
        data-flipped={flipped}
      >
        <span className="wr-flip-inner">
          {/* Front */}
          <span className="wr-face wr-front wr-holo" aria-hidden={flipped}>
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
                    preload={lg && active ? "auto" : "none"}
                    tabIndex={-1}
                  />
                ) : (
                  <ReadmePreview p={p} />
                )}
              </span>
              <span className="wr-name">{p.name}</span>
              <span className="wr-stats">
                {stats.map((s) => (
                  <span key={s.label} className="flex min-w-0 flex-col">
                    <span className="wr-stat-label">{s.label}</span>
                    <span className="wr-stat-value truncate">{s.value}</span>
                  </span>
                ))}
              </span>
            </span>
            <span className="wr-spine">
              <MarkGithubIcon size={lg ? 16 : 12} />
              <span className="wr-spine-title">GITHUB WRAPPED {CONTENT.projects.year}</span>
              {lg && <span className="wr-spine-sub">{ORDINAL[rank - 1]} top project</span>}
              <span className="wr-spine-num tabular-nums">#{rank}</span>
            </span>
          </span>

          {/* Back */}
          <span className="wr-face wr-back" aria-hidden={!flipped}>
            <span className="flex items-center justify-between gap-2">
              <span className="wr-chip">{p.kind}</span>
              <span className="wr-stat-label tabular-nums">#{rank}</span>
            </span>
            <span className="wr-back-name">{p.name}</span>
            <span className="wr-back-desc">{p.description}</span>
            <span className="wr-features">
              {p.features.slice(0, lg ? 4 : 2).map((f) => (
                <span key={f} className="flex gap-1.5">
                  <CheckIcon size={lg ? 14 : 10} className="mt-[0.15em] shrink-0 opacity-70" />
                  <span>{f}</span>
                </span>
              ))}
            </span>
            {lg && (
              <span className="wr-stack mt-auto flex flex-wrap gap-1 pt-2">
                {p.stack.slice(0, 6).map((t) => (
                  <span key={t} className="wr-chip">{t}</span>
                ))}
              </span>
            )}
            <span className={`flex items-center gap-1.5 ${lg ? "mt-2 text-xs" : "mt-auto text-[10px]"}`}>
              <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.languageColor }} />
              {p.language}
              {lg && p.stats && <span className="opacity-70">· shipped {p.stats.shipped}</span>}
            </span>
          </span>
        </span>
      </button>

      {/* Links live outside the flip button so they stay real, focusable links. */}
      <span className="wr-links">
        <a href={p.url} target="_blank" rel="noreferrer" className="wr-link" aria-label={colab ? `${p.name} on Google Colab` : `${p.repo} on GitHub`}>
          {colab ? <BookIcon size={lg ? 16 : 14} /> : <MarkGithubIcon size={lg ? 16 : 14} />}
          {lg && <span className="truncate">{p.repo}</span>}
          <ArrowUpRightIcon size={12} className="shrink-0 opacity-70" />
        </a>
      </span>
    </div>
  );
}
