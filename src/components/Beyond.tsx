import { motion, useReducedMotion } from "framer-motion";
import { beyond, sections } from "../content";
import { EASE } from "../lib/motion";
import { Section } from "./Section";

/** Per-chip pastel gradients so the tag row reads as colour, not boxes. */
const chipTones = [
  "linear-gradient(135deg, #d5eae7 0%, #a9d2cf 100%)",
  "linear-gradient(135deg, #dfe1fb 0%, #bfc5f3 100%)",
  "linear-gradient(135deg, #f3e8d5 0%, #e0cba2 100%)",
  "linear-gradient(135deg, #eae0f2 0%, #cdb9e2 100%)",
];

export function Beyond() {
  const reduced = useReducedMotion();

  return (
    <Section id="beyond" {...sections.beyond} className="overflow-hidden">
      {/* Open colour field — soft washes that bleed across the section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-full"
      >
        <div
          className="absolute -left-[12%] top-[18%] h-[30rem] w-[30rem] rounded-full blur-[2px]"
          style={{
            background:
              "radial-gradient(circle, var(--accent-soft), transparent 70%)",
          }}
        />
        <div
          className="aurora absolute -right-[14%] top-[8%] h-[34rem] w-[34rem] rounded-full"
          style={{
            background:
              "radial-gradient(circle, var(--accent-2-soft), transparent 70%)",
          }}
        />
      </div>

      <div className="relative grid grid-cols-12 gap-y-12 lg:gap-x-8">
        {/* Oversized statement — the activity itself as display type */}
        <div className="col-span-12 lg:col-span-7">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gradient-to-r from-accent to-accent2" />
              <p className="mono-label text-[9px] text-muted">
                {beyond.dateRange}
              </p>
            </div>

            <h3 className="mt-4 max-w-xl font-display text-[clamp(1.6rem,3vw,2.15rem)] leading-[1.12] tracking-[-0.025em]">
              <span className="text-gradient italic">
                {beyond.activity}
              </span>
            </h3>

            <p className="mt-5 max-w-xl text-[14px] leading-relaxed text-inksoft">
              {beyond.body}
            </p>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-muted">
              {beyond.close}
            </p>
          </motion.div>

          <ul className="mt-7 flex flex-wrap gap-2">
            {beyond.chips.map((chip, index) => (
              <motion.li
                key={chip}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.07,
                  ease: EASE,
                }}
                className="rounded-full px-3.5 py-2 text-[11px] font-medium text-[color:var(--ink)] shadow-[0_10px_30px_-24px_rgba(0,0,0,0.45)]"
                style={{ backgroundImage: chipTones[index % chipTones.length] }}
              >
                {chip}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Open list of what it built — no frame, just a gradient rail */}
        <div className="col-span-12 lg:col-span-5 lg:pl-6">
          <motion.p
            initial={reduced ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mono-label text-[9px] text-muted"
          >
            What it built in me
          </motion.p>

          <ol className="mt-6 space-y-6 border-l border-line pl-6">
            {beyond.values.map((value, index) => (
              <motion.li
                key={value.label}
                initial={reduced ? false : { opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.7,
                  delay: 0.1 + index * 0.1,
                  ease: EASE,
                }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[calc(1.5rem+1px)] top-2 h-2 w-2 -translate-x-1/2 rounded-full"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, var(--accent), var(--accent-2))",
                  }}
                />
                <span className="mono-label block text-[9px] tabular-nums text-accent2">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-1.5 block font-display text-[1.05rem] font-medium leading-[1.2] text-ink">
                  {value.label}
                </span>
                <span className="mt-1 block text-[13px] leading-relaxed text-muted">
                  {value.detail}
                </span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
