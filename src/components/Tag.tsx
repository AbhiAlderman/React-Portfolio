interface TagProps {
  children: React.ReactNode;
}

export const Tag = ({ children }: TagProps) => (
  <span className="bg-secondary px-2 py-0.5 text-sm text-secondary-foreground">{children}</span>
);
