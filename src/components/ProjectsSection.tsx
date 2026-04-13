import { BarChart3, RefreshCcw } from 'lucide-react';
import { featuredProjects } from '../data/portfolio';
import type { GithubRepo } from '../hooks/useGithubProjects';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './SectionHeading';

type ProjectsSectionProps = {
  repoMap: Record<string, GithubRepo>;
  isLoading: boolean;
  hasError: boolean;
  showHeading?: boolean;
};

export const ProjectsSection = ({
  repoMap,
  isLoading,
  hasError,
  showHeading = true,
}: ProjectsSectionProps) => (
  <section id="projects" className="section-spacing">
    <div className="container-shell">
      {showHeading ? (
        <SectionHeading
          eyebrow="Featured Work"
          title="The projects selected here were chosen for hiring relevance, not just visual appeal."
          description="These repositories best support Darshan’s application story for backend, full-stack, and software engineering roles. Each one shows system thinking, practical architecture, or product polish that recruiters can scan quickly."
        />
      ) : null}

      <div className={`${showHeading ? 'mt-10' : ''} grid gap-4 md:grid-cols-2`}>
        <div className="surface-panel !p-5">
          <div className="flex items-center gap-3 text-[var(--text-primary)]">
            <BarChart3 className="h-5 w-5 text-[var(--accent)]" />
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
              GitHub signal
            </p>
          </div>
          <p className="mt-4 text-base leading-7 text-[var(--text-secondary)]">
            Featured cards hydrate from the GitHub API on page load, pulling live repo
            descriptions, stars, forks, and update dates from the public profile.
          </p>
        </div>
        <div className="surface-panel !p-5">
          <div className="flex items-center gap-3 text-[var(--text-primary)]">
            <RefreshCcw className="h-5 w-5 text-[var(--accent-2)]" />
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Current status
            </p>
          </div>
          <p className="mt-4 text-base leading-7 text-[var(--text-secondary)]">
            {isLoading
              ? 'Refreshing repository metadata from GitHub.'
              : hasError
                ? 'GitHub metadata could not be refreshed live, so the portfolio is using curated fallback content.'
                : 'Repository metadata loaded successfully from the GitHub profile.'}
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-8 xl:grid-cols-2">
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.repo}
            project={project}
            repo={repoMap[project.repo]}
            index={index}
          />
        ))}
      </div>
    </div>
  </section>
);
