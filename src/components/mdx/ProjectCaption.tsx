interface ProjectCaptionProps {
  children: React.ReactNode;
}

export const ProjectCaption = ({ children }: ProjectCaptionProps) => (
  <p className="text-center text-sm italic text-muted mt-2 mb-8">
    {children}
  </p>
);
