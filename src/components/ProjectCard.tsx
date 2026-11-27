import type { Project } from "../content";
import { cx } from "../lib/cx";
import { CountUp } from "./CountUp";
import { ArrowUpRight } from "./Icons";

type ProjectCardProps = {
  project: Project;
  onOpen: () => void;
  className?: string;
};

/**
 * A compact, text-only case-study entry. No artwork plate, no card background
 * and no surrounding box — just type against a hairline rule, so the grid reads
 * as an editorial index rather than a stack of panels.
 */
export function ProjectCard({ project, onOpen, className }: ProjectCardProps) {
  return (
    <article className={cx("group relative", className)}>
      {/* Hairline that warms and thickens on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-line transition-colors duration-500 group-hover:bg-accent group-focus-within:bg-accent"
      />

      <div className="pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <span className="flex items-center gap-2.5">
            {/* A tinted monogram chip, so each project keeps an identity
                without bringing back the geometric artwork. */}
            <span
              aria-hidden="true"
              className="monogram-chip font-display text-[13px] leading-none"
              data-tone={project.tone}
            >
              {project.monogram}
            </span>
            <span className="hand text-[19px] leading-none text-accentstrong">
              {project.number}
            </span>
          </span>
          <span className="mono-label text-[9px] text-muted">
            {project.year}
          </span>
        </div>

        <h3 className="mt-2.5 line-clamp-2 min-h-[2.2em] font-display text-[1.6rem] leading-[1.1]">
          {project.title}
        </h3>

        <p className="mt-1 line-clamp-1 text-[11px] uppercase tracking-[0.14em] text-muted">
          {project.subtitle}
        </p>

        <p className="mt-3 line-clamp-2 min-h-[42.25px] text-[13px] leading-relaxed text-inksoft">
          {project.summary}
        </p>

        {/* Headline numbers: a fixed three-column grid so every card in a row
            keeps exactly the same height no matter how long the labels are. */}
        <dl className="mt-4 grid grid-cols-3 gap-x-3">
          {project.metrics.slice(0, 3).map((metric) => (
            <div key={metric.label}>
              <dd className="font-display text-[17px] leading-none text-accentstrong">
                <CountUp
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </dd>
              <dt className="metric-label mt-1.5 text-muted">
                {metric.label}
              </dt>
            </div>
          ))}
        </dl>

        <ul
          className="mt-4 flex flex-nowrap items-center gap-1.5 overflow-hidden"
          aria-label="Technologies"
        >
          {project.tags.slice(0, 4).map((tag) => (
            <li
              key={tag}
              className="mono-label shrink-0 whitespace-nowrap rounded-full border border-line px-2 py-0.5 text-[8px] tracking-[0.12em] text-muted transition-colors duration-300 group-hover:border-accent/40"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center gap-2 text-[11px] font-medium text-ink">
          <span className="transition-colors duration-300 group-hover:text-accentstrong">
            Read case study
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>

      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open case study: ${project.title}`}
        className="absolute inset-0 z-10 rounded-sm focus-visible:outline-offset-4"
      />
    </article>
  );
}
