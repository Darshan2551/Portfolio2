import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

type IntroAction = {
  label: string;
  href: string;
  variant?: 'primary' | 'secondary';
  external?: boolean;
  download?: boolean;
};

type IntroStat = {
  value: string;
  label: string;
};

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  imageUrl: string;
  actions?: IntroAction[];
  stats?: IntroStat[];
};

export const PageIntro = ({
  eyebrow,
  title,
  description,
  imageUrl,
  actions = [],
  stats = [],
}: PageIntroProps) => (
  <section className="relative overflow-hidden border-b border-[var(--line)]">
    <div
      className="page-intro-backdrop absolute inset-0"
      style={{
        backgroundImage: `linear-gradient(115deg, var(--hero-overlay-start), var(--hero-overlay-end)), url('${imageUrl}')`,
      }}
      aria-hidden="true"
    />
    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,color-mix(in_oklab,var(--bg)_60%,transparent)_78%,var(--bg)_100%)]" />

    <div className="container-shell relative py-20 sm:py-24 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="max-w-4xl"
      >
        <span className="inline-flex rounded-full border border-[var(--hero-chip-border)] bg-[var(--hero-chip-bg)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--hero-text-strong)] backdrop-blur-xl">
          {eyebrow}
        </span>
        <h1 className="mt-6 font-display text-[clamp(2.8rem,5.6vw,5.4rem)] leading-[0.96] text-[var(--hero-text-strong)]">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--hero-text)]">
          {description}
        </p>

        {actions.length > 0 && (
          <div className="mt-9 flex flex-wrap gap-4">
            {actions.map((action) => {
              const className =
                action.variant === 'secondary' ? 'secondary-button' : 'primary-button';

              if (action.external) {
                return (
                  <a
                    key={action.label}
                    href={action.href}
                    target="_blank"
                    rel="noreferrer"
                    download={action.download}
                    className={className}
                  >
                    {action.label}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                );
              }

              if (action.download) {
                return (
                  <a key={action.label} href={action.href} download className={className}>
                    {action.label}
                  </a>
                );
              }

              return (
                <Link key={action.label} to={action.href} className={className}>
                  {action.label}
                </Link>
              );
            })}
          </div>
        )}
      </motion.div>

      {stats.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
          className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="hero-stat-card rounded-[24px] px-5 py-5 backdrop-blur-2xl">
              <div className="text-2xl font-semibold text-[var(--hero-text-strong)]">
                {stat.value}
              </div>
              <div className="mt-2 text-sm leading-6 text-[var(--hero-text-muted)]">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  </section>
);

