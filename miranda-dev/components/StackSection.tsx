"use client";
import React, { useState } from "react";
import { CheckIcon, ChevronDownIcon, ArrowRightIcon } from "@primer/octicons-react";
import { CONTENT } from "@/lib/content";


/** Language share across the projects, like GitHub's repository "Languages" bar. */
function languageBreakdown() {
  const counts = new Map<string, { color: string; n: number }>();
  const known = CONTENT.projects.items.filter((p) => !p.language.startsWith("["));
  for (const p of known) {
    const cur = counts.get(p.language) ?? { color: p.languageColor, n: 0 };
    counts.set(p.language, { ...cur, n: cur.n + 1 });
  }
  const total = known.length;
  return [...counts.entries()]
    .map(([name, { color, n }]) => ({ name, color, pct: (n / total) * 100 }))
    .sort((a, b) => b.pct - a.pct);
}

/**
 * Tech stack (languages bar + grouped tools) and expertise accordion.
 */
export default function StackSection() {
  const { stack, expertise } = CONTENT;
  const langs = languageBreakdown();
  const [openId, setOpenId] = useState<string | null>(expertise.items[0].id);

  return (
    <section id="stack" className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 md:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Stack */}
        <div className="lg:col-span-5">
          <div className="reveal">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-balance">{stack.title}</h2>
            <p className="mt-1 text-muted">{stack.subtitle}</p>
          </div>

          <div className="reveal mt-8" style={{ "--r": "4%" } as React.CSSProperties}>
            <h3 className="text-sm font-semibold">Project languages</h3>
            <div className="mt-2 flex h-2 gap-0.5 overflow-hidden rounded-full" aria-hidden>
              {langs.map((l) => (
                <span key={l.name} style={{ width: `${l.pct}%`, backgroundColor: l.color }} className="h-full" />
              ))}
            </div>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
              {langs.map((l) => (
                <li key={l.name} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: l.color }} />
                  <span className="font-semibold">{l.name}</span>
                  <span className="text-muted tabular-nums">{l.pct.toFixed(1)}%</span>
                </li>
              ))}
            </ul>
          </div>

          <dl className="mt-8 flex flex-col divide-y divide-line overflow-hidden rounded-lg border border-line">
            {stack.groups.map((g, i) => (
              <div
                key={g.name}
                className="reveal flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-baseline sm:gap-4 lg:flex-col lg:gap-2 xl:flex-row xl:gap-4"
                style={{ "--r": `${i * 4}%` } as React.CSSProperties}
              >
                <dt className="w-32 shrink-0 text-sm font-semibold text-muted">{g.name}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {g.items.map((item) => (
                    <span key={item} className="rounded-md border border-line bg-surface px-2 py-0.5 text-[13px]">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Expertise */}
        <div className="lg:col-span-7">
          <div className="reveal" style={{ "--r": "6%" } as React.CSSProperties}>
            <h2 className="text-2xl font-semibold tracking-[-0.02em]">{expertise.title}</h2>
            <p className="mt-1 text-muted">{expertise.subtitle}</p>
          </div>

          <ul className="mt-8 flex flex-col divide-y divide-line overflow-hidden rounded-lg border border-line">
            {expertise.items.map((item, i) => {
              const open = openId === item.id;
              const panelId = `expertise-${item.id}`;
              return (
                <li key={item.id} className="reveal" style={{ "--r": `${i * 6}%` } as React.CSSProperties}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : item.id)}
                    className="flex w-full cursor-pointer items-center gap-4 px-4 py-4 text-left hover:bg-surface sm:px-5"
                  >
                    <span className="flex-1 text-lg font-semibold">{item.title}</span>
                    <span className="hidden text-xs text-muted md:block">{item.tags.join(" · ")}</span>
                    <ChevronDownIcon
                      size={16}
                      className={`shrink-0 text-muted transition-transform duration-200 ease-out ${open ? "rotate-180" : ""}`}
                    />
                  </button>

                  <div
                    id={panelId}
                    inert={!open}
                    className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out motion-reduce:transition-none ${
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-5 px-4 pb-5 sm:px-5 md:grid-cols-[1fr_auto]">
                        <div>
                          <p className="max-w-[60ch] leading-relaxed text-pretty">{item.description}</p>
                          <h4 className="mt-4 text-xs font-semibold text-muted">Core deliverables</h4>
                          <ul className="mt-2 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
                            {item.deliverables.map((d) => (
                              <li key={d} className="flex items-center gap-2">
                                <CheckIcon size={14} className="shrink-0 text-muted" />
                                {d}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <a
                          href={item.proof.href}
                          className="pressable flex h-fit items-center gap-3 self-start rounded-md border border-line bg-surface px-3 py-2.5 text-sm hover:border-line-strong hover:bg-surface-hover"
                        >
                          <span className="flex flex-col">
                            <span className="text-xs text-muted">Featured proof</span>
                            <span className="font-semibold">{item.proof.label}</span>
                          </span>
                          <ArrowRightIcon size={16} className="text-muted" />
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
