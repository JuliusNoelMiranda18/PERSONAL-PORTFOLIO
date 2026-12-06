"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  SmileyIcon,
  PeopleIcon,
  MailIcon,
  PencilIcon,
} from "@primer/octicons-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const DARK_DITHER_FRAMES = Array.from({ length: 14 }, (_, i) => `/profile/${i + 1}-dithered.jpg`);
const RED_DITHER_FRAMES = Array.from({ length: 13 }, (_, i) => `/profile/profile-red/${i + 1}-dithered.jpg`);

/** Stagger order for the `.enter` load animation (see globals.css). */
const at = (i: number) => ({ "--i": i }) as React.CSSProperties;

/**
 * Overview panel displaying user profile details, bio, GitHub-style README container, and summary metrics.
 */
export default function OverviewPanel() {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isDark, setIsDark] = useState(true);
  const animIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const checkDark = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    checkDark();

    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    [...DARK_DITHER_FRAMES, ...RED_DITHER_FRAMES].forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    return () => observer.disconnect();
  }, []);

  const activeFrames = isDark ? DARK_DITHER_FRAMES : RED_DITHER_FRAMES;

  const handleMouseEnter = () => {
    // Song clip: drop the file at public/audio/needy-chorus.mp3 (missing file fails silently)
    if (!audioRef.current) {
      audioRef.current = new Audio("/audio/needy-chorus.mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0.7;
    }
    audioRef.current.currentTime = 0;
    audioRef.current.play().catch(() => {});
    if (animIntervalRef.current) clearInterval(animIntervalRef.current);
    animIntervalRef.current = setInterval(() => {
      setCurrentFrame((prev) => (prev + 1) % activeFrames.length);
    }, 250);
  };

  const handleMouseLeave = () => {
    audioRef.current?.pause();
    if (animIntervalRef.current) {
      clearInterval(animIntervalRef.current);
      animIntervalRef.current = null;
    }
    setCurrentFrame(0);
  };

  return (
    <div
      id="overview"
      className="max-w-[1280px] mx-auto px-4 md:px-8 py-16"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="flex flex-col md:flex-row gap-8 items-stretch">
        <div className="w-full md:w-[296px] shrink-0 flex flex-col justify-between">
          <div>
            <div
              className="enter-pop relative cursor-pointer select-none"
              style={{ width: "100%", aspectRatio: "1 / 1", padding: 14 }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div
                aria-hidden
                className="hover-ring absolute inset-0 rounded-full"
                style={{ border: "2px dashed var(--muted)" }}
              />
              <span
                className="hover-me absolute left-1/2 -translate-x-1/2 font-mono text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap"
                style={{
                  top: -4,
                  backgroundColor: "var(--surface)",
                  color: "var(--text)",
                  border: "1px solid var(--border)",
                }}
              >
                hover me ♪
              </span>
              <div
                className="w-full h-full rounded-full flex items-center justify-center overflow-hidden"
                style={{
                  backgroundColor: "var(--surface)",
                  border: "2px solid var(--border)",
                  boxSizing: "border-box",
                }}
              >
                <img
                  src={activeFrames[currentFrame]}
                  alt="Julius Noel Miranda"
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                type="button"
                aria-label="Set status"
                className="absolute flex items-center justify-center rounded-full cursor-pointer"
                style={{
                  width: 36,
                  height: 36,
                  bottom: "4%",
                  right: "4%",
                  backgroundColor: "var(--surface)",
                  border: "2px solid var(--bg)",
                  boxShadow: "0 0 0 1px var(--border)",
                }}
              >
                <SmileyIcon size={18} fill="var(--muted)" />
              </button>
            </div>

            <div className="enter mt-4" style={at(1)}>
              <h1
                className="font-semibold leading-tight"
                style={{ fontSize: 26, color: "var(--text)" }}
              >
                Julius Noel Miranda
              </h1>
              <p
                className="font-light leading-snug"
                style={{ fontSize: 20, color: "var(--muted)" }}
              >
                AI Backend Engineer Intern
              </p>
            </div>

            <div className="enter mt-4" style={at(2)}>
              <a
                href="/resume.pdf"
                download
                className="block w-full font-medium py-[5px] px-4 rounded-md border text-center text-sm cursor-pointer"
                style={{
                  color: "var(--button-text)",
                  backgroundColor: "var(--button-bg)",
                  borderColor: "var(--border)",
                }}
              >
                Download resume
              </a>
            </div>

            <div
              className="enter mt-4 flex items-center gap-2 text-sm"
              style={{ color: "var(--muted)", ...at(3) }}
            >
              <PeopleIcon size={16} fill="var(--muted)" />
              <span>
                <span className="font-semibold" style={{ color: "var(--text)" }}>
                  3
                </span>{" "}
                followers ·{" "}
                <span className="font-semibold" style={{ color: "var(--text)" }}>
                  1
                </span>{" "}
                following
              </span>
            </div>

            <div className="enter my-4" style={{ borderTop: "1px solid var(--border)", ...at(4) }} />

            <div className="enter flex flex-col gap-2 text-sm" style={{ color: "var(--text)", ...at(5) }}>
              <div className="flex items-center gap-2.5">
                <FaGithub size={16} className="shrink-0" style={{ color: "var(--muted)" }} />
                <a
                  href="https://github.com/JuliusNoelMiranda18"
                  target="_blank"
                  rel="noreferrer"
                  className="truncate"
                  style={{ color: "var(--text)" }}
                >
                  JuliusNoelMiranda18
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <MailIcon size={16} fill="var(--muted)" className="shrink-0" />
                <a
                  href="mailto:jvmiranda@up.edu.ph"
                  className="truncate"
                  style={{ color: "var(--text)" }}
                >
                  jvmiranda@up.edu.ph
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <FaLinkedin size={16} className="shrink-0" style={{ color: "var(--muted)" }} />
                <a
                  href="https://linkedin.com/in/julius-noel-miranda-b96a9832a"
                  target="_blank"
                  rel="noreferrer"
                  className="truncate"
                  style={{ color: "var(--text)" }}
                >
                  in/julius-noel-miranda-b96a9832a
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full flex flex-col">
          <div className="enter rounded-md overflow-hidden flex-1 flex flex-col justify-between" style={{ border: "1px solid var(--border)", ...at(1) }}>
            <div>
              <div
                className="flex items-center justify-between px-4 py-3"
                style={{ backgroundColor: "var(--surface)", borderBottom: "1px solid var(--border)" }}
              >
                <span className="font-mono text-xs font-medium" style={{ color: "var(--text)" }}>
                  JuliusNoelMiranda18 / README.md
                </span>
                <button
                  type="button"
                  aria-label="Edit README"
                  className="cursor-pointer"
                  style={{ color: "var(--muted)" }}
                >
                  <PencilIcon size={16} fill="var(--muted)" />
                </button>
              </div>

              <div
                className="px-6 pt-10 pb-6"
                style={{ backgroundColor: "var(--bg)" }}
              >
                <h2
                  className="enter"
                  style={{
                    ...at(3),
                    fontSize: 50,
                    fontWeight: 700,
                    color: "var(--text)",
                    marginBottom: 10,
                    marginTop: 0,
                  }}
                >
                  Hi, I&apos;m Joules
                </h2>

                <p
                  className="enter"
                  style={{
                    ...at(4),
                    fontSize: 23,
                    lineHeight: 1.6,
                    color: "var(--text)",
                    marginTop: 0,
                    marginBottom: 20,
                    textAlign: "justify",
                  }}
                >
                  Engineering AI-driven, data-backed solutions where efficiency meets
                  robust architecture. Stats-obsessed, relentless in hackathons, and
                  unafraid to push where AI can go.
                </p>

                <p
                  className="enter"
                  style={{
                    ...at(5),
                    fontSize: 22,
                    fontStyle: "italic",
                    color: "var(--muted)",
                    marginTop: 20,
                    marginBottom: 36,
                  }}
                >
                  &ldquo;Joules, always have the capacity to do work.
                  <br />
                  Low p-value, high power.&rdquo;
                </p>
              </div>
            </div>

            <div className="px-6 pb-10" style={{ backgroundColor: "var(--bg)" }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  overflow: "hidden",
                }}
              >
                {[
                  { value: "2yrs+", label: "EXPERIENCE" },
                  { value: "5x", label: "HACKATHONS" },
                  { value: "10+", label: "PROJECTS" },
                ].map((stat, idx) => (
                  <div
                    key={stat.label}
                    className="enter"
                    style={{
                      ...at(6 + idx),
                      padding: "24px 28px",
                      borderRight:
                        idx < 2 ? "1px solid var(--border)" : undefined,
                      backgroundColor: "var(--surface)",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 26,
                        fontWeight: 700,
                        color: "var(--text)",
                        marginBottom: 15,
                      }}
                    >
                      {stat.value}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        letterSpacing: "0.08em",
                        color: "var(--muted)",
                        fontWeight: 600,
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
