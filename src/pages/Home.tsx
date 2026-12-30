import { ProjectGrid } from '../components/ProjectGrid';
import { SiteHeader } from '../components/SiteHeader';

export const Home = () => (
  <div className="mx-auto min-h-screen max-w-[1480px] px-[18px] pb-15 md:px-10">
    <SiteHeader />
    <main id="projects" className="pt-1.5">
      <ProjectGrid />
    </main>
  </div>
);
