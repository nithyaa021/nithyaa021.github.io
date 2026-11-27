import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { hero, site } from "../content";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { EASE } from "../lib/motion";
import { ArrowDown, Download } from "./Icons";
import { CircleScribble, Marker } from "./HandDrawn";
import { Magnetic } from "./Magnetic";
import { StatusPill } from "./StatusPill";

/**
 * The opening spread: one centered sentence, set in three voices. A word is
 * circled in script, another carries a highlighter stroke — the same trick a
 * printed essay uses to make a line feel handwritten rather than typeset.
 *
 * The sentence is deliberately role-neutral, so this hero travels with every
 * application rather than tying the page to one job title.
 */
export function Hero() {
  const reduced = useReducedMotion();
  const finePointer = useMediaQuery("(pointer: fine)");
  const followEnabled = Boolean(finePointer && !reduced);

  const sectionRef = useRef<HTMLElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glowX = useSpring(pointerX, { stiffness: 40, damping: 22, mass: 1 });
  const glowY = useSpring(pointerY, { stiffness: 40, damping: 22, mass: 1 });

  useEffect(() => {
    if (!followEnabled) return;

    const handleMove = (event: PointerEvent) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 46);
      pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 30);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [followEnabled, pointerX, pointerY]);

  const rise = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 22, filter: "blur(7px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden py-10 md:min-h-[calc(100svh-4.5rem)] md:py-14"
    >
      {/* A soft pool of light that leans with the cursor. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          className="absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2"
          style={{ x: glowX, y: glowY }}
        >
          <div
            className="aurora h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(47, 143, 143, 0.16), rgba(47, 143, 143, 0) 66%)",
              filter: "blur(60px)",
            }}
          />
        </motion.div>
        <div
          className="absolute -left-32 top-1/3 h-[26rem] w-[26rem] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(91, 111, 224, 0.14), rgba(91, 111, 224, 0) 68%)",
            filter: "blur(64px)",
          }}
        />
        <div
          className="absolute -right-24 bottom-0 h-[24rem] w-[24rem] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(159, 184, 171, 0.2), rgba(159, 184, 171, 0) 70%)",
            filter: "blur(62px)",
          }}
        />
        {/* Fades the light into the page so there is no hard edge. */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="relative mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div {...rise(0.06)} className="flex justify-center">
            <StatusPill
              label={site.status}
              className="bg-card/70 backdrop-blur-sm"
            />
          </motion.div>

          {/*
            One sentence, three voices: the plain voice, a circled script word,
            and a highlighted phrase. This is the hero's whole idea.
          */}
          <h1
            id="hero-title"
            className="mt-7 text-balance font-display text-[clamp(1.75rem,4.2vw,2.85rem)] font-normal leading-[1.34] tracking-[-0.012em] text-inksoft sm:mt-8"
          >
            <motion.span {...rise(0.16)} className="inline">
              {hero.sentence.lead}{" "}
            </motion.span>
            <motion.span
              {...rise(0.26)}
              className="relative inline-block whitespace-nowrap px-1 font-hand text-[1.55em] leading-none font-semibold text-accentstrong"
            >
              {hero.sentence.script}
              <CircleScribble className="-inset-x-2 -inset-y-1 h-[calc(100%+0.75rem)] w-[calc(100%+1rem)] text-accent/45" />
            </motion.span>{" "}
            <motion.span {...rise(0.34)} className="relative inline">
              <span className="relative inline-block">
                {hero.sentence.marked}
                <Marker className="bg-accent/18" />
              </span>{" "}
              {hero.sentence.tail}
            </motion.span>
          </h1>

          <motion.p
            {...rise(0.44)}
            className="mx-auto mt-6 max-w-xl font-mono text-[11.5px] leading-relaxed tracking-tight text-muted sm:text-[12.5px]"
          >
            <span aria-hidden="true" className="text-accent">
              ${"\u00a0"}
            </span>
            {hero.command}
          </motion.p>

          <motion.div
            {...rise(0.54)}
            className="mt-7 flex flex-col items-center justify-center gap-2.5 sm:flex-row sm:gap-3"
          >
            <Magnetic className="w-full sm:w-auto">
              <a
                href="#work"
                className="btn btn-primary group w-full justify-center sm:w-auto"
              >
                {hero.primaryCta}
                <ArrowDown className="transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <a
                href={site.resumeUrl}
                download
                className="btn btn-ghost group w-full justify-center sm:w-auto"
              >
                {hero.secondaryCta}
                <Download className="transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* The sign-off strip: disciplines on one side, the name on the other. */}
        <motion.div
          {...rise(0.66)}
          className="mt-10 flex flex-col items-center gap-4 border-t border-line pt-5 sm:mt-12 sm:flex-row sm:justify-between"
        >
          <ul className="mono-label flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[9px] text-muted">
            {hero.disciplines.map((item, index) => (
              <li key={item} className="flex items-center gap-3">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-accent/50">
                    *
                  </span>
                ) : null}
                <span className="tracking-[0.2em] text-inksoft">{item}</span>
              </li>
            ))}
          </ul>

          <p className="mono-label flex items-center gap-2.5 text-[9px] text-muted">
            <span aria-hidden="true" className="h-px w-6 bg-line" />
            {site.name} · {site.batch}
          </p>
        </motion.div>

        {/* Scroll cue, kept as text rather than an icon so it stays quiet. */}
        <motion.a
          {...rise(0.72)}
          href="#about"
          className="mono-label mt-4 flex items-center justify-center gap-2.5 text-[9px] text-muted transition-colors hover:text-ink"
        >
          Scroll to explore
          <span className="grid h-7 w-7 place-items-center rounded-full border border-line">
            <ArrowDown className="h-3 w-3 motion-safe:animate-bounce [animation-duration:2.4s]" />
          </span>
        </motion.a>
      </div>
    </section>
  );
}
