import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Project } from "../content";
import { EASE } from "../lib/motion";
import { CountUp } from "./CountUp";
import {
  ArrowRight,
  ArrowUpRight,
  Close,
  Github,
} from "./Icons";
import { ProjectVisual } from "./ProjectVisual";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
  onNext: () => void;
  nextTitle: string;
};

const focusableSelector =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({
  project,
  onClose,
  onNext,
  nextTitle,
}: ProjectModalProps) {
  const open = project !== null;
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const slug = project?.slug;

  useEffect(() => {
    if (!open) return;
    previousFocus.current = document.activeElement as HTMLElement | null;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 60);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (open) return;
    previousFocus.current?.focus?.();
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(focusableSelector),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;

      if (!panel.contains(activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !panelRef.current) return;
    panelRef.current.scrollTop = 0;
  }, [open, slug]);

  return createPortal(
    <AnimatePresence>
      {project ? (
        <motion.div
          key="case-study"
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
        >
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-[color:var(--ink)]/25 backdrop-blur-[3px]"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            aria-describedby="case-summary"
            initial={{ opacity: 0, y: 28, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.995 }}
            transition={{ duration: 0.45, ease: EASE }}
            data-lenis-prevent
            className="case-panel relative z-10 max-h-[94svh] w-full max-w-4xl overflow-y-auto rounded-t-[1.5rem] border border-line bg-bg shadow-[0_40px_120px_-40px_rgba(16,32,38,0.6)] sm:max-h-[90svh] sm:rounded-[1.5rem]"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-line bg-bg/95 px-5 py-3.5 backdrop-blur-md md:px-8">
              <p className="mono-label text-[9px] text-muted">
                Case study — {project.number}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors hover:border-linestrong hover:bg-bg2"
              >
                <Close />
              </button>
            </div>

            <div className="p-5 md:p-8">
              <div className="overflow-hidden rounded-xl border border-line">
                <ProjectVisual
                  project={project}
                  alt={`${project.title} preview`}
                  showCaption={false}
                  className="aspect-[16/10] w-full md:aspect-[2/1]"
                />
              </div>

              <div className="mt-7 md:mt-9">
                <p className="mono-label text-[9px] text-accentstrong">
                  {project.subtitle}
                </p>
                <h2
                  id="case-title"
                  className="mt-3 font-display text-[clamp(2.4rem,6vw,3.75rem)] leading-[0.95]"
                >
                  {project.title}
                </h2>
                <p
                  id="case-summary"
                  className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted"
                >
                  {project.summary}
                </p>
                <div className="mono-label mt-5 flex flex-wrap items-center gap-3 text-[9px] text-muted">
                  <span>{project.year}</span>
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                  <span>{project.tags.length} tools</span>
                </div>

                {/* Headline metrics, animated on open */}
                <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-line py-6">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="sr-only">{metric.label}</dt>
                      <dd>
                        <span className="block font-display text-[clamp(2rem,4vw,2.6rem)] leading-none text-accentstrong">
                          <CountUp
                            value={metric.value}
                            prefix={metric.prefix}
                            suffix={metric.suffix}
                            duration={1.3}
                          />
                        </span>
                        <span className="mono-label mt-2.5 block text-[8px] leading-snug text-muted">
                          {metric.label}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-10 border-t border-line pt-8">
                <p className="mono-label text-[9px] text-muted">01 — Problem</p>
                <p className="mt-4 max-w-2xl font-display text-[clamp(1.35rem,2.4vw,1.8rem)] leading-[1.35]">
                  {project.problem}
                </p>
              </div>

              <div className="mt-10 border-t border-line pt-8">
                <p className="mono-label text-[9px] text-muted">
                  02 — What I built
                </p>
                <ul className="mt-5">
                  {project.built.map((item, index) => (
                    <li
                      key={item}
                      className="grid grid-cols-[2rem_1fr] gap-3 border-b border-line py-4 last:border-b-0"
                    >
                      <span
                        aria-hidden="true"
                        className="mono-label pt-1 text-[9px] text-accentstrong"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[15px] leading-relaxed text-inksoft">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 border-t border-line pt-8">
                <p className="mono-label text-[9px] text-muted">03 — Tech</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tool) => (
                    <li
                      key={tool}
                      className="mono-label rounded-full border border-line px-3 py-1.5 text-[9px] tracking-[0.14em] text-inksoft"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 border-t border-line pt-8">
                <p className="mono-label text-[9px] text-muted">04 — Outcome</p>
                <div className="mt-4 rounded-xl border border-line bg-sagesoft p-5 md:p-6">
                  <p className="max-w-2xl font-display text-[clamp(1.25rem,2.2vw,1.55rem)] leading-[1.4]">
                    {project.outcome}
                  </p>
                </div>
              </div>

              {project.githubUrl || project.liveUrl ? (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="btn btn-primary"
                    >
                      View live
                      <ArrowUpRight />
                    </a>
                  ) : null}
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="btn btn-ghost"
                    >
                      GitHub
                      <Github />
                    </a>
                  ) : null}
                </div>
              ) : null}

              <button
                type="button"
                onClick={onNext}
                className="group mt-10 flex w-full items-center justify-between gap-6 border-t border-line pt-6 text-left"
              >
                <span>
                  <span className="mono-label block text-[9px] text-muted">
                    Next project
                  </span>
                  <span className="mt-1.5 block font-display text-2xl transition-colors group-hover:text-accentstrong">
                    {nextTitle}
                  </span>
                </span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-bg">
                  <ArrowRight />
                </span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
