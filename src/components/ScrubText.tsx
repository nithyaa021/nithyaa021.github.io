import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { cx } from "../lib/cx";
import { gsap, SplitText } from "../lib/gsap";

type ScrubTextProps = {
  text: string;
  className?: string;
  /** Renders as this element. Defaults to a paragraph. */
  as?: "p" | "h2" | "h3";
};

/**
 * A statement whose words illuminate one by one as the reader scrolls past —
 * a hallmark of editorial, non-slide-deck sites. Under reduced motion the text
 * simply renders at full opacity.
 */
export function ScrubText({ text, className, as: Tag = "p" }: ScrubTextProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced) return;

      const split = SplitText.create(el, {
        type: "words",
        autoSplit: true,
        onSplit: (self) => {
          return gsap.fromTo(
            self.words,
            { opacity: 0.16 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.4,
              scrollTrigger: {
                trigger: el,
                start: "top 78%",
                end: "bottom 55%",
                scrub: 0.5,
              },
            },
          );
        },
      });

      return () => split.revert();
    },
    { dependencies: [reduced, text], scope: ref },
  );

  return (
    <Tag ref={ref as never} className={cx(className)}>
      {text}
    </Tag>
  );
}
