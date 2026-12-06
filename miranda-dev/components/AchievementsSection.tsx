import React from "react";
import {
  BriefcaseIcon,
  CalendarIcon,
  TrophyIcon,
  MortarBoardIcon,
  VerifiedIcon,
  CommentDiscussionIcon,
} from "@primer/octicons-react";
import { CONTENT } from "@/lib/content";

const KIND_ICON = {
  work: BriefcaseIcon,
  event: CalendarIcon,
  award: TrophyIcon,
  education: MortarBoardIcon,
} as const;

/**
 * Events & milestones as a GitHub "contribution activity" feed, then credentials and
 * testimonials (rendered as GitHub comments).
 */
export default function AchievementsSection() {
  const { title, subtitle, activity, credentials, testimonials } = CONTENT.achievements;

  return (
    <section id="achievements" className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 md:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Activity feed */}
        <div className="lg:col-span-7">
          <div className="reveal">
            <h2 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h2>
            <p className="mt-1 text-muted">{subtitle}</p>
          </div>

          <div className="mt-8 flex flex-col gap-8">
            {activity.map((group) => (
              <div key={group.year}>
                <h3 className="reveal flex items-center gap-3 text-sm font-semibold">
                  {group.year}
                  <span className="h-px flex-1 bg-line" />
                </h3>
                <ol className="relative mt-3 ml-4 border-l border-line">
                  {group.entries.map((entry, i) => {
                    const Icon = KIND_ICON[entry.kind];
                    return (
                      <li
                        key={entry.title}
                        className="reveal relative pb-5 pl-8 last:pb-0"
                        style={{ "--r": `${i * 5}%` } as React.CSSProperties}
                      >
                        <span className="absolute -left-4 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface text-muted">
                          <Icon size={16} />
                        </span>
                        <p className="pt-1 font-semibold leading-snug text-pretty">{entry.title}</p>
                        <p className="mt-0.5 text-sm text-muted text-pretty">{entry.detail}</p>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-12 lg:col-span-5">
          {/* Credentials */}
          <div>
            <div className="reveal">
              <h2 className="text-2xl font-semibold tracking-[-0.02em]">{credentials.title}</h2>
              <p className="mt-1 text-muted">{credentials.subtitle}</p>
            </div>
            <ul className="mt-6 flex flex-col divide-y divide-line overflow-hidden rounded-lg border border-line">
              {credentials.items.map((c, i) => (
                <li
                  key={i}
                  className="reveal flex items-center gap-3 px-4 py-3"
                  style={{ "--r": `${i * 5}%` } as React.CSSProperties}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-muted">
                    <VerifiedIcon size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{c.title}</p>
                    <p className="text-sm text-muted">
                      {c.issuer} · {c.date}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Testimonials as GitHub comments */}
          <div>
            <div className="reveal">
              <h2 className="text-2xl font-semibold tracking-[-0.02em]">{testimonials.title}</h2>
              <p className="mt-1 text-muted">{testimonials.subtitle}</p>
            </div>
            <ul className="mt-6 flex flex-col gap-4">
              {testimonials.items.map((t, i) => (
                <li
                  key={i}
                  className="reveal overflow-hidden rounded-lg border border-line"
                  style={{ "--r": `${i * 6}%` } as React.CSSProperties}
                >
                  <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-2 text-sm">
                    <CommentDiscussionIcon size={16} className="text-muted" />
                    <span className="font-semibold">{t.name}</span>
                    <span className="truncate text-muted">{t.role}</span>
                  </div>
                  <blockquote className="px-4 py-3 leading-relaxed text-pretty">{t.quote}</blockquote>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
