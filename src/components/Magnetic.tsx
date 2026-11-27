import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { gsap } from "../lib/gsap";
import { cx } from "../lib/cx";

type MagneticProps = {
  children: ReactNode;
  /** Fraction of the pointer offset applied to the element (0.2–0.5 reads well). */
  strength?: number;
  className?: string;
};

/**
 * Pulls its children toward the pointer, then springs back on leave.
 * Uses GSAP quickTo so the motion stays smooth and interruptible.
 */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced) return;

      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });

      const onMove = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const relX = event.clientX - (rect.left + rect.width / 2);
        const relY = event.clientY - (rect.top + rect.height / 2);
        xTo(relX * strength);
        yTo(relY * strength);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      return () => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      };
    },
    { dependencies: [reduced, strength], scope: ref },
  );

  return (
    <span
      ref={ref}
      className={cx("inline-block will-change-transform", className)}
    >
      {children}
    </span>
  );
}
