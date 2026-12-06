import { MailIcon } from "@primer/octicons-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { CONTENT } from "@/lib/content";

/**
 * Closing contact block: the last tab, and where a visitor goes after reading everything else.
 */
export default function ConnectSection() {
  return (
    <section
      id="connect"
      className="mx-auto max-w-[1280px] border-t border-line px-4 py-20 md:px-8 md:py-32"
    >
      <div className="reveal">
        <h2 className="text-[clamp(2.5rem,9vw,6rem)] font-bold leading-none tracking-[-0.03em]">
          {CONTENT.connect.title}
        </h2>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted text-pretty">
          {CONTENT.connect.body}
        </p>
        <p className="mt-4 flex items-center gap-2 text-sm font-semibold">
          <span aria-hidden className="h-2 w-2 rounded-full bg-[#3fb950]" />
          {CONTENT.connect.availability}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="mailto:jvmiranda@up.edu.ph" className="btn pressable">
            <MailIcon size={16} />
            jvmiranda@up.edu.ph
          </a>
          <a
            href="https://github.com/JuliusNoelMiranda18"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary pressable"
          >
            <FaGithub size={16} />
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/julius-noel-miranda-b96a9832a"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary pressable"
          >
            <FaLinkedin size={16} />
            LinkedIn
          </a>
        </div>
      </div>

      <p className="mt-20 text-xs text-muted">© {new Date().getFullYear()} Julius Noel Miranda</p>
    </section>
  );
}
