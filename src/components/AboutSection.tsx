import { motion } from 'framer-motion';
import { MapPin, ShieldCheck, Target } from 'lucide-react';
import { aboutHighlights, profile } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

type AboutSectionProps = {
  showHeading?: boolean;
};

export const AboutSection = ({ showHeading = true }: AboutSectionProps) => (
  <section id="about" className="section-spacing">
    <div className="container-shell">
      {showHeading ? (
        <SectionHeading
          eyebrow="Positioning"
          title="A portfolio story built for recruiters and engineering managers."
          description="The strongest pattern across the resume and GitHub is not generic web development. It is backend ownership, realtime product workflows, and practical AI integration."
        />
      ) : null}

      <div className={`${showHeading ? 'mt-14' : ''} grid gap-8 lg:grid-cols-[1.05fr_1.25fr] lg:items-start`}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="surface-panel overflow-hidden"
        >
          <img
            src="https://github.com/Darshan2551.png"
            alt="Darshan T portrait"
            className="h-[420px] w-full rounded-[20px] object-cover"
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Focus
              </p>
              <p className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                Backend + full-stack systems
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Target
              </p>
              <p className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                Software Engineer / Backend Developer
              </p>
            </div>
          </div>
        </motion.div>

        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <p className="text-lg leading-8 text-[var(--text-secondary)]">
              Darshan is positioning best for roles where clean backend execution matters:
              secure APIs, role-aware data access, live state updates, and full-stack
              delivery that does not stop at the database or UI boundary.
            </p>
            <p className="text-lg leading-8 text-[var(--text-secondary)]">
              Recent internship experience with React, Python, and SQL-backed systems is
              reinforced by GitHub projects in real-time dashboards, multiplayer systems,
              and AI document workflows. That combination gives this portfolio a concrete
              hiring angle instead of a generic “frontend developer” story.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {aboutHighlights.map((highlight, index) => (
              <motion.article
                key={highlight.title}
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
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  {highlight.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                  {highlight.detail}
                </p>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="grid gap-4 sm:grid-cols-3"
          >
            <div className="surface-panel !p-5">
              <Target className="h-5 w-5 text-[var(--accent)]" />
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Career path
              </p>
              <p className="mt-3 text-base leading-7 text-[var(--text-secondary)]">
                {profile.availability}
              </p>
            </div>
            <div className="surface-panel !p-5">
              <ShieldCheck className="h-5 w-5 text-[var(--accent-2)]" />
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Strength
              </p>
              <p className="mt-3 text-base leading-7 text-[var(--text-secondary)]">
                Secure product flows with auth, APIs, and ownership-aware access.
              </p>
            </div>
            <div className="surface-panel !p-5">
              <MapPin className="h-5 w-5 text-[var(--accent-3)]" />
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Base
              </p>
              <p className="mt-3 text-base leading-7 text-[var(--text-secondary)]">
                {profile.location}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);
