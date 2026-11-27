import { sections, skillGroups } from "../content";
import { cx } from "../lib/cx";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" {...sections.skills} tinted>
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const isSoft = index === skillGroups.length - 1;
          return (
            <Reveal key={group.label} delay={(index % 3) * 0.06}>
              <div className="group h-full border-t border-line pt-5 transition-colors duration-300 hover:border-accent">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="mono-label text-[9px] text-muted transition-colors duration-300 group-hover:text-accentstrong">
                    {group.label}
                  </h3>
                  <span className="mono-label text-[9px] tabular-nums text-muted opacity-60">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className={cx(
                        "rounded-full border px-3 py-1.5 text-[13px] leading-snug transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5",
                        isSoft
                          ? "border-transparent bg-sagesoft text-sageink"
                          : "border-line text-inksoft hover:border-accent/60 hover:bg-accentsoft",
                      )}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
