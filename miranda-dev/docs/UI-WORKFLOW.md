# UI workflow (required for every UI change)

Any task that designs, builds, restyles, animates or reviews UI in this portfolio (components,
sections, layout, typography, color, motion, responsive behavior) **must use these three skills**.
Invoke each with the Skill tool before writing UI code. Do not skip one because the change "looks small".

| Skill | Use it for | When |
| --- | --- | --- |
| `/ui-ux-pro-max` | Layout, hierarchy, typography and font pairing, color/contrast, accessibility, responsive behavior | **First**, before designing or choosing fonts/colors |
| `/impeccable` | Shaping, critiquing, polishing and hardening the interface; keeping the look distinctive, not generic | While building, and again on the finished result |
| `/emil-design-eng` | Interaction and animation details: easing, durations, press/hover states, entrance and scroll motion | Whenever anything moves, transitions or reacts to input |

## Order of work

1. `/ui-ux-pro-max`: decide structure, type and color.
2. Build it with the existing tokens (see below).
3. `/emil-design-eng`: tune motion and interaction.
4. `/impeccable`: final critique and polish pass; fix what it finds.
5. Check light **and** dark theme, mobile width and `prefers-reduced-motion` before calling it done.

## Project rules the skills must respect

- Theme tokens live in `app/globals.css` (`--bg`, `--text`, `--muted`, `--border`, …). Use them; never hard-code colors.
  Light theme is cream + burgundy, dark theme is GitHub dark. Every new element must work in both.
- Fonts: the GitHub system sans stack for all UI text (headings, cards, chips); Geist Pixel Square (`--font-geist-pixel-square`) only for the Education marquee words.
- Motion: use `--ease-out` / `--ease-in-out`, animate `transform`/`opacity` (and `translate`/`scale`), and honor
  `prefers-reduced-motion` (see how `.reveal` and the Education section do it).
- Tunable values go in a labelled CSS variable block (example: `--edu-speed`, `--edu-stagger`, `--edu-card-opacity` on `#education`).
- Next.js here has breaking changes: read the relevant guide in `node_modules/next/dist/docs/` before using Next APIs (see AGENTS.md).
