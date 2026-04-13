import { motion } from 'framer-motion';

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export const SectionHeading = ({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.35 }}
    transition={{ duration: 0.6, ease: 'easeOut' }}
    className="max-w-3xl"
  >
    <span className="eyebrow">{eyebrow}</span>
    <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] text-[var(--text-primary)]">
      {title}
    </h2>
    <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--text-muted)] sm:text-lg">
      {description}
    </p>
  </motion.div>
);

