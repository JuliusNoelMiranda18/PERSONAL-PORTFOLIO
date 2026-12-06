"use client";
import React, { useState } from "react";
import {
  StarIcon,
  StarFillIcon,
  UnfoldIcon,
  FoldIcon,
  GraphIcon,
  CalendarIcon,
} from "@primer/octicons-react";
import ThemedImage from "@/components/ThemedImage";
import { CONTENT } from "@/lib/content";

interface TimelineItem {
  id: string;
  role: string;
  company: string;
  date: string;
  logo?: { light: string; dark: string };
  logoText?: string;
  bullets: string[];
  tags: { label: string; color: string }[];
  sideType: string;
  sideColor: string;
  sidePeriod: string;
}

const EXPERIENCES_DATA: TimelineItem[] = [
  {
    id: "flyrank",
    role: "AI Backend Engineer",
    company: "Flyrank",
    date: "June 2026 - July 2026",
    logo: { light: "/logo/flyrank_logo.png", dark: "/logo/flyrank_logo_black.png" },
    sideType: "Internship",
    sideColor: "#3572A5",
    sidePeriod: "Jun - Jul 2026",
    bullets: [
      "Engineered high-performance AI backend microservices and intelligent data pipelines for automated search ranking & analytics.",
      "Developed 5 production projects and 1 capstone AI backend system with robust database models and API integrations.",
    ],
    tags: [
      { label: "Python / AI", color: "#3572A5" },
      { label: "5 Projects", color: "#2da44e" },
      { label: "1 Capstone", color: "#8957e5" },
    ],
  },
  {
    id: "horsemen",
    role: "Project Lead & Full Stack",
    company: "The Horsemen",
    date: "May 2026 - Present",
    logoText: "HF",
    sideType: "Hackathon",
    sideColor: "#8957e5",
    sidePeriod: "May 2026 - Pres",
    bullets: [
      "Led the development of 5+ web applications as project lead, contributing as a full-stack on production across industries including research, education, and healthcare.",
      "Architected full-stack solutions using Next.js (TypeScript, Tailwind) and Supabase.",
      "Competed in 5+ hackathons, earning finalist placements and securing wins in several events.",
    ],
    tags: [
      { label: "Next.js", color: "#3178c6" },
      { label: "TypeScript", color: "#3178c6" },
      { label: "Supabase", color: "#3ecf8e" },
      { label: "4+ Hackathons", color: "#e34c26" },
    ],
  },
  {
    id: "gdg",
    role: "Junior Project Manager",
    company: "GDG UP Manila",
    date: "August 2025 - May 2026",
    logo: { light: "/logo/gdg_logo.png", dark: "/logo/gdg_logo_black.png" },
    sideType: "Organization",
    sideColor: "#ea4335",
    sidePeriod: "Aug 2025 - May 2026",
    bullets: [
      "Oversees the end-to-end execution of technical programs, ensuring timely delivery and effective coordination across teams.",
      "Co-organized 2 tech events, Info Session 2026: Beyond the Terminal and Unlocking the Black Box: From Theory to Industry Practice, each attracting 50+ participants.",
      "Hosted Info Session 2026: Beyond the Terminal, leading a two-hour thesis-sharing event.",
    ],
    tags: [
      { label: "Technical Management", color: "#f1e05a" },
      { label: "2 Tech Events", color: "#e34c26" },
      { label: "50+ Participants", color: "#2da44e" },
    ],
  },
];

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

/**
 * Experience timeline (accordion) and education feed.
 */
export default function ExperiencesSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="experiences"
      className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 md:py-24"
    >
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Experience */}
        <div className="lg:col-span-7">
          <div className="reveal">
            <h2 className="text-2xl font-semibold tracking-[-0.02em]">{CONTENT.experience.title}</h2>
            <p className="mt-1 text-muted">{CONTENT.experience.subtitle}</p>
          </div>

          <ol className="relative ml-6 mt-8 flex flex-col gap-3 border-l border-line pl-10">
            {EXPERIENCES_DATA.map((item, index) => {
              const isOpen = openId === item.id;
              const panelId = `exp-${item.id}`;
              return (
                <li
                  key={item.id}
                  className="reveal relative"
                  style={{ "--r": `${index * 7}%` } as React.CSSProperties}
                >
                  {/* Logo sits on the rail */}
                  <span
                    aria-hidden={!item.logo}
                    className="absolute left-[-2.5rem] top-3 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center overflow-hidden rounded-full border-2 border-line-strong bg-surface"
                  >
                    {item.logo ? (
                      <ThemedImage
                        light={item.logo.light}
                        dark={item.logo.dark}
                        alt={item.company}
                        width={48}
                        height={48}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-sm font-extrabold tracking-wider">{item.logoText}</span>
                    )}
                  </span>

                  <div
                    className={`rounded-lg border transition-colors duration-150 ${
                      isOpen ? "border-line bg-surface/60" : "border-transparent"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-x-6 gap-y-0.5 rounded-lg px-3 py-3 text-left hover:bg-surface"
                    >
                      <span className="min-w-0 text-base font-bold text-balance md:text-lg">{item.role}</span>
                      <span className="flex items-center justify-end gap-3 text-sm font-semibold md:text-base">
                        {item.company}
                        <span className="text-muted" aria-hidden>
                          {isOpen ? <FoldIcon size={16} /> : <UnfoldIcon size={16} />}
                        </span>
                      </span>
                      <span className="col-span-2 text-sm font-medium text-muted">{item.date}</span>
                    </button>

                    <div
                      id={panelId}
                      inert={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="flex flex-col gap-4 px-3 pb-4 pt-1 md:flex-row md:justify-between md:gap-6">
                          <ul className="flex min-w-0 flex-1 flex-col gap-2 md:max-w-[62ch]">
                            {item.bullets.map((bullet) => (
                              <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-pretty md:text-base">
                                <span
                                  aria-hidden
                                  className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-line-strong"
                                />
                                {bullet}
                              </li>
                            ))}
                          </ul>

                          <div className="flex shrink-0 items-center gap-2 self-start md:mt-1">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: item.sideColor }}
                            />
                            <span className="text-sm font-semibold">{item.sideType}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Education */}
        <div className="lg:col-span-5">
          <div className="reveal" style={{ "--r": "6%" } as React.CSSProperties}>
            <h2 className="text-2xl font-semibold tracking-[-0.02em]">{CONTENT.education.title}</h2>
            <p className="mt-1 text-muted">{CONTENT.education.subtitle}</p>
          </div>

          <div className="mt-8 flex flex-col divide-y divide-line overflow-hidden rounded-lg border border-line">
            {EDUCATION_DATA.map((school) => (
              <article key={school.id} className="flex flex-col gap-3 p-5">
                <div className="flex items-center gap-2 text-sm font-medium text-muted">
                  <GraphIcon size={16} />
                  <span>{school.level}</span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <ThemedImage
                      light={school.logo.light}
                      dark={school.logo.dark}
                      alt=""
                      width={40}
                      height={40}
                      className="h-10 w-10 shrink-0 rounded-full border border-line-strong object-cover"
                    />
                    <h3 className="truncate text-lg font-bold md:text-xl" title={school.fullName}>
                      {school.name}
                    </h3>
                  </div>
                  <StarButton school={school.name} />
                </div>

                <div className="flex flex-col gap-2 text-sm leading-relaxed text-muted">
                  {school.details.map((block, i) => (
                    <div key={i}>
                      {block.title && <p className="font-bold text-fg">{block.title}</p>}
                      <ul>
                        {block.lines.map((line) => (
                          <li key={line} className="flex gap-2">
                            <span aria-hidden>·</span>
                            {line}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1 text-sm font-semibold text-muted">
                  <span className="flex items-center gap-1.5">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: school.fieldColor }}
                    />
                    {school.field}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CalendarIcon size={14} />
                    {school.years}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
