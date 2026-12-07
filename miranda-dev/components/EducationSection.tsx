"use client";
import React, { useEffect, useRef, useState } from "react";
import { StarIcon, StarFillIcon, GraphIcon, CalendarIcon, CheckCircleFillIcon } from "@primer/octicons-react";
import ThemedImage from "@/components/ThemedImage";
import { CONTENT } from "@/lib/content";


interface SchoolEntry {
  id: string;
  level: string;
  name: string;
  fullName: string;
  logo: { light: string; dark: string };
  details: { title?: string; lines: string[] }[];
  field: string;
  fieldColor: string;
  years: string;
}

const EDUCATION_DATA: SchoolEntry[] = [
  {
    id: "tertiary",
    level: "Tertiary Education",
    name: "UP Manila",
    fullName: "University of the Philippines Manila",
    logo: { light: "/logo/tertiary_red.png", dark: "/logo/tertiary_black.png" },
    details: [{ lines: ["University Scholar - AY 2024-2026", "GWA - 1.2007"] }],
    field: "BS Computer Science",
    fieldColor: "#3178c6",
    years: "2024-2028",
  },
  {
    id: "secondary",
    level: "Secondary Education",
    name: "Las Piñas NHS",
    fullName: "Las Piñas National High School",
    logo: { light: "/logo/secondary_red.png", dark: "/logo/secondary_black.png" },
    details: [
      {
        title: "SHS (STEM Strand) - AY 2022 - 2024",
        lines: ["Class Valedictorian", "With Highest Honors", "5 research competitions"],
      },
      { title: "JHS (STEM Program) - AY 2018 - 2022", lines: ["With High Honors"] },
    ],
    field: "STEM Strand",
    fieldColor: "#74283c",
    years: "2018-2024",
  },
];

function StarButton({ school }: { school: string }) {
  const [starred, setStarred] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={starred}
      aria-label={`${starred ? "Unstar" : "Star"} ${school}`}
      onClick={() => setStarred((s) => !s)}
      className="pressable flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1 text-sm font-semibold hover:border-line-strong hover:bg-surface-hover"
    >
      {starred ? <StarFillIcon size={14} className="text-star" /> : <StarIcon size={14} />}
      <span>{starred ? "Starred" : "Star"}</span>
    </button>
  );
}

/* Three marquee lines of UP words, each drifting in its own direction and speed. */
const LINES: { words: string[]; dir: "left" | "right"; speed: number }[] = [
  {
    words: ["Iskolar ng Bayan", "Honor & Excellence", "University of the Philippines", "Serve the People"],
    dir: "left",
    speed: 55,
  },
  {
    words: ["Oblation", "Unibersidad ng Pilipinas", "Sablay", "Est. 1908", "UP Manila"],
    dir: "right",
    speed: 70,
  },
  {
    words: ["Mabuhay ang UP", "Pamantasan ng Bayan", "Isko", "Para sa Bayan", "UP Fight"],
    dir: "left",
    speed: 45,
  },
];

function MarqueeLine({ words, dir, speed, k }: (typeof LINES)[number] & { k: number }) {
  const group = (
    <div className="flex shrink-0 items-center" aria-hidden>
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className="edu-word whitespace-nowrap">{w}</span>
          <span aria-hidden className="edu-dot" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="edu-line overflow-hidden" style={{ "--from": dir === "right" ? "30vw" : "-30vw", "--drift": dir === "right" ? "-22vw" : "22vw", "--k": k } as React.CSSProperties}>
      <div
        className={`edu-track flex w-max ${dir === "right" ? "edu-track-rev" : ""}`}
        style={{ "--dur": `${speed}s` } as React.CSSProperties}
      >
        {group}
        {group}
      </div>
    </div>
  );
}

/** The Oblation silhouette (PNG alpha mask) tinted by the theme, so it works in light and dark. */
function Oblation() {
  return (
    <div
      role="img"
      aria-label="The Oblation, symbol of the University of the Philippines"
      className="obl-art"
    />
  );
}

function SchoolEntryCard({ school, index }: { school: SchoolEntry; index: number }) {
  return (
    <li
      className="edu-in relative pl-10 md:pl-14"
      style={{ "--k": 0.45 + index * 0.3, "--drift": index === 0 ? "-30px" : "-110px" } as React.CSSProperties}
    >
      {/* logo on the rail */}
      <span className="absolute left-0 top-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center overflow-hidden rounded-full border-2 border-line-strong bg-surface md:h-11 md:w-11">
        <ThemedImage
          light={school.logo.light}
          dark={school.logo.dark}
          alt=""
          width={48}
          height={48}
          className="h-full w-full object-cover"
        />
      </span>

      <article className="edu-card group relative overflow-hidden rounded-xl border border-line p-4 backdrop-blur-md md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            <GraphIcon size={14} />
            {school.level}
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 text-xs font-semibold text-muted">
            <CalendarIcon size={12} />
            {school.years}
          </span>
        </div>

        <div className="mt-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-xl font-bold tracking-[-0.02em] text-balance md:text-2xl">{school.name}</h3>
            <p className="mt-0.5 text-sm text-muted">{school.fullName}</p>
          </div>
          <StarButton school={school.name} />
        </div>

        <div className="mt-3 flex flex-col gap-3">
          {school.details.map((block, i) => (
            <div key={i}>
              {block.title && (
                <p className="mb-2 text-sm font-bold text-fg">{block.title}</p>
              )}
              <ul className="flex flex-wrap gap-2">
                {block.lines.map((line) => (
                  <li
                    key={line}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-sm text-fg"
                  >
                    <CheckCircleFillIcon size={13} className="text-muted" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-line pt-3 text-sm font-semibold">
          <span className="h-3 w-3 rounded-full" style={{ backgroundColor: school.fieldColor }} />
          {school.field}
        </div>
      </article>
    </li>
  );
}

/**
 * Education: the Oblation on the left, UP words streaming behind in three lines,
 * and the schools as a timeline on the right.
 */
export default function EducationSection() {
  const ref = useRef<HTMLElement>(null);

  /* Triggers the timed entrance once the section is on screen, and publishes --d (0→1 across the screen) for the parallax drift. */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Plays in from either direction; resets once the section has mostly left, remembering which side it left on.
      if (r.top < vh * 0.6 && r.bottom > vh * 0.45) {
        el.dataset.shown = "true";
      } else if (r.top > vh * 0.9 || r.bottom < vh * 0.2) {
        el.dataset.shown = "false";
        el.dataset.from = r.top < 0 ? "above" : "below";
      }
      if (!reduce) {
        const d = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        el.style.setProperty("--d", String(d));
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section ref={ref} id="education" className="relative flex min-h-[calc(100svh-7.5rem)] flex-col justify-start overflow-hidden pb-16 pt-6 md:pb-20 md:pt-8">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8">
        <div className="edu-head" style={{ "--k": 0 } as React.CSSProperties}>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">{CONTENT.education.title}</h2>
          <p className="mt-1 text-muted">{CONTENT.education.subtitle}</p>
        </div>
      </div>

      <div className="relative mt-3 md:mt-4">
        {/* Word lines behind everything */}
        <div
          aria-hidden
          className="edu-lines pointer-events-none absolute inset-x-0 top-0 flex h-[26rem] flex-col justify-center gap-1 lg:inset-y-0 lg:h-auto"
        >
          {LINES.map((l, i) => (
            <MarqueeLine key={i} {...l} k={i * 0.12} />
          ))}
        </div>

        <div className="relative mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-4 md:px-8 lg:grid-cols-[minmax(300px,480px)_1fr] lg:gap-10">
          <div className="relative mx-auto w-full max-w-[340px] lg:max-w-[min(100%,calc((100svh-16rem)*0.868))]">
            <div aria-hidden className="obl-glow" style={{ "--k": 0.1 } as React.CSSProperties} />
            <div className="obl-wrap" style={{ "--k": 0.25 } as React.CSSProperties}>
              <Oblation />
            </div>
          </div>
          <ol className="relative ml-5 flex flex-col gap-4 border-l border-line md:ml-6">
            {EDUCATION_DATA.map((school, i) => (
              <SchoolEntryCard key={school.id} school={school} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
