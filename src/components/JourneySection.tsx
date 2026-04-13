import { motion } from 'framer-motion';
import { timelineEntries } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const toneMap = {
  Experience:
    'bg-[color:color-mix(in_oklab,var(--accent)_18%,transparent)] text-[var(--text-primary)]',
  Education:
    'bg-[color:color-mix(in_oklab,var(--accent-2)_18%,transparent)] text-[var(--text-primary)]',
  Achievement:
    'bg-[color:color-mix(in_oklab,var(--accent-3)_18%,transparent)] text-[var(--text-primary)]',
};

type JourneySectionProps = {
  showHeading?: boolean;
};

export const JourneySection = ({ showHeading = true }: JourneySectionProps) => (
  <section id="journey" className="section-spacing border-y border-[var(--line)]">
    <div className="container-shell">
      {showHeading ? (
        <SectionHeading
          eyebrow="Experience & Education"
          title="A concise timeline that keeps internships, education, and recognition easy to scan."
          description="Recruiters usually give a portfolio only a few seconds before deciding whether to keep reading. This section is intentionally direct, chronological, and impact-led."
        />
      ) : null}

      <div className={`relative ${showHeading ? 'mt-14' : ''} space-y-6 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-[var(--line)] sm:before:left-6`}>
        {timelineEntries.map((entry, index) => (
          <motion.article
            key={`${entry.period}-${entry.title}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: index * 0.06,
              ease: 'easeOut',
            }}
            className="relative pl-12 sm:pl-16"
          >
            <div className="absolute left-[9px] top-6 h-3.5 w-3.5 rounded-full border-4 border-[var(--bg)] bg-[var(--accent)] sm:left-[17px]" />
            <div className="surface-panel">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${toneMap[entry.kind]}`}>
                    {entry.kind}
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold text-[var(--text-primary)]">
                    {entry.title}
                  </h3>
                  <p className="mt-2 text-base font-medium text-[var(--text-secondary)]">
                    {entry.org}
                  </p>
                </div>
                <div className="text-sm leading-6 text-[var(--text-muted)]">
                  <div>{entry.period}</div>
                  <div>{entry.location}</div>
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {entry.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-3 text-sm leading-7 text-[var(--text-muted)]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);
