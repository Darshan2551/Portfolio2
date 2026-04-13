import { MoonStar, SunMedium } from 'lucide-react';
import type { Theme } from '../data/portfolio';

type ThemeToggleProps = {
  theme: Theme;
  onToggle: () => void;
};

export const ThemeToggle = ({ theme, onToggle }: ThemeToggleProps) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label="Toggle theme"
    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text-primary)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]"
  >
    {theme === 'dark' ? (
      <SunMedium className="h-5 w-5" />
    ) : (
      <MoonStar className="h-5 w-5" />
    )}
  </button>
);

