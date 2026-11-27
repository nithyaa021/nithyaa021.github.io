import type { ReactNode } from "react";
import type { Project, ProjectMotif } from "../content";
import { cx } from "../lib/cx";

const toneClasses: Record<Project["tone"], string> = {
  teal: "tone-teal",
  indigo: "tone-indigo",
  sky: "tone-sky",
  sage: "tone-sage",
  sand: "tone-sand",
  plum: "tone-plum",
};

/** Hand-drawn diagram per project — dashed lines march and dots breathe on hover. */
const motifArtwork: Record<ProjectMotif, ReactNode> = {
  /** GIS map: contour lines, parcel polygons and a route between points. */
  map: (
    <>
      <path
        d="M-20 60c60 10 110-30 170-18s120 46 170 30 80-40 90-40"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="2 6"
        className="motif-march"
      />
      <path
        d="M-20 110c70 14 120-26 190-14s110 40 180 26"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="2 6"
        className="motif-march"
        style={{ animationDelay: "-0.8s" }}
      />
      <path
        d="M-20 210c60 16 140-20 210-6s120 30 210 12"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="2 6"
        className="motif-march"
        style={{ animationDelay: "-1.6s" }}
      />
      <path
        d="M60 90 150 60l90 24 30 70-84 44-96-30z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M150 60l14-46 96 10 22 62-20 22z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M240 84l84-20 40 52-52 46z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M24 250c70-44 130 40 190-12s90-60 150-36"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="24" cy="250" r="5" fill="currentColor" className="motif-pulse" />
      <circle cx="150" cy="204" r="5" fill="currentColor" className="motif-pulse" style={{ animationDelay: "-1s" }} />
      <circle cx="244" cy="150" r="5" fill="currentColor" className="motif-pulse" style={{ animationDelay: "-2s" }} />
    </>
  ),
  /** Crowd analytics: occupancy grid with a monitored zone polygon. */
  crowd: (
    <>
      {Array.from({ length: 6 }).map((_, row) =>
        Array.from({ length: 9 }).map((__, col) => (
          <circle
            key={`${row}-${col}`}
            cx={28 + col * 44}
            cy={34 + row * 44}
            r="2.6"
            fill="currentColor"
            opacity={0.35 + (0.65 * ((row * 9 + col) % 3)) / 2}
            className="motif-pulse"
            style={{ animationDelay: `${-((row * 9 + col) % 7) * 0.45}s` }}
          />
        )),
      )}
      <path
        d="M70 70 200 40l130 60-40 130-160-30z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeDasharray="10 6"
        className="motif-march"
      />
      <path
        d="M70 70 340 130"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="3 5"
        className="motif-march"
      />
      <path
        d="M200 40 290 230"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="3 5"
        className="motif-march"
        style={{ animationDelay: "-1.2s" }}
      />
      <path
        d="M110 170c40-22 90 20 150-10"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="110" cy="170" r="6" fill="currentColor" className="motif-pulse" />
      <circle cx="260" cy="160" r="6" fill="currentColor" className="motif-pulse" style={{ animationDelay: "-1.6s" }} />
    </>
  ),
  /** CivicLens: detection frame scanning a complaint report. */
  lens: (
    <>
      <path
        d="M60 40h44M60 40v44M340 40h-44M340 40v44M60 260h44M60 260v-44M340 260h-44M340 260v-44"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="130"
        y="90"
        width="140"
        height="120"
        rx="10"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="6 5"
        className="motif-march"
      />
      <path
        d="M155 125h90M155 150h70M155 175h82"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="286" cy="196" r="34" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M310 220l30 30"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </>
  ),
  /** LifePilot: document fields plus a calendar with a checked task. */
  doc: (
    <>
      <path
        d="M120 34h110l52 52v180H120z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path d="M230 34v52h52" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M145 110h84M145 138h110M145 166h64"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="8 4"
        className="motif-march"
      />
      <rect
        x="232"
        y="176"
        width="104"
        height="88"
        rx="8"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M232 202h104" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="m258 236 12 12 22-26"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="145" cy="232" r="5" fill="currentColor" className="motif-pulse" />
      <path d="M145 232h44" stroke="currentColor" strokeWidth="1.4" />
    </>
  ),
  /** ScoutX: pitch markings and a scout-to-player trajectory. */
  play: (
    <>
      <ellipse
        cx="200"
        cy="170"
        rx="150"
        ry="88"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M50 170h300"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="4 6"
        className="motif-march"
      />
      <circle
        cx="200"
        cy="170"
        r="36"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeDasharray="3 6"
        className="motif-march"
      />
      <path
        d="M80 240c40-60 110-90 240-130"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="80" cy="240" r="6" fill="currentColor" className="motif-pulse" />
      <circle cx="320" cy="110" r="6" fill="currentColor" className="motif-pulse" style={{ animationDelay: "-1.6s" }} />
      <path
        d="M296 84l24 26 8-34"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </>
  ),
  /** SPENCER: QR verification patch and a dispensed capsule. */
  med: (
    <>
      <rect
        x="60"
        y="60"
        width="120"
        height="120"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect x="80" y="80" width="34" height="34" fill="currentColor" />
      <rect x="130" y="80" width="16" height="16" fill="currentColor" />
      <rect x="80" y="130" width="16" height="16" fill="currentColor" />
      <rect x="118" y="132" width="30" height="30" fill="currentColor" />
      <path
        d="M80 200h100M80 224h70"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeDasharray="8 4"
        className="motif-march"
      />
      <rect
        x="236"
        y="118"
        width="110"
        height="56"
        rx="28"
        stroke="currentColor"
        strokeWidth="1.5"
        transform="rotate(-24 291 146)"
      />
      <path d="M262 160l58-46" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="330" cy="222" r="5" fill="currentColor" className="motif-pulse" />
      <path d="M330 222h-40" stroke="currentColor" strokeWidth="1.4" />
    </>
  ),
};

type ProjectVisualProps = {
  project: Project;
  className?: string;
  alt?: string;
  showCaption?: boolean;
};

export function ProjectVisual({
  project,
  className,
  alt = "",
  showCaption = true,
}: ProjectVisualProps) {
  if (project.screenshot) {
    return (
      <div className={cx("relative overflow-hidden bg-bg2", className)}>
        <img
          src={project.screenshot}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={cx(
        "relative overflow-hidden",
        toneClasses[project.tone],
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 42%, rgba(0,0,0,0.05) 100%)",
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="motif-svg absolute inset-0 h-full w-full opacity-[0.32]"
      >
        {motifArtwork[project.motif]}
      </svg>

      <div className="relative flex h-full flex-col justify-between p-5 md:p-7">
        <div className="mono-label flex items-center justify-between text-[9px] opacity-75">
          <span>Case study / {project.number}</span>
          <span>{project.year}</span>
        </div>

        <div className="flex items-end justify-between gap-4">
          <span className="font-display text-[clamp(3.4rem,9vw,7rem)] font-medium italic leading-[0.8] tracking-[-0.04em]">
            {project.monogram}
          </span>
          <span className="mono-label mb-1 hidden text-right text-[8px] leading-relaxed opacity-65 sm:block">
            {project.title}
          </span>
        </div>

        {showCaption ? (
          <div className="mono-label flex items-center gap-2 text-[8px] opacity-70">
            <span className="h-px w-6 bg-current" aria-hidden="true" />
            {project.subtitle}
          </div>
        ) : (
          <span
            aria-hidden="true"
            className="block h-px w-full bg-current opacity-25"
          />
        )}
      </div>
    </div>
  );
}
