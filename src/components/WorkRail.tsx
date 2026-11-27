import type { Project } from "../content";
import { ProjectCard } from "./ProjectCard";

type WorkRailProps = {
  projects: Project[];
  onOpen: (index: number) => void;
};

/**
 * Case studies laid out two per row — small text-only entries, so the section
 * stays compact instead of spending a screen per project.
 */
export function WorkRail({ projects, onOpen }: WorkRailProps) {
  return (
    <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          onOpen={() => onOpen(index)}
        />
      ))}
    </div>
  );
}
