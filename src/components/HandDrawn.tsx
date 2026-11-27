import { motion, useReducedMotion } from "framer-motion";
import { cx } from "../lib/cx";

/**
 * Hand-drawn gestures. These are the small human marks — swashes, circles,
 * arrows — that stop a page from reading like a slide deck. Each one draws
 * itself in when it scrolls into view, and stays put when it is done.
 */

type GestureProps = {
  className?: string;
  /** Stroke width in the SVG's own coordinate space. */
  weight?: number;
};

/** A loose underline swash that sits beneath a heading. */
export function Swash({ className, weight = 2.5 }: GestureProps) {
  const reduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 200 12"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cx("block overflow-visible", className)}
    >
      <motion.path
        d="M2 8.2C24 3.4 42 10.2 66 6.1C90 2 108 10.4 132 6.3C152 2.9 176 3.6 198 7.4"
        stroke="currentColor"
        strokeWidth={weight}
        strokeLinecap="round"
        initial={reduced ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0.9 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
    </svg>
  );
}

/** A hand-drawn loop, used to circle a word or number. */
export function CircleScribble({ className, weight = 2 }: GestureProps) {
  const reduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 120 60"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cx("pointer-events-none absolute overflow-visible", className)}
    >
      <motion.path
        d="M62 5C30 3 4 14 3 31c-1 18 30 26 58 24 27-2 56-10 55-26C115 13 88 4 58 6"
        stroke="currentColor"
        strokeWidth={weight}
        strokeLinecap="round"
        initial={reduced ? { pathLength: 1, opacity: 0.8 } : { pathLength: 0, opacity: 0.8 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />
    </svg>
  );
}

/** A highlighter stroke that sits behind a phrase. */
export function Marker({ className }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <motion.span
      aria-hidden="true"
      className={cx(
        "absolute -inset-x-[0.14em] bottom-[0.06em] -z-10 h-[0.42em] origin-left rounded-[2px]",
        className,
      )}
      initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotate: "-0.8deg" }}
    />
  );
}
