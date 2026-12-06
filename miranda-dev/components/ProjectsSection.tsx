"use client";
import React, { useState } from "react";
import { RepoIcon, PersonIcon, CalendarIcon } from "@primer/octicons-react";
import { CONTENT } from "@/lib/content";

type Filter = (typeof CONTENT.projects.filters)[number];

/**
 * Featured projects as GitHub repository cards, with a segmented filter.
 */
export default function ProjectsSection() {
  const { title, subtitle, filters, items } = CONTENT.projects;
  const [filter, setFilter] = useState<Filter>("All");

  const visible = items.filter(
    (p) => filter === "All" || (p.category as readonly string[]).includes(filter),
  );
  const countFor = (f: Filter) =>
    f === "All" ? items.length : items.filter((p) => (p.category as readonly string[]).includes(f)).length;

  return (
    <section id="projects" className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 md:py-24">
      <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h2>
          <p className="mt-1 text-muted">{subtitle}</p>
        </div>

        {/* GitHub segmented control */}
        <div
          role="tablist"
          aria-label="Filter projects"
          className="inline-flex w-fit rounded-md border border-line bg-surface p-0.5"
        >
          {filters.map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f)}
                className={`pressable flex cursor-pointer items-center gap-1.5 rounded-[5px] px-3 py-1 text-sm ${
                  active
                    ? "border border-line bg-bg font-semibold shadow-sm"
                    : "border border-transparent text-muted hover:text-fg"
                }`}
              >
                {f}
                <span className="rounded-full bg-line/60 px-1.5 text-xs tabular-nums">{countFor(f)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((repo, index) => (
          <li
            key={repo.id}
            style={{ "--r": `${(index % 3) * 8}%` } as React.CSSProperties}
            className="reveal group relative flex min-h-48 flex-col rounded-lg border border-line bg-surface p-4 transition-[border-color,background-color] duration-150 hover:border-line-strong hover:bg-surface-hover"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <RepoIcon size={16} className="shrink-0 text-muted" />
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  title={repo.name}
                  className="truncate text-sm font-semibold text-link underline-offset-4 after:absolute after:inset-0 after:rounded-lg group-hover:underline"
                >
                  {repo.name}
                </a>
              </div>
              <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-xs text-muted">
                Public
              </span>
            </div>

            <p className="mt-2.5 line-clamp-3 text-[13px] leading-relaxed text-muted">
              {repo.description}
            </p>

            <ul className="mt-3 flex flex-wrap gap-1.5">
              {repo.topics.map((t) => (
                <li key={t} className="topic">
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-4 text-xs text-muted">
              <span className="flex items-center gap-1.5">
                <span
                  className="inline-block h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: repo.languageColor }}
                />
                {repo.language}
              </span>
              <span className="flex items-center gap-1">
                <PersonIcon size={14} />
                {repo.role}
              </span>
              <span className="flex items-center gap-1">
                <CalendarIcon size={14} />
                {repo.year}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
