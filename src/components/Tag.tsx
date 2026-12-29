interface TagProps {
  children: React.ReactNode;
}

export const Tag = ({ children }: TagProps) => (
  <span className="bg-primary px-2 py-0.5 text-sm text-primary-foreground">{children}</span>
);
