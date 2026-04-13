import { Link } from 'react-router-dom';
import { profile, sectionLinks } from '../data/portfolio';

export const Footer = () => (
  <footer className="border-t border-[var(--line)] py-8">
    <div className="container-shell flex flex-col gap-6 text-sm text-[var(--text-muted)] lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-2">
        <p className="font-medium text-[var(--text-primary)]">Darshan T portfolio</p>
        <p>Built with React, Tailwind CSS, Framer Motion, and GitHub API hydration.</p>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        {sectionLinks.map((link) => (
          <Link key={link.path} to={link.path} className="transition hover:text-[var(--text-primary)]">
            {link.label}
          </Link>
        ))}
        <a href={profile.github} target="_blank" rel="noreferrer" className="transition hover:text-[var(--text-primary)]">
          GitHub
        </a>
      </div>
    </div>
  </footer>
);

