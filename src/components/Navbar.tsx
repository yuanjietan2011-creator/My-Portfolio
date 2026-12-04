import { PROFILE } from '../data/portfolio';

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-zinc-50/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="whitespace-nowrap shrink-0 font-display text-lg font-bold tracking-tight text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          {PROFILE.brandTitle}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <a
            href="#projects"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-950 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            Projects
          </a>
          <a
            href="#hardware"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-950 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            Hardware
          </a>
          <a
            href="#courses"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-950 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            SP Courses
          </a>
          <a
            href="#about"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-950 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            About
          </a>
        </nav>

        <div className="shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
