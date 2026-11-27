import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cx } from "../lib/cx";
import { gsap } from "../lib/gsap";
import { GsapTitle } from "./GsapTitle";
import { Swash } from "./HandDrawn";
import { Parallax } from "./Parallax";

type SectionProps = {
  id: string;
  index: string;
  title: string;
  /** Optional handwritten aside, set in the script accent face. */
  note?: string;
  children: ReactNode;
  className?: string;
  headingClassName?: string;
  /** Paint the section on the deeper paper tone, for alternating rhythm. */
  tinted?: boolean;
};

export function Section({
  id,
  index,
  title,
  note,
  children,
  className,
  headingClassName,
  tinted = false,
}: SectionProps) {
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();

  // The eyebrow rule draws itself in as the heading enters view.
  useGSAP(
    () => {
      const el = eyebrowRef.current;
      if (!el || reduced) return;
      const rule = el.querySelector("[data-rule]");
      if (!rule) return;

      gsap.fromTo(
        rule,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        },
      );
    },
    { dependencies: [reduced], scope: undefined },
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cx(
        "relative scroll-mt-24 py-14 md:py-16 lg:py-20",
        tinted && "bg-bg2/55",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
        <div className="relative mb-9 md:mb-11">
          <Parallax
            distance={30}
            className="pointer-events-none absolute -top-6 right-0 select-none"
          >
            <span
              aria-hidden="true"
              data-number={index}
              className="ghost-number block font-display text-[clamp(4rem,10vw,7.5rem)] leading-none"
            />
          </Parallax>

          <p
            ref={eyebrowRef}
            className="mono-label flex flex-wrap items-baseline gap-x-3 gap-y-1 text-muted"
          >
            <span className="text-accentstrong">{index}</span>
            <span
              aria-hidden="true"
              data-rule
              className="h-px w-7 shrink-0 self-center origin-left bg-line"
            />
            <span>{title}</span>
            {note ? (
              <span className="hand-accent -rotate-2 text-[1.05rem] leading-none tracking-normal max-sm:hidden sm:ml-auto">
                {note}
              </span>
            ) : null}
          </p>

          <div className="relative mt-3 inline-block max-w-3xl">
            <GsapTitle
              id={`${id}-title`}
              as="h2"
              text={title}
              accentFrom={title.split(" ").length - 1}
              className={cx(
                "font-display text-[clamp(2.4rem,5.4vw,4.1rem)] leading-[0.95]",
                headingClassName,
              )}
            />
            {/* The hand-drawn swash: the one gesture that makes a heading feel
                written rather than typed. It replaces a plain rule. */}
            <Swash className="mt-1.5 h-2.5 w-[104%] max-w-[19rem] text-accent/55" />
          </div>
        </div>

        {children}
      </div>
    </section>
  );
}
