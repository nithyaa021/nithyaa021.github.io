import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  /** Minimum digit count, zero-padded (e.g. pad: 2 renders 6 as "06"). */
  pad?: number;
  duration?: number;
  className?: string;
};

/**
 * Counts from 0 to `value` the first time it scrolls into view.
 * Falls back to the final number when the user prefers reduced motion.
 */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  pad,
  duration = 1.6,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? value : 0);

  useEffect(() => {
    if (!inView) return;

    if (reduced) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, value, duration, reduced]);

  const text =
    pad !== undefined ? String(display).padStart(pad, "0") : String(display);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {text}
      {suffix}
    </span>
  );
}
