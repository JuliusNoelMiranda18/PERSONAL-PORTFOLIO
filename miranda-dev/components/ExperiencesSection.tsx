"use client";
import React, { useState } from "react";
import { UnfoldIcon, FoldIcon } from "@primer/octicons-react";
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


/**
 * Experience timeline (accordion).
 */
export default function ExperiencesSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="experiences"
      className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 md:py-24"
    >
      <div>
        {/* Experience */}
        <div className="max-w-[900px]">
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

      </div>
    </section>
  );
}
