import type { CSSProperties } from 'react';
import { projectGroups, projects } from '../data/projects';
import type { Project, ProjectGroup } from '../types/project';
import { ProjectCard } from './ProjectCard';

type Group = ProjectGroup & { projects: Project[] };

const TOTAL_COLUMNS = 4;

const sectionSpan = { 1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4' };
const cardColumns = { 1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' };

// ISO date strings (YYYY-MM-DD) are lexicographically sortable
const newestFirst = (a: Project, b: Project) => b.effectiveDate.localeCompare(a.effectiveDate);

const groups: Group[] = projectGroups.map((group) => ({
  ...group,
  projects: projects.filter((project) => project.category === group.category).sort(newestFirst),
}));

// Put groups side by side until a row is full
const rows = groups.reduce<Group[][]>((result, group) => {
  const current = result[result.length - 1];
  const used = current?.reduce((sum, item) => sum + item.columns, 0) ?? TOTAL_COLUMNS;
  if (current && used + group.columns <= TOTAL_COLUMNS) current.push(group);
  else result.push([group]);
  return result;
}, []);

export const ProjectGrid = () => (
  <div className="space-y-7">
    {rows.map((row) => {
      const cardRows = Math.max(...row.map((group) => Math.ceil(group.projects.length / group.columns)));
      return (
        <div
          key={row[0].category}
          // Groups in a row share row heights, so their cards line up
          style={{ '--card-rows': cardRows, '--rows': cardRows + 1 } as CSSProperties}
          className="space-y-7 lg:grid lg:grid-cols-4 lg:gap-x-5 lg:gap-y-7 lg:space-y-0"
        >
          {row.map((group) => (
            <section
              key={group.category}
              aria-labelledby={`${group.category}-heading`}
              className={`min-w-0 lg:grid lg:[grid-row:span_var(--rows)] lg:grid-rows-subgrid ${sectionSpan[group.columns]}`}
            >
              <h2 id={`${group.category}-heading`} className="mb-3 text-[22px] leading-tight lg:-mb-4">
                {group.heading}
              </h2>
              <div
                className={`grid grid-cols-1 gap-x-5 gap-y-7 md:grid-cols-2 lg:[grid-row:span_var(--card-rows)] lg:grid-rows-subgrid ${cardColumns[group.columns]}`}
              >
                {group.projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </section>
          ))}
        </div>
      );
    })}
  </div>
);
