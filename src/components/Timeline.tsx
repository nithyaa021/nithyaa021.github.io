import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../lib/motion";

export type TimelineEntry = {
  period: string;
  location: string;
  title: string;
  org: string;
  product?: string;
  tools?: string[];
  bullets: string[];
};

type TimelineProps = {
  items: TimelineEntry[];
};

export function Timeline({ items }: TimelineProps) {
  const reduced = useReducedMotion();

  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    show: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: index * 0.07, ease: EASE },
    }),
  };

  return (
    <ol className="relative">
      {items.map((item) => (
        <li
          key={`${item.org}-${item.title}`}
          className="grid grid-cols-12 gap-y-4 md:gap-x-6"
        >
          <div className="col-span-12 md:col-span-3">
            <p className="mono-label text-[9px] text-accentstrong">
              {item.period}
            </p>
            <p className="mt-2 text-sm text-muted">{item.location}</p>
          </div>

          <div className="relative col-span-12 pl-7 md:col-span-9 md:pl-10">
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 top-2 w-px bg-line"
            />
            <span
              aria-hidden="true"
              className="absolute left-0 top-1.5 h-2 w-2 -translate-x-1/2 rounded-full bg-accent ring-4 ring-bg"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-accent motion-safe:animate-ping motion-safe:[animation-duration:2.8s]"
              />
            </span>

            <h3 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.1]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-inksoft">
              <span className="font-medium">{item.org}</span>
              {item.product ? ` · ${item.product}` : null}
            </p>

            {item.tools ? (
              <ul
                className="mt-4 flex flex-wrap gap-2"
                aria-label="Technologies used"
              >
                {item.tools.map((tool, index) => (
                  <motion.li
                    key={tool}
                    custom={index}
                    variants={itemVariants}
                    initial={reduced ? false : "hidden"}
                    whileInView="show"
                    viewport={{ once: true, amount: 0.6 }}
                    className="mono-label rounded-full border border-line px-2.5 py-1 text-[9px] tracking-[0.14em] text-muted transition-colors duration-200 hover:border-accent/60 hover:text-ink"
                  >
                    {tool}
                  </motion.li>
                ))}
              </ul>
            ) : null}

            <ul className="mt-7 space-y-3 border-t border-line pt-6">
              {item.bullets.map((bullet, index) => (
                <motion.li
                  key={bullet}
                  custom={1 + index * 0.5}
                  variants={itemVariants}
                  initial={reduced ? false : "hidden"}
                  whileInView="show"
                  viewport={{ once: true, amount: 0.6 }}
                  className="flex gap-3 text-[15px] leading-relaxed text-muted"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.7em] h-px w-4 shrink-0 bg-linestrong"
                  />
                  <span>{bullet}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
