import { projectGroups, projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';

const groups = projectGroups.map((group) => ({
  ...group,
  projects: projects
    .filter((project) => project.category === group.category)
    .sort((a, b) => b.effectiveDate.localeCompare(a.effectiveDate)),
}));

export const ProjectGrid = () => (
  <div className="space-y-7">
    {groups.map((group) => (
      <section key={group.category} aria-labelledby={`${group.category}-heading`}>
        <h2 id={`${group.category}-heading`} className="mb-3 text-[22px] leading-tight">
          {group.heading}
        </h2>
        <div className="grid grid-cols-1 gap-x-5 gap-y-7 md:grid-cols-2 lg:grid-cols-4">
          {group.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    ))}
  </div>
);
