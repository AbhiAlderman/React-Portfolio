import { Link } from 'react-router-dom';
import type { Project } from '../types/project';
import { ProjectMedia } from './ProjectMedia';
import { Tag } from './Tag';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => (
  <article className="group relative min-w-0">
    <div className="relative aspect-[16/10] overflow-hidden bg-card outline-accent group-focus-within:outline-4 group-hover:outline-4">
      <ProjectMedia image={project.image} clip={project.clip} />
    </div>
    <div className="pt-2.5">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-lg leading-tight decoration-2 underline-offset-[3px] group-hover:underline">
          {/* The link stretches over the whole card */}
          <Link to={`/projects/${project.id}`} className="outline-none after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <span className="text-[15px] whitespace-nowrap text-muted">{project.displayDate}</span>
      </div>
      <p className="mt-1 text-[15px] text-muted">{project.description}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
    </div>
  </article>
);
