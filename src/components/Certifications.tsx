import { certifications, sections } from "../content";
import { Seal } from "./Icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Certifications() {
  return (
    <Section id="certifications" {...sections.certifications}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, index) => (
          <Reveal key={cert.title} delay={(index % 3) * 0.05}>
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-card p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[var(--shadow-soft)] md:p-6">
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-accent to-accent2 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="flex items-start justify-between gap-4">
                <span
                  className={
                    index % 3 === 1 ? "text-accent2" : "text-accentstrong"
                  }
                >
                  <Seal />
                </span>
                <span className="mono-label text-[9px] text-muted">
                  {cert.date}
                </span>
              </div>

              <div className="mt-8">
                <p className="mono-label text-[9px] text-muted">
                  {cert.issuer}
                </p>
                <h3 className="mt-2 text-[15px] font-medium leading-snug text-ink">
                  {cert.title}
                </h3>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
