"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  MarkGithubIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowUpRightIcon,
  SyncIcon,
} from "@primer/octicons-react";
import { CONTENT } from "@/lib/content";

import CountUp from "@/components/CountUp";
import RippleGrid from "@/components/wrapped/RippleGrid";
import ProjectCard, { type Project } from "@/components/wrapped/ProjectCard";

const OWNER = CONTENT.overview.handle.replace("@", "");
const { title, subtitle, year, firstCommit, items } = CONTENT.projects;
const TOP = items.slice(0, 5);
const REST = items.slice(5);
const COMMITS = items.reduce((n, p) => n + (p.stats?.commits ?? 0), 0);
const REPOS = items.filter((p) => p.stats).length;
const LANGS = (() => {
  const m = new Map<string, { n: number; color: string }>();
  items
    .filter((p) => !p.language.startsWith("["))
    .forEach((p) => m.set(p.language, { n: (m.get(p.language)?.n ?? 0) + 1, color: p.languageColor }));
  return [...m.entries()].sort((a, b) => b[1].n - a[1].n);
})();

const stagger = (n: number) => ({ "--d": `${n * 110}ms` }) as React.CSSProperties;

/** Four-point sparkle, like the ones around Wrapped's #1 card. */
function Sparkle({ style }: { style: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className="wr-sparkle" style={style} aria-hidden>
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}

const SPARKS = [
  { left: "8%", top: "20%", "--s": "1.1", "--d": "0ms" },
  { left: "86%", top: "14%", "--s": "0.7", "--d": "400ms" },
  { left: "90%", top: "62%", "--s": "1.3", "--d": "900ms" },
  { left: "5%", top: "68%", "--s": "0.8", "--d": "1300ms" },
  { left: "76%", top: "86%", "--s": "0.6", "--d": "200ms" },
  { left: "18%", top: "88%", "--s": "0.9", "--d": "700ms" },
] as unknown as React.CSSProperties[];

type Slide = { id: string; label: string; auto: boolean; ripple?: boolean; hint?: string };

const SLIDES: Slide[] = [
  { id: "intro", label: "Intro", auto: true, ripple: true },
  { id: "first", label: "First commit", auto: true },
  { id: "commits", label: "Commits", auto: true, ripple: true },
  { id: "langs", label: "Top languages", auto: true },
  { id: "sealed", label: "Shipped projects", auto: true },
  { id: "pack", label: "Card pack", auto: false, hint: "Tap the pack to rip it open" },
  ...[5, 4, 3, 2, 1].map((r) => ({ id: `card-${r}`, label: `Top project number ${r}`, auto: false, hint: "Tap the card to flip · swipe or → for next" })),
  { id: "summary", label: "Top projects", auto: true, ripple: true },
  { id: "rest", label: "The rest of the deck", auto: false, hint: "Tap any card to flip it" },
  { id: "outro", label: "Outro", auto: false, ripple: true },
];
const REST_INDEX = SLIDES.findIndex((s) => s.id === "rest");

/**
 * Projects as "GitHub Wrapped": a Spotify Wrapped-style story in the site's own colours,
 * whose main act is a Top 5 trading-card countdown of projects you flip to read.
 */
export default function ProjectsSection() {
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [ripping, setRipping] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);

  const count = SLIDES.length;
  const go = useCallback((n: number) => setIndex(Math.max(0, Math.min(count - 1, n))), [count]);
  const flip = (id: string) => setFlipped((f) => ({ ...f, [id]: !f[id] }));
  const slide = SLIDES[index];

  // The story only plays while it is on screen.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.55 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const ripOpen = () => {
    if (ripping) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return go(index + 1);
    setRipping(true);
    window.setTimeout(() => {
      setRipping(false);
      go(index + 1);
    }, 720);
  };

  const playing = inView && !paused && slide.auto;

  function renderSlide(s: Slide) {
    if (s.id === "intro")
      return (
        <div className="wr-center">
          <p data-in style={stagger(0)} className="wr-lead">Buckle up.</p>
          <h3 data-in style={stagger(2)} className="wr-display mt-3">
            GitHub Wrapped <span className="wr-hl">{year}</span>
          </h3>
          <p data-in style={stagger(4)} className="wr-note mt-5">My year in code, told like a playlist.</p>
        </div>
      );

    if (s.id === "first")
      return (
        <div className="wr-center">
          <p data-in style={stagger(0)} className="wr-lead">Let&apos;s start at the very beginning</p>
          <p data-in style={stagger(2)} className="wr-display wr-hl mt-4">
            {firstCommit.date}
            <br />
            {firstCommit.time}
          </p>
          <p data-in style={stagger(4)} className="wr-note mt-5">
            My first commit of {year} went to <strong>{firstCommit.project}</strong>.
          </p>
        </div>
      );

    if (s.id === "commits")
      return (
        <div className="wr-center">
          <p data-in style={stagger(0)} className="wr-lead">We kept a tally.</p>
          <p data-in style={stagger(1)} className="wr-huge wr-hl tabular-nums">
            <CountUp value={String(COMMITS)} />
          </p>
          <p data-in style={stagger(2)} className="wr-display-sm">commits</p>
          <p data-in style={stagger(4)} className="wr-note mt-4">
            landed across {REPOS} project repos, mine and my teammates&apos;.
          </p>
        </div>
      );

    if (s.id === "langs")
      return (
        <div className="wr-left">
          <p data-in style={stagger(0)} className="wr-lead">My top languages</p>
          <ol className="mt-6 w-full max-w-xl">
            {LANGS.map(([name, { n, color }], i) => (
              <li key={name} data-in style={stagger(i + 1)} className="wr-row">
                <span className="wr-row-rank">{i + 1}</span>
                <span className="wr-row-name">{name}</span>
                <span className="ml-auto flex shrink-0 items-center gap-2 text-sm opacity-80">
                  <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: color }} />
                  {n} {n === 1 ? "project" : "projects"}
                </span>
              </li>
            ))}
          </ol>
        </div>
      );

    if (s.id === "sealed")
      return (
        <div className="wr-center">
          <p data-in style={stagger(0)} className="wr-display">
            I shipped <span className="wr-hl">{items.length}</span> projects.
          </p>
          <p data-in style={stagger(2)} className="wr-note mt-4">My top five are sealed inside.</p>
        </div>
      );

    if (s.id === "pack")
      return (
        <div className="wr-center">
          <button
            type="button"
            onClick={ripOpen}
            className="wr-pack wr-deal"
            data-ripping={ripping}
            aria-label="Rip open the pack of my top 5 projects"
          >
            <span className="wr-pack-strip wr-holo" aria-hidden />
            <span className="wr-pack-body wr-holo">
              <span className="wr-pack-title">
                My
                <br />
                Top 5
                <br />
                Projects
              </span>
              <span className="wr-pack-spine">
                <MarkGithubIcon size={14} /> GITHUB WRAPPED {year}
              </span>
              <span className="wr-pack-foot">
                <span>Trading card pack</span>
                <span className="tabular-nums">#1–5</span>
              </span>
            </span>
          </button>
        </div>
      );

    if (s.id.startsWith("card-")) {
      const rank = Number(s.id.slice(5));
      const p = TOP[rank - 1];
      const top = rank === 1;
      return (
        <div className="wr-center">
          {top && SPARKS.map((st, i) => <Sparkle key={i} style={st} />)}
          <p data-in style={stagger(0)} className={top ? "wr-lead" : "wr-rank"}>
            {top ? "My top project" : `#${rank}`}
          </p>
          <div className="wr-deal relative mt-3">
            <span className="wr-deck" style={{ "--n": Math.min(rank - 1, 3) } as React.CSSProperties} aria-hidden />
            <ProjectCard project={p} rank={rank} active flipped={!!flipped[p.id]} onFlip={() => flip(p.id)} />
          </div>
        </div>
      );
    }

    if (s.id === "summary")
      return (
        <div className="wr-center">
          <p data-in style={stagger(0)} className="wr-lead">My top projects</p>
          <div data-in style={stagger(1)} className="wr-summary mt-5">
            <div className="wr-collage" aria-hidden>
              {TOP.map((p, i) => (
                <span key={p.id} className={`wr-bubble wr-bubble-${i + 1}`}>
                  {p.media ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.media.poster} alt="" loading="lazy" decoding="async" />
                  ) : (
                    p.name[0]
                  )}
                </span>
              ))}
            </div>
            <ol className="mt-5 flex flex-col gap-1">
              {TOP.map((p, i) => (
                <li key={p.id} className="flex items-baseline gap-3">
                  <span className="w-4 text-right text-sm tabular-nums opacity-70">{i + 1}</span>
                  <span className="truncate text-lg font-extrabold tracking-[-0.02em]">{p.name}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      );

    if (s.id === "rest")
      return (
        <div className="wr-center w-full">
          <p data-in style={stagger(0)} className="wr-lead">And the rest of the deck</p>
          <ul className="wr-rest mt-4">
            {REST.map((p: Project, i) => (
              <li key={p.id} data-in style={stagger(i + 1)}>
                <ProjectCard
                  project={p}
                  rank={i + 6}
                  size="sm"
                  active={index === REST_INDEX}
                  flipped={!!flipped[p.id]}
                  onFlip={() => flip(p.id)}
                />
              </li>
            ))}
          </ul>
        </div>
      );

    return (
      <div className="wr-center">
        <p data-in style={stagger(0)} className="wr-display">
          Whew,
          <br />
          what a year.
        </p>
        <p data-in style={stagger(2)} className="wr-note mt-4">Now go bask in the code.</p>
        <div data-in style={stagger(3)} className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={`https://github.com/${OWNER}`} target="_blank" rel="noreferrer" className="wr-btn wr-btn-primary pressable">
            <MarkGithubIcon size={16} /> View on GitHub <ArrowUpRightIcon size={14} />
          </a>
          <button
            type="button"
            onClick={() => {
              setFlipped({});
              go(0);
            }}
            className="wr-btn pressable"
          >
            <SyncIcon size={16} /> Replay
          </button>
        </div>
      </div>
    );
  }

  return (
    <section id="projects" className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 md:py-24">
      <div className="reveal">
        <h2 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h2>
        <p className="mt-1 text-muted">{subtitle}</p>
      </div>

      <div
        ref={stage}
        role="region"
        aria-roledescription="carousel"
        aria-label={`GitHub Wrapped, slide ${index + 1} of ${count}: ${slide.label}`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          if (e.key === "ArrowRight") go(index + 1);
          if (e.key === "ArrowLeft") go(index - 1);
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onPointerDown={(e) => (swipe.current = { x: e.clientX, y: e.clientY })}
        onPointerUp={(e) => {
          const s = swipe.current;
          swipe.current = null;
          if (!s) return;
          const dx = e.clientX - s.x;
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(index + (dx < 0 ? 1 : -1));
        }}
        className="wr-stage wr-zoom mt-6"
        data-live={inView}
      >
        {slide.ripple && (
          <>
            <RippleGrid className="wr-ripple-top" />
            <RippleGrid className="wr-ripple-bottom" />
          </>
        )}

        {/* Story progress */}
        <div className="wr-progress">
          {SLIDES.map((sl, i) => (
            <button
              key={sl.id}
              type="button"
              aria-label={`Go to slide ${i + 1}: ${sl.label}`}
              aria-current={i === index ? "step" : undefined}
              onClick={() => go(i)}
              className="wr-seg"
            >
              <span
                key={i === index ? `on-${index}` : `off-${i}`}
                className="wr-seg-fill"
                data-state={i < index ? "done" : i === index ? (sl.auto ? "on" : "done") : "off"}
                data-playing={playing}
                onAnimationEnd={() => i === index && go(index + 1)}
              />
            </button>
          ))}
        </div>

        <div key={index} className="wr-slide" aria-live={playing ? "off" : "polite"}>
          {renderSlide(slide)}
        </div>

        {/* Prev / next, with the slide's hint between them */}
        <div className="wr-nav">
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide" className="wr-nav-btn pressable">
            <ChevronLeftIcon size={20} />
          </button>
          <p className="wr-hint">{slide.hint}</p>
          <button type="button" onClick={() => go(index + 1)} disabled={index === count - 1} aria-label="Next slide" className="wr-nav-btn pressable">
            <ChevronRightIcon size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
