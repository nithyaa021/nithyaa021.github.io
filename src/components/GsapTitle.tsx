import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { gsap, SplitText } from "../lib/gsap";
import { cx } from "../lib/cx";

type GsapTitleProps = {
  id?: string;
  text: string;
  className?: string;
  /** Words at or after this index render in the gradient accent. */
  accentFrom?: number;
  /** Distance (in vh) to the viewport top when the reveal starts. */
  start?: string;
  as?: "h1" | "h2" | "h3";
};

/**
 * A display heading revealed word by word from behind a mask using GSAP's
 * SplitText plugin. Falls back to static text under reduced motion.
 */
export function GsapTitle({
  id,
  text,
  className,
  accentFrom,
  start = "top 82%",
  as: Tag = "h2",
}: GsapTitleProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced) return;

      const split = SplitText.create(el, {
        type: "words",
        mask: "words",
        autoSplit: true,
        linesClass: "gsap-line",
        onSplit: (self) => {
          const words = self.words;
          const accentStart = accentFrom ?? words.length - 1;
          words.forEach((word, index) => {
            if (index >= accentStart) {
              word.classList.add("text-gradient", "italic");
            }
          });

          return gsap.from(words, {
            yPercent: 120,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.05,
            scrollTrigger: {
              trigger: el,
              start,
              once: true,
            },
          });
        },
      });

      return () => split.revert();
    },
    { dependencies: [reduced, text, accentFrom, start], scope: ref },
  );

  return (
    <Tag id={id} ref={ref} className={cx(className)}>
      {text}
    </Tag>
  );
}
