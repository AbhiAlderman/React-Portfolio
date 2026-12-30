import { externalLinks } from '../data/links';
import { ThemeToggle } from './ThemeToggle';

export const SiteHeader = () => (
  <header className="flex flex-wrap items-center gap-x-[18px] gap-y-2.5 py-4 md:py-[18px]">
    <h1 className="bg-brand px-[13px] py-[7px] text-[22px] leading-tight whitespace-nowrap text-brand-foreground">
      Abhi Alderman
    </h1>
    <p className="order-3 w-full text-muted lg:order-none lg:w-auto">
      Welcome to my portfolio. Take a look at my projects!
    </p>
    <nav className="order-4 flex gap-x-[22px] md:order-none md:ml-auto">
      {externalLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="decoration-accent decoration-2 underline-offset-4 hover:text-accent hover:underline focus-visible:outline-accent"
        >
          {link.name}
        </a>
      ))}
    </nav>
    <div className="ml-auto md:ml-0">
      <ThemeToggle />
    </div>
  </header>
);
