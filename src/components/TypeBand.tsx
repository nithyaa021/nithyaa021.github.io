import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { cx } from "../lib/cx";
import { gsap } from "../lib/gsap";

type TypeBandProps = {
  words: string[];
  className?: string;
};

/**
 * A full-bleed ribbon of oversized type that slides sideways as the page
 * scrolls — the kind of editorial flourish that reads as a designed site
 * rather than stacked slides.
 */
export function TypeBand({ words, className }: TypeBandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced) return;
      const track = el.querySelector("[data-track]");
      if (!track) return;

      gsap.fromTo(
        track,
        { xPercent: 4 },
        {
          xPercent: -22,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        },
      );
    },
    { dependencies: [reduced], scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cx(
        "relative overflow-hidden border-y border-line py-4 md:py-5",
        className,
      )}
    >
      <div
        data-track
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8">
            {words.map((word, index) => (
              <span key={`${copy}-${word}`} className="flex items-center gap-8">
                <span
                  className={cx(
                    "font-display text-[clamp(0.95rem,1.5vw,1.15rem)] font-medium tracking-[-0.01em]",
                    index % 2 === 1 ? "italic text-accent2" : "text-inksoft",
                  )}
                >
                  {word}
                </span>
                <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
