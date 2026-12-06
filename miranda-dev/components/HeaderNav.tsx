"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef, useState } from "react";
import {
  ThreeBarsIcon,
  XIcon,
  SearchIcon,
  BookIcon,
  MortarBoardIcon,
  RepoIcon,
  StackIcon,
  BriefcaseIcon,
  TrophyIcon,
  PeopleIcon,
  MoonIcon,
  SunIcon,
  MuteIcon,
  UnmuteIcon,
  MailIcon,
} from "@primer/octicons-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import ThemedImage from "@/components/ThemedImage";
import { useViewerCount } from "@/components/useViewerCount";
import { CONTENT } from "@/lib/content";
import { initSfx, click as sfxClick, key as sfxKey } from "@/lib/sfx";
import { toggleThemeFrom } from "@/lib/themeTransition";

const AVATAR_IMAGES = [
  "/viewers/gh1.jpeg",
  "/viewers/gh2.jpeg",
  "/viewers/gh3.jpeg",
  "/viewers/gh4.jpeg",
  "/viewers/gh5.jpeg",
];

const TABS = [
  { id: "overview", label: "Overview", Icon: BookIcon },
  { id: "education", label: "Education", Icon: MortarBoardIcon },
  { id: "projects", label: "Projects", Icon: RepoIcon, count: CONTENT.projects.items.length },
  { id: "stack", label: "Stack", Icon: StackIcon },
  { id: "experiences", label: "Experience", Icon: BriefcaseIcon },
  { id: "achievements", label: "Achievements", Icon: TrophyIcon },
  { id: "connect", label: "Connect", Icon: PeopleIcon },
] as const;

const SEARCH_ITEMS = [
  ...TABS.map((t) => ({ label: t.label, hint: "Section", href: `#${t.id}` })),
  ...CONTENT.projects.items.map((p) => ({ label: p.name, hint: "Project", href: "#projects" })),
];

const ICON_BUTTON =
  "pressable flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-line text-muted hover:bg-surface-hover hover:text-fg";

function goTo(href: string) {
  if (href === "#overview") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

/* ---------------------------------------------------------------- Search */

function SiteSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = SEARCH_ITEMS.filter((i) =>
    i.label.toLowerCase().includes(query.trim().toLowerCase()),
  ).slice(0, 8);

  /* "/" focuses search, like GitHub */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== "/" || t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const choose = (href: string) => {
    goTo(href);
    setQuery("");
    setOpen(false);
    inputRef.current?.blur();
  };

  return (
    <div className="relative hidden md:block">
      <label className="flex h-8 w-64 cursor-text items-center gap-2 rounded-md border border-line bg-bg px-2 text-sm text-muted focus-within:border-[var(--focus)] lg:w-72">
        <SearchIcon size={16} className="shrink-0" />
        <input
          ref={inputRef}
          value={query}
          role="combobox"
          aria-expanded={open}
          aria-controls="site-search-results"
          aria-label="Search this site"
          placeholder="Type / to search"
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Enter" && results[active]) {
              choose(results[active].href);
            } else if (e.key === "Escape") {
              inputRef.current?.blur();
            }
          }}
          className="min-w-0 flex-1 bg-transparent text-fg outline-none placeholder:text-muted"
        />
        {!query && (
          <kbd className="rounded border border-line px-1.5 font-mono text-[11px] leading-4 text-muted">/</kbd>
        )}
      </label>

      {open && results.length > 0 && (
        <ul
          id="site-search-results"
          role="listbox"
          className="absolute right-0 top-10 z-50 w-full overflow-hidden rounded-md border border-line bg-surface py-1 shadow-[0_8px_24px_rgba(1,4,9,0.35)]"
        >
          {results.map((r, i) => (
            <li key={`${r.hint}-${r.label}`} role="option" aria-selected={i === active}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(r.href)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-1.5 text-left text-sm text-fg ${
                  i === active ? "bg-surface-hover" : ""
                }`}
              >
                <span className="truncate">{r.label}</span>
                <span className="shrink-0 text-xs text-muted">{r.hint}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- Drawer */

function NavDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  const link = "flex items-center gap-3 rounded-md px-2 py-2 text-sm text-fg hover:bg-surface-hover";

  return (
    <div className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`} inert={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-[rgba(1,4,9,0.6)] transition-opacity duration-200 ease-out ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`absolute inset-y-0 left-0 flex w-80 max-w-[85vw] flex-col rounded-r-xl border-r border-line bg-surface p-4 shadow-[8px_0_24px_rgba(1,4,9,0.35)] transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.32, 0.72, 0, 1)" }}
      >
        <div className="flex items-center justify-between">
          <ThemedImage
            light="/logo/joules-logo-light.svg"
            dark="/logo/joules-logo-dark.svg"
            alt="JoulesMiranda logo"
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
          />
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close navigation" className={ICON_BUTTON}>
            <XIcon size={16} />
          </button>
        </div>

        <ul className="mt-4 flex flex-col">
          {TABS.map(({ id, label, Icon }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onClose();
                  goTo(`#${id}`);
                }}
                className={link}
              >
                <Icon size={16} className="text-muted" />
                {label}
              </a>
            </li>
          ))}
        </ul>

        <hr className="my-3 border-line" />

        <ul className="flex flex-col">
          <li>
            <a href="https://github.com/JuliusNoelMiranda18" target="_blank" rel="noreferrer" className={link}>
              <FaGithub size={16} className="text-muted" /> GitHub
            </a>
          </li>
          <li>
            <a href="https://linkedin.com/in/julius-noel-miranda-b96a9832a" target="_blank" rel="noreferrer" className={link}>
              <FaLinkedin size={16} className="text-muted" /> LinkedIn
            </a>
          </li>
          <li>
            <a href="mailto:jvmiranda@up.edu.ph" className={link}>
              <MailIcon size={16} className="text-muted" /> Email
            </a>
          </li>
        </ul>
      </aside>
    </div>
  );
}

/* ---------------------------------------------------------------- Header */

/**
 * GitHub-style sticky header: menu, brand, search, live viewers, theme and sound toggles,
 * and a tab bar that follows the section in view.
 */
export default function HeaderNav() {
  const viewerCount = useViewerCount();
  const [isSoundOn, setIsSoundOn] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("overview");
  const menuRef = useRef<HTMLButtonElement>(null);

  /* Sound: a tick on every click/tap, a keyboard "thock" on every key press */
  useEffect(() => {
    if (!isSoundOn) return;
    const onPointer = () => sfxClick();
    const onKey = (e: KeyboardEvent) => {
      if (!e.repeat) sfxKey(e.key);
    };
    window.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [isSoundOn]);

  const toggleSound = () => {
    if (!isSoundOn) {
      initSfx();
      sfxClick(); // audible confirmation that sound is now on
    }
    setIsSoundOn((on) => !on);
  };

  /* Scroll-spy: the active tab is the last section whose top has passed just under the header */
  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
        setActiveTab("connect");
        return;
      }
      const line = (document.querySelector("header")?.offsetHeight ?? 0) + window.innerHeight * 0.25;
      let current: string = "overview";
      for (const { id } of TABS) {
        const el = document.getElementById(id);
        if (el && id !== "overview" && el.getBoundingClientRect().top <= line) current = id;
      }
      setActiveTab(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const closeDrawer = React.useCallback(() => {
    setDrawerOpen(false);
    menuRef.current?.focus();
  }, []);

  const visibleAvatars = Math.min(viewerCount, AVATAR_IMAGES.length);
  const viewerLabel = `${viewerCount} ${viewerCount === 1 ? "viewer" : "viewers"}`;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-header">
        {/* Top row */}
        <div className="flex h-16 items-center gap-3 px-4 md:px-6">
          <button
            ref={menuRef}
            type="button"
            aria-label="Open navigation"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
            className={ICON_BUTTON}
          >
            <ThreeBarsIcon size={16} />
          </button>

          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              goTo("#overview");
            }}
            className="flex min-w-0 items-center gap-3"
          >
            <ThemedImage
              light="/logo/joules-logo-light.svg"
              dark="/logo/joules-logo-dark.svg"
              alt="JoulesMiranda logo"
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 object-contain"
            />
            <span className="hidden truncate text-base font-semibold sm:block">JoulesMirandaDev</span>
          </a>

          <div className="ml-auto flex items-center gap-2">
            <SiteSearch />

            <span aria-hidden className="mx-1 hidden h-5 w-px bg-line md:block" />

            <div
              role="status"
              aria-label={`${viewerLabel} on the site now`}
              title={`${viewerLabel}: open tabs and browsers`}
              className="flex h-8 items-center gap-2 rounded-md border border-line pl-1.5 pr-2.5 select-none"
            >
              <span className="flex items-center" aria-hidden>
                {AVATAR_IMAGES.slice(0, visibleAvatars).map((src, idx) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 shrink-0 rounded-full border border-[var(--header-bg)] object-cover"
                    style={{ marginLeft: idx === 0 ? 0 : -6 }}
                  />
                ))}
              </span>
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3fb950] opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3fb950]" />
              </span>
              <span className="text-xs font-semibold tabular-nums">
                {viewerCount}
                <span className="hidden sm:inline"> {viewerCount === 1 ? "viewer" : "viewers"}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={(e) => toggleThemeFrom(e.currentTarget)}
              aria-label="Toggle light and dark theme"
              title="Toggle theme"
              className={ICON_BUTTON}
            >
              <SunIcon size={16} className="hidden dark:block" />
              <MoonIcon size={16} className="dark:hidden" />
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={isSoundOn ? "Turn sound effects off" : "Turn sound effects on"}
              aria-pressed={isSoundOn}
              title={isSoundOn ? "Sound on" : "Sound off"}
              className={`${ICON_BUTTON} ${isSoundOn ? "!text-fg" : ""}`}
            >
              {isSoundOn ? <UnmuteIcon size={16} /> : <MuteIcon size={16} />}
            </button>

            <ThemedImage
              light="/profile/profile-red/1-dithered.jpg"
              dark="/profile/1-dithered.jpg"
              alt="Julius Noel Miranda"
              width={32}
              height={32}
              className="ml-1 h-8 w-8 shrink-0 rounded-full border border-line object-cover"
            />
          </div>
        </div>

        {/* Tabs */}
        <nav aria-label="Sections" className="flex items-stretch overflow-x-auto px-2 md:px-4">
          {TABS.map((tab) => {
            const { id, label, Icon } = tab;
            const isActive = activeTab === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? "page" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(`#${id}`);
                }}
                className={`group relative flex h-12 shrink-0 items-center px-1 text-sm whitespace-nowrap text-fg after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full after:bg-tab after:transition-transform after:duration-200 after:ease-out ${
                  isActive ? "font-semibold after:scale-x-100" : "after:scale-x-0"
                }`}
              >
                <span className="flex items-center gap-2 rounded-md px-2 py-1.5 transition-colors duration-150 group-hover:bg-surface-hover">
                  <Icon size={16} className="text-muted" />
                  {label}
                  {"count" in tab && (
                    <span className="rounded-full bg-counter px-1.5 text-xs font-medium tabular-nums">
                      {tab.count}
                    </span>
                  )}
                </span>
              </a>
            );
          })}
        </nav>
      </header>

      <NavDrawer open={drawerOpen} onClose={closeDrawer} />
    </>
  );
}
