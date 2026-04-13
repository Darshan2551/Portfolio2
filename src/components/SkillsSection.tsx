import { motion } from 'framer-motion';
import { BrainCircuit, LayoutGrid, Server, Wrench } from 'lucide-react';
import { skillTracks, workflowTools } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const iconMap = {
  backend: Server,
  frontend: LayoutGrid,
  realtime: Wrench,
  ai: BrainCircuit,
};

type SkillsSectionProps = {
  showHeading?: boolean;
};

export const SkillsSection = ({ showHeading = true }: SkillsSectionProps) => (
  <section id="skills" className="section-spacing border-y border-[var(--line)]">
    <div className="container-shell">
      {showHeading ? (
        <SectionHeading
          eyebrow="Capabilities"
          title="The portfolio emphasizes technical breadth, with backend depth leading the story."
          description="Instead of listing every tool equally, the experience is weighted toward the areas that matter most for Darshan’s target roles: APIs, real-time flows, production-minded full-stack work, and AI-assisted systems."
        />
      ) : null}

      <div className={`${showHeading ? 'mt-14' : ''} grid gap-8 lg:grid-cols-[1.15fr_0.85fr]`}>
        <div className="space-y-4">
          {skillTracks.map((skill, index) => {
            const Icon = iconMap[skill.key];

            return (
              <motion.article
                key={skill.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: 'easeOut',
                }}
                className="surface-panel"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] text-[var(--text-primary)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-[var(--text-primary)]">
                      {skill.title}
                    </h3>
                  </div>
                  <span className="text-sm font-semibold text-[var(--text-muted)]">
                    {skill.level}%
                  </span>
                </div>

                <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
                  {skill.summary}
                </p>

                <div className="mt-5 h-2 overflow-hidden rounded-full bg-[var(--surface-strong)]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full rounded-full bg-[linear-gradient(90deg,var(--accent),var(--accent-2),var(--accent-3))]"
                  />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {skill.tools.map((tool) => (
                    <span key={tool} className="pill">
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="surface-panel h-fit"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
            Workflow and delivery stack
          </p>
          <h3 className="mt-4 text-2xl font-semibold text-[var(--text-primary)]">
            Tools that support shipping, not just prototypes.
          </h3>
          <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
            The repo history shows modern JavaScript tooling, TypeScript-based app delivery,
            GitHub-driven iteration, and enough backend infrastructure to support real projects.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {workflowTools.map((tool) => (
              <span key={tool} className="pill">
                {tool}
              </span>
            ))}
          </div>
        </motion.aside>
      </div>
    </div>
  </section>
);
