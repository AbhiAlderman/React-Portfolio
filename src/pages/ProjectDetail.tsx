import { useParams, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { MDXProvider } from '@mdx-js/react';
import { mdxComponents } from '../components/mdx/MDXComponents';
import { NavBar } from '../components/NavBar';
import { Tag } from '../components/Tag';
import { projects } from '../data/projects';
import { ProjectLinks } from '../components/mdx/ProjectLinks';

export const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [MDXContent, setMDXContent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const project = projects.find(p => p.id === id);

  // Start at the top, even when the visitor had scrolled down the home page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);

  useEffect(() => {
    const loadMDX = async () => {
      try {
        const module = await import(`../data/projects/${id}.mdx`);
        setMDXContent(() => module.default);
      } catch (error) {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };
    if (id) loadMDX();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (notFound || !project) return <Navigate to="/404" replace />;

  return (
    <div className="min-h-screen">
      <NavBar />
      <article className="max-w-4xl mx-auto px-6 py-22">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-bold mb-4">{project.title}</h1>
          {project.tags && (
            <div className="mb-4 flex flex-wrap justify-center gap-1.5">
              {project.tags.map((tag: string) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          )}
          {(project.displayDate || project.institution) && (
            <p className="text-sm text-muted mb-2">
              {[project.displayDate, project.institution].filter(Boolean).join(' • ')}
            </p>
          )}
        {(project.demoUrl || project.githubUrl || project.slidesUrl || project.presentationUrl) && (
          <div className="mb-2">
            <ProjectLinks
              demo={project.demoUrl}
              demoButtonText={project.demoButtonText}
              github={project.githubUrl}
              slides={project.slidesUrl || project.presentationUrl}
            />
          </div>
        )}
        </header>


        <MDXProvider components={mdxComponents}>
          <div className="prose-custom">
            {MDXContent && <MDXContent />}
          </div>
        </MDXProvider>
      </article>
    </div>
  );
};
