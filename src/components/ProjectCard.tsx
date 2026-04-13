import { motion } from 'framer-motion';
import { ArrowUpRight, Clock3, FolderGit2, GitFork, Star } from 'lucide-react';
import type { FeaturedProject } from '../data/portfolio';
import type { GithubRepo } from '../hooks/useGithubProjects';

type ProjectCardProps = {
  project: FeaturedProject;
  repo?: GithubRepo;
  index: number;
};

const dateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  year: 'numeric',
});
const fallbackUpdatedAt = '2026-04-13T00:00:00.000Z';

export const ProjectCard = ({ project, repo, index }: ProjectCardProps) => (
  <motion.article
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.22 }}
    transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeOut' }}
    className="group overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow)] transition duration-300 hover:-translate-y-1.5 hover:border-[color:color-mix(in_oklab,var(--accent)_45%,var(--line))]"
  >
    <div className="relative overflow-hidden border-b border-[var(--line)]">
      <img
        src={`https://opengraph.githubassets.com/1/Darshan2551/${project.repo}`}
        alt={`${project.title} GitHub preview`}
        className="h-60 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.7)_100%)] p-6">
        <span className="inline-flex rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(18,19,21,0.52)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-xl">
          {project.category}
        </span>
      </div>
    </div>

    <div className="space-y-6 p-6">
      <div>
        <h3 className="text-2xl font-semibold text-[var(--text-primary)]">
          {project.title}
        </h3>
        <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
          {repo?.description ?? project.summary}
        </p>
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          Why it matters
        </p>
        <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
          {project.impact}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {project.stack.map((tool) => (
          <span key={tool} className="pill">
            {tool}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        {project.wins.map((win) => (
          <span
            key={win}
            className="rounded-full bg-[color:color-mix(in_oklab,var(--accent)_14%,transparent)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)]"
          >
            {win}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-2">
          <Star className="h-4 w-4" />
          {repo?.stargazers_count ?? 0} stars
        </span>
        <span className="inline-flex items-center gap-2">
          <GitFork className="h-4 w-4" />
          {repo?.forks_count ?? 0} forks
        </span>
        <span className="inline-flex items-center gap-2">
          <Clock3 className="h-4 w-4" />
          Updated{' '}
          {dateFormatter.format(
            new Date(repo?.pushed_at ?? repo?.updated_at ?? fallbackUpdatedAt),
          )}
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        <a
          href={repo?.html_url ?? `https://github.com/Darshan2551/${project.repo}`}
          target="_blank"
          rel="noreferrer"
          className="primary-button"
        >
          <FolderGit2 className="h-4 w-4" />
          Repository
        </a>
        <a
          href={repo?.html_url ?? `https://github.com/Darshan2551/${project.repo}`}
          target="_blank"
          rel="noreferrer"
          className="secondary-button"
        >
          Open on GitHub
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  </motion.article>
);
