import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useCallback, type PointerEvent } from "react";

type TiltOptions = {
  /** Maximum rotation in degrees. */
  max?: number;
  /** Perspective in pixels — smaller feels more dramatic. */
  perspective?: number;
};

/**
 * Returns a ref-free pointer handler and spring-driven rotate values that
 * give an element a subtle 3D tilt. Disabled when reduced motion is preferred.
 */
export function useTilt({ max = 6, perspective = 1000 }: TiltOptions = {}) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), {
    stiffness: 220,
    damping: 22,
    mass: 0.6,
  });
  const rotateY = useSpring(useMotionValue(0), {
    stiffness: 220,
    damping: 22,
    mass: 0.6,
  });

  const onPointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (reduced) return;
      const rect = event.currentTarget.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      rotateY.set(px * max * 2);
      rotateX.set(-py * max * 2);
    },
    [reduced, max, rotateX, rotateY],
  );

  const onPointerLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
  }, [rotateX, rotateY]);

  return {
    onPointerMove,
    onPointerLeave,
    style: reduced
      ? undefined
      : {
          rotateX,
          rotateY,
          transformPerspective: perspective,
          transformStyle: "preserve-3d" as const,
        },
  };
}
