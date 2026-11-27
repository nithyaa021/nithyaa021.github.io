import { experience, sections } from "../content";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { Timeline, type TimelineEntry } from "./Timeline";

const entries: TimelineEntry[] = [
  {
    period: experience.dateRange,
    location: experience.location,
    title: experience.role,
    org: experience.company,
    product: experience.product,
    tools: experience.tools,
    bullets: experience.bullets,
  },
];

export function Experience() {
  return (
    <Section id="experience" {...sections.experience}>
      <Reveal>
        <Timeline items={entries} />
      </Reveal>
    </Section>
  );
}
