"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  MarkGithubIcon,
  RepoIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowUpRightIcon,
} from "@primer/octicons-react";
import { CONTENT } from "@/lib/content";

const SLIDE_MS = 7000;
const OWNER = CONTENT.overview.handle.replace("@", "");

type Repo = (typeof CONTENT.projects.items)[number];

/** Count repos per key, sorted high to low. */
function tally(keys: string[]) {
  const map = new Map<string, number>();
  keys.forEach((k) => map.set(k, (map.get(k) ?? 0) + 1));
  return [...map.entries()].sort((a, b) => b[1] - a[1]);
}

/** Slide wrapper: staggered entrance for anything marked with data-in. */
function Slide({ tone, children }: { tone: string; children: React.ReactNode }) {
  return (
    <div
      className={`wrapped-slide ${tone} flex h-full w-full flex-col justify-end gap-8 p-6 pt-12 sm:p-10 sm:pt-14 lg:p-14 lg:pt-16`}
    >
      {children}
    </div>
  );
}

const stagger = (n: number) => ({ "--d": `${n * 90}ms` }) as React.CSSProperties;

/**
 * Projects as a "Wrapped"-style story: full-bleed colour slides, huge numbers and a
 * ranked top list, with GitHub details kept (language bar, repo names, topics).
 */
export default function ProjectsSection() {
  const { title, subtitle, items } = CONTENT.projects;
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [hover, setHover] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const languages = tally(items.map((r) => r.language));
  const topLang = languages[0];
  const categories = tally(items.flatMap((r) => [...r.category]));
  const ranked: Repo[] = items.slice(0, 5);
  const topics = new Set(items.flatMap((r) => r.topics.filter((t) => !t.startsWith("["))));

  const slides = [
    // 1. Intro
    <Slide key="intro" tone="tone-green">
      <div>
        <p data-in style={stagger(1)} className="text-lg font-medium sm:text-2xl">
          This is what I shipped.
        </p>
        <p data-in style={stagger(2)} className="wrapped-huge mt-2">
          {items.length}
        </p>
        <p data-in style={stagger(3)} className="mt-2 text-2xl font-semibold sm:text-4xl">
          public repositories
        </p>
      </div>
      <p data-in style={stagger(4)} className="flex items-center gap-2 text-sm opacity-80 sm:text-base">
        <MarkGithubIcon size={20} /> {languages.length} languages · {topics.size} topics
      </p>
    </Slide>,

    // 2. Top language
    <Slide key="lang" tone="tone-purple">
      <div>
        <p data-in style={stagger(0)} className="mb-3 text-lg font-medium sm:text-2xl">
          My top language
        </p>
        <p data-in style={stagger(1)} className="wrapped-big">
          {topLang[0]}
        </p>
        <p data-in style={stagger(2)} className="mt-2 text-lg sm:text-2xl">
          in {topLang[1]} of {items.length} repos
        </p>
      </div>
      {/* GitHub's language bar */}
      <div data-in style={stagger(3)}>
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/20" role="img" aria-label="Language breakdown">
          {languages.map(([name, n]) => {
            const color = items.find((r) => r.language === name)?.languageColor;
            return <span key={name} style={{ width: `${(n / items.length) * 100}%`, backgroundColor: color }} />;
          })}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {languages.map(([name, n]) => (
            <li key={name} className="flex items-center gap-1.5">
              <span
                className="inline-block h-3 w-3 rounded-full"
                style={{ backgroundColor: items.find((r) => r.language === name)?.languageColor }}
              />
              <span className="font-semibold">{name}</span>
              <span className="opacity-75">{Math.round((n / items.length) * 100)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Slide>,

    // 3. Top repos
    <Slide key="top" tone="tone-orange">
      <p data-in style={stagger(0)} className="text-lg font-medium sm:text-2xl">
        My top repositories
      </p>
      <ol className="flex flex-col gap-2 sm:gap-3">
        {ranked.map((r, i) => (
          <li key={r.id} data-in style={stagger(i + 1)}>
            <a
              href={r.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-baseline gap-3 sm:gap-5"
            >
              <span className="wrapped-rank w-8 shrink-0 sm:w-14">{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span
                  className={`block truncate font-mono font-bold underline-offset-4 group-hover:underline ${
                    i === 0 ? "text-2xl sm:text-5xl" : "text-base sm:text-2xl"
                  }`}
                >
                  {r.name}
                </span>
                {i === 0 && (
                  <span className="mt-1 line-clamp-2 block text-sm opacity-85 sm:text-base">{r.description}</span>
                )}
              </span>
              <span className="hidden shrink-0 items-center gap-1.5 text-sm sm:flex">
                <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: r.languageColor }} />
                {r.language}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </Slide>,

    // 4. Categories
    <Slide key="cats" tone="tone-blue">
      <div>
        <p data-in style={stagger(0)} className="mb-3 text-lg font-medium sm:text-2xl">
          What I build
        </p>
        <p data-in style={stagger(1)} className="wrapped-big">
          {categories[0][0]}
          <span className="opacity-60"> first.</span>
        </p>
      </div>
      <ul className="flex flex-col gap-3">
        {categories.map(([name, n], i) => (
          <li key={name} data-in style={stagger(i + 2)} className="flex items-center gap-3 text-sm sm:text-lg">
            <span className="w-24 shrink-0 font-semibold sm:w-32">{name}</span>
            <span className="h-3 flex-1 overflow-hidden rounded-full bg-white/20 sm:h-4">
              <span
                className="wrapped-bar block h-full rounded-full bg-white"
                style={{ width: `${(n / items.length) * 100}%`, "--d": `${(i + 3) * 90}ms` } as React.CSSProperties}
              />
            </span>
            <span className="w-6 text-right font-mono tabular-nums">{n}</span>
          </li>
        ))}
      </ul>
    </Slide>,

    // 5. Outro with every repo
    <Slide key="outro" tone="tone-mint">
      <div>
        <p data-in style={stagger(1)} className="wrapped-big">
          Dig into
          <br />
          the code.
        </p>
        <ul data-in style={stagger(2)} className="mt-5 flex flex-wrap gap-2">
          {items.map((r) => (
            <li key={r.id}>
              <a
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-current/40 px-3 py-1 font-mono text-xs transition-colors duration-150 hover:bg-(--wt) hover:text-(--wb) sm:text-sm"
              >
                <RepoIcon size={14} />
                <span className="truncate">{r.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <a
        data-in
        style={stagger(3)}
        href={`https://github.com/${OWNER}`}
        target="_blank"
        rel="noreferrer"
        className="pressable inline-flex w-fit items-center gap-2 rounded-full bg-(--wt) px-5 py-2.5 text-sm font-semibold text-(--wb) sm:text-base"
      >
        <MarkGithubIcon size={18} /> View on GitHub <ArrowUpRightIcon size={16} />
      </a>
    </Slide>,
  ];

  const count = slides.length;
  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);

  // Only play while on screen so the story starts when the visitor arrives.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = inView && !hover;

  return (
    <section id="projects" className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 md:py-24">
      <div className="reveal">
        <h2 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h2>
        <p className="mt-1 text-muted">{subtitle}</p>
      </div>

      <div
        ref={rootRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="Projects wrapped"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(index + 1);
          if (e.key === "ArrowLeft") go(index - 1);
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="reveal relative mt-6 mx-auto aspect-[4/5] min-h-[560px] w-full overflow-hidden rounded-2xl border border-line outline-offset-4 sm:aspect-[16/10] lg:aspect-[16/9]"
      >
        {/* Story progress: GitHub-green segments */}
        <div className="absolute inset-x-4 top-4 z-20 flex gap-1.5 sm:inset-x-8">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => go(i)}
              className="wrapped-seg h-1.5 flex-1 cursor-pointer overflow-hidden rounded-full bg-black/25"
            >
              <span
                key={i === index ? `on-${index}` : `off-${i}`}
                className="wrapped-fill block h-full rounded-full bg-white"
                data-state={i < index ? "done" : i === index ? "on" : "off"}
                data-playing={playing}
                style={{ "--dur": `${SLIDE_MS}ms` } as React.CSSProperties}
                onAnimationEnd={() => i === index && go(index + 1)}
              />
            </button>
          ))}
        </div>

        <div key={index} className="h-full w-full" aria-live={playing ? "off" : "polite"}>
          {slides[index]}
        </div>

        {/* Tap zones + arrows */}
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => go(index - 1)}
          className="absolute inset-y-10 left-0 z-10 flex w-1/4 cursor-pointer items-center justify-start pl-2 opacity-0 transition-opacity duration-150 hover:opacity-100 focus-visible:opacity-100"
        >
          <span className="rounded-full bg-black/40 p-2 text-white"><ChevronLeftIcon size={20} /></span>
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => go(index + 1)}
          className="absolute inset-y-10 right-0 z-10 flex w-1/4 cursor-pointer items-center justify-end pr-2 opacity-0 transition-opacity duration-150 hover:opacity-100 focus-visible:opacity-100"
        >
          <span className="rounded-full bg-black/40 p-2 text-white"><ChevronRightIcon size={20} /></span>
        </button>
      </div>
    </section>
  );
}
