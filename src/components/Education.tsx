import { education, sections } from "../content";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Education() {
  return (
    <Section id="education" {...sections.education} tinted>
      <ol className="border-t border-line">
        {education.map((item, index) => (
          <li key={item.institution} className="border-b border-line">
            <Reveal delay={index * 0.05}>
              <div className="grid grid-cols-12 items-baseline gap-y-2 py-7 md:gap-x-6">
                <p className="mono-label col-span-12 text-[9px] text-muted md:col-span-2">
                  {item.years}
                </p>

                <div className="col-span-12 md:col-span-7">
                  <h3 className="font-display text-[clamp(1.45rem,2.4vw,1.9rem)] leading-tight">
                    {item.institution}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{item.qualification}</p>
                </div>

                <div className="col-span-12 md:col-span-3 md:text-right">
                  {item.score ? (
                    <span className="font-display text-2xl">{item.score}</span>
                  ) : (
                    <span className="font-display text-lg italic text-muted">
                      In progress
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
