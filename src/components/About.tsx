import { about, sections } from "../content";
import { Reveal } from "./Reveal";
import { ScrubText } from "./ScrubText";
import { Section } from "./Section";

function Asterisk() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5 text-accent"
      fill="currentColor"
    >
      <path d="M12 2c.5 4.7 2.3 6.5 7 7-4.7.5-6.5 2.3-7 7-.5-4.7-2.3-6.5-7-7 4.7-.5 6.5-2.3 7-7Z" />
    </svg>
  );
}

export function About() {
  return (
    <Section id="about" {...sections.about}>
      <div className="grid grid-cols-12 gap-y-12 lg:gap-x-8">
        <div className="col-span-12 lg:col-span-7">
          <ScrubText
            text={about.lead}
            className="max-w-2xl font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.28]"
          />

          <div className="mt-9 grid gap-6 border-l border-line pl-6 sm:grid-cols-2 sm:gap-8">
            <Reveal delay={0.05}>
              <p className="text-[15px] leading-relaxed text-muted">
                {about.body}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-[15px] leading-relaxed text-muted">
                {about.close}
              </p>
            </Reveal>
          </div>
        </div>

        <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
          <Reveal delay={0.12}>
            <div className="relative overflow-hidden border border-line bg-card p-6 md:p-7">
              {/* Soft accent glow that keeps the card from feeling flat */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, var(--accent-soft), transparent 70%)",
                }}
              />

              <div className="relative flex items-center justify-between gap-4">
                <h3 className="mono-label text-[9px] text-muted">
                  {about.factsLabel}
                </h3>
                <Asterisk />
              </div>

              <ul className="mt-6 flex flex-wrap gap-2">
                {about.facts.map((fact) => (
                  <li
                    key={fact}
                    className="rounded-full border border-line px-3 py-1.5 text-[12px] leading-snug text-inksoft transition-colors duration-200 hover:border-linestrong"
                  >
                    {fact}
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-line pt-5">
                <p className="mono-label text-[9px] text-muted">Currently</p>
                <p className="mt-2 font-display text-xl leading-snug">
                  BCA · CHRIST (Deemed to be University)
                </p>
                <p className="mono-label mt-2 text-[9px] text-muted">
                  Batch 2024–27
                </p>
              </div>
            </div>
          </Reveal>
        </aside>
      </div>
    </Section>
  );
}
