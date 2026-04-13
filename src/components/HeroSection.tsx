import { motion } from 'framer-motion';
import {
  ArrowRight,
  BriefcaseBusiness,
  Download,
  FolderGit2,
  Mail,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile, quickStats } from '../data/portfolio';

export const HeroSection = () => (
  <section
    id="home"
    className="relative overflow-hidden border-b border-[var(--line)]"
  >
    <div
      className="hero-backdrop absolute inset-0 bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(115deg, var(--hero-overlay-start), var(--hero-overlay-end)), url('https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1800&q=80')",
      }}
      aria-hidden="true"
    />
    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,color-mix(in_oklab,var(--bg)_68%,transparent)_70%,var(--bg)_100%)]" />

    <div className="container-shell relative flex min-h-[92svh] flex-col justify-center py-24 sm:py-28 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="max-w-4xl"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--hero-chip-border)] bg-[var(--hero-chip-bg)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--hero-text-strong)] backdrop-blur-xl">
          <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
          Available for software engineering roles
        </div>

        <p className="mt-7 text-sm font-semibold uppercase tracking-[0.28em] text-[var(--hero-text-muted)]">
          Karnataka, India
        </p>
        <h1 className="mt-5 max-w-4xl font-display text-[clamp(3rem,7vw,6.6rem)] leading-[0.94] text-[var(--hero-text-strong)]">
          Darshan T
        </h1>
        <p className="mt-6 max-w-3xl text-[clamp(1.15rem,2vw,1.65rem)] leading-8 text-[var(--hero-text)]">
          {profile.role}
        </p>
        <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--hero-text-muted)] sm:text-lg">
          {profile.intro}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link to="/projects" className="primary-button">
            Explore Projects
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a href="/resume/Darshan-T-Resume.pdf" download className="secondary-button">
            <Download className="h-4 w-4" />
            Download Resume
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-[var(--hero-text-muted)]">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hero-link">
            <FolderGit2 className="h-4 w-4" />
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hero-link">
            <BriefcaseBusiness className="h-4 w-4" />
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="hero-link">
            <Mail className="h-4 w-4" />
            Email
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.2, ease: 'easeOut' }}
        className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
      >
        {quickStats.map((stat) => (
          <div
            key={stat.label}
            className="hero-stat-card rounded-[24px] px-5 py-5 backdrop-blur-2xl"
          >
            <div className="text-2xl font-semibold text-[var(--hero-text-strong)]">{stat.value}</div>
            <div className="mt-2 text-sm leading-6 text-[var(--hero-text-muted)]">
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>

      <div className="mt-14 hidden text-sm text-[var(--hero-text-muted)] sm:flex">
        Scroll to review experience, skills, and shipping range.
      </div>
    </div>
  </section>
);
