import { motion } from 'framer-motion';
import { AboutSection } from '../components/AboutSection';
import { PageIntro } from '../components/PageIntro';
import { SkillsSection } from '../components/SkillsSection';
import { skillTracks } from '../data/portfolio';

export const AboutPage = () => (
  <>
    <PageIntro
      eyebrow="About"
      title="A backend-first builder who can still ship the full product."
      description="This page focuses on positioning. It explains what Darshan does best, what the strongest GitHub evidence supports, and why the portfolio is framed around APIs, real-time systems, and AI-enabled products."
      imageUrl="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=80"
      actions={[
        { label: 'See projects', href: '/projects' },
        {
          label: 'Download resume',
          href: '/resume/Darshan-T-Resume.pdf',
          variant: 'secondary',
          download: true,
        },
      ]}
    />

    <AboutSection showHeading={false} />

    <section className="section-spacing border-y border-[var(--line)]">
      <div className="container-shell grid gap-4 md:grid-cols-3">
        {skillTracks.slice(0, 3).map((track, index) => (
          <motion.article
            key={track.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: index * 0.06, ease: 'easeOut' }}
            className="surface-panel h-full !p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Core lane
            </p>
            <h3 className="mt-4 text-xl font-semibold text-[var(--text-primary)]">
              {track.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
              {track.summary}
            </p>
          </motion.article>
        ))}
      </div>
    </section>

    <SkillsSection showHeading={false} />
  </>
);

