import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import type { SectionLink, Theme } from '../data/portfolio';
import { ThemeToggle } from './ThemeToggle';

type NavbarProps = {
  links: SectionLink[];
  activePath: string;
  theme: Theme;
  scrolled: boolean;
  onToggleTheme: () => void;
};

export const Navbar = ({
  links,
  activePath,
  theme,
  scrolled,
  onToggleTheme,
}: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-transparent transition-all duration-300 ${
        scrolled ? 'nav-blur border-[var(--line)]' : ''
      }`}
    >
      <div className="container-shell flex h-18 items-center justify-between gap-4">
        <Link to="/" className="min-w-fit">
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
            Darshan T
          </div>
          <div className="text-base font-semibold text-[var(--text-primary)]">
            Full-Stack Developer
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {links.map((link) => {
            const isActive =
              link.path === '/'
                ? activePath === '/'
                : activePath.startsWith(link.path);

            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={`rounded-full px-4 py-2 text-sm font-medium transition duration-300 ${
                  isActive
                    ? 'bg-[var(--surface-strong)] text-[var(--text-primary)] shadow-[0_12px_30px_rgba(0,0,0,0.12)]'
                    : 'text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href="/resume/Darshan-T-Resume.pdf"
            download
            className="hidden rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] lg:inline-flex"
          >
            Download Resume
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text-primary)] lg:hidden"
            aria-label="Toggle navigation"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-[var(--line)] bg-[color-mix(in_oklab,var(--bg)_86%,transparent)] backdrop-blur-2xl lg:hidden">
          <div className="container-shell flex flex-col gap-2 py-4">
            {links.map((link) => {
              const isActive =
                link.path === '/'
                  ? activePath === '/'
                  : activePath.startsWith(link.path);

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[var(--surface-strong)] text-[var(--text-primary)]'
                      : 'bg-[var(--surface)] text-[var(--text-muted)]'
                  }`}
                >
                  {link.label}
                </NavLink>
              );
            })}
            <a
              href="/resume/Darshan-T-Resume.pdf"
              download
              className="rounded-2xl border border-[var(--line)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)]"
            >
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
