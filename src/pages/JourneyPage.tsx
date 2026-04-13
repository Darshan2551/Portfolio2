import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { JourneySection } from '../components/JourneySection';
import { PageIntro } from '../components/PageIntro';

export const JourneyPage = () => (
  <>
    <PageIntro
      eyebrow="Journey"
      title="Experience, education, and achievements presented as hiring evidence."
      description="This page is designed for recruiters who want the timeline without digging through a PDF first. It keeps internships, academic progression, and competitive recognition in one clean pass."
      imageUrl="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=80"
      actions={[
        {
          label: 'Download resume',
          href: '/resume/Darshan-T-Resume.pdf',
          download: true,
        },
        { label: 'Reach out', href: '/contact', variant: 'secondary' },
      ]}
    />

    <JourneySection showHeading={false} />

    <section className="section-spacing">
      <div className="container-shell grid gap-4 md:grid-cols-3">
        {[
          'Two internships in 2026 make the experience current and directly relevant.',
          'MCA completion timing aligns well with software engineering hiring cycles.',
          'Hackathon and competition outcomes add external proof beyond coursework.',
        ].map((point, index) => (
          <motion.div
            key={point}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: index * 0.06, ease: 'easeOut' }}
            className="surface-panel h-full !p-5"
          >
            <p className="text-sm leading-7 text-[var(--text-secondary)]">{point}</p>
          </motion.div>
        ))}
      </div>

      <div className="container-shell mt-10">
        <Link to="/contact" className="primary-button">
          Start a conversation
        </Link>
      </div>
    </section>
  </>
);

