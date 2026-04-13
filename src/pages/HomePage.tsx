import { motion } from 'framer-motion';
import { ArrowRight, FolderGit2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { SectionHeading } from '../components/SectionHeading';
import {
  aboutHighlights,
  featuredProjects,
  profile,
  routeCards,
  timelineEntries,
} from '../data/portfolio';
import { useGithubProjects } from '../hooks/useGithubProjects';

export const HomePage = () => {
  const { repoMap } = useGithubProjects();
  const featuredPreview = featuredProjects.slice(0, 2);
  const journeyPreview = timelineEntries.slice(0, 3);

  return (
    <>
      <HeroSection />

      <section className="section-spacing">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Fast Scan"
            title="A homepage that tells recruiters where to click next."
            description="This route is built for the first 5 to 10 seconds: role clarity, strongest technical direction, and clear paths into projects, background, and contact."
          />

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {routeCards.map((card, index) => (
              <motion.article
                key={card.path}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: index * 0.06, ease: 'easeOut' }}
                className="surface-panel flex h-full flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    {card.title}
                  </p>
                  <p className="mt-4 text-base leading-7 text-[var(--text-secondary)]">
                    {card.summary}
                  </p>
                </div>
                <Link to={card.path} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                  Open page
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing border-y border-[var(--line)]">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Why This Works"
                title="The strongest hiring story is backend depth with visible product range."
                description="The portfolio highlights real-time architecture, secure access control, AI product work, and recent internships. That combination creates a better fit for software engineering and backend-heavy full-stack roles than a generic designer-developer presentation."
              />

              <div className="mt-8 grid gap-4">
                {aboutHighlights.slice(0, 3).map((highlight) => (
                  <div key={highlight.title} className="surface-panel !p-5">
                    <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                      {highlight.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                      {highlight.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {featuredPreview.map((project, index) => (
                <motion.article
                  key={project.repo}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeOut' }}
                  className="overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow)]"
                >
                  <img
                    src={`https://opengraph.githubassets.com/1/Darshan2551/${project.repo}`}
                    alt={project.title}
                    className="h-52 w-full object-cover"
                  />
                  <div className="space-y-5 p-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                        {project.category}
                      </p>
                      <h3 className="mt-3 text-xl font-semibold text-[var(--text-primary)]">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                        {repoMap[project.repo]?.description ?? project.summary}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.wins.slice(0, 3).map((win) => (
                        <span key={win} className="pill">
                          {win}
                        </span>
                      ))}
                    </div>
                    <a
                      href={repoMap[project.repo]?.html_url ?? `${profile.github}/${project.repo}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]"
                    >
                      <FolderGit2 className="h-4 w-4" />
                      View repository
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <Link to="/projects" className="primary-button">
              Explore all featured projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container-shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Journey Snapshot"
              title="Recent experience and academic timing support active job readiness."
              description="The timeline is short, recent, and aligned with entry-level software hiring: two internships, an MCA in progress, and competitive recognition."
            />
            <Link to="/journey" className="secondary-button">
              View full journey
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {journeyPreview.map((entry) => (
              <div key={`${entry.period}-${entry.title}`} className="surface-panel h-full !p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  {entry.kind}
                </p>
                <h3 className="mt-4 text-xl font-semibold text-[var(--text-primary)]">
                  {entry.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[var(--text-secondary)]">
                  {entry.org}
                </p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {entry.period}
                </p>
                <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
                  {entry.bullets[0]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

