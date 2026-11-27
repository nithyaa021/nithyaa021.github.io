import { useCallback, useState } from "react";
import { projects, sections } from "../content";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";
import { ProjectModal } from "./ProjectModal";
import { Section } from "./Section";
import { WorkRail } from "./WorkRail";

export function Work() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex === null ? null : projects[activeIndex];
  const nextProject =
    activeIndex === null ? null : projects[(activeIndex + 1) % projects.length];

  useLockBodyScroll(activeIndex !== null);

  const close = useCallback(() => setActiveIndex(null), []);
  const open = useCallback((index: number) => setActiveIndex(index), []);
  const next = useCallback(
    () =>
      setActiveIndex((current) =>
        current === null ? null : (current + 1) % projects.length,
      ),
    [],
  );

  return (
    <Section id="work" {...sections.work} tinted>
      <WorkRail projects={projects} onOpen={open} />

      <ProjectModal
        project={active}
        onClose={close}
        onNext={next}
        nextTitle={nextProject?.title ?? ""}
      />
    </Section>
  );
}
