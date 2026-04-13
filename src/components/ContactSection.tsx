import { motion } from 'framer-motion';
import {
  BriefcaseBusiness,
  FolderGit2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import { profile, socialLinks } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const iconMap = {
  GitHub: FolderGit2,
  LinkedIn: BriefcaseBusiness,
  Email: Mail,
};

export const ContactSection = () => {
  return <ContactSectionContent showHeading />;
};

type ContactSectionContentProps = {
  showHeading?: boolean;
};

export const ContactSectionContent = ({
  showHeading = true,
}: ContactSectionContentProps) => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio inquiry from ${formState.name || 'a recruiter'}`,
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`,
    );

    setStatusMessage('Opening your mail client with a prefilled draft.');
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-spacing">
      <div className="container-shell">
        {showHeading ? (
          <SectionHeading
            eyebrow="Contact"
            title="Built to make follow-up easy when the portfolio has done its job."
            description="Every major section is designed to be recruiter-friendly in under ten seconds, but the final step still matters: clean contact paths, direct links, and a simple way to start the conversation."
          />
        ) : null}

        <div className={`${showHeading ? 'mt-14' : ''} grid gap-8 lg:grid-cols-[0.9fr_1.1fr]`}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-5"
          >
            <div className="surface-panel">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Best fit roles
              </p>
              <p className="mt-4 text-lg leading-8 text-[var(--text-secondary)]">
                Full-Stack Developer, Backend Developer, Software Engineer, and
                web development roles with strong API or system-building scope.
              </p>
            </div>

            <div className="surface-panel">
              <div className="flex items-center gap-3 text-[var(--text-primary)]">
                <MapPin className="h-5 w-5 text-[var(--accent)]" />
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  Location
                </span>
              </div>
              <p className="mt-4 text-lg leading-8 text-[var(--text-secondary)]">
                {profile.location}
              </p>
            </div>

            <div className="grid gap-4">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.label as keyof typeof iconMap];

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.label === 'Email' ? undefined : '_blank'}
                    rel={link.label === 'Email' ? undefined : 'noreferrer'}
                    className="surface-panel flex items-center justify-between gap-4 !p-5 transition duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)]">
                        <Icon className="h-5 w-5 text-[var(--text-primary)]" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                          {link.label}
                        </p>
                        <p className="mt-1 text-base text-[var(--text-primary)]">
                          {link.value}
                        </p>
                      </div>
                    </div>
                    <Send className="h-4 w-4 text-[var(--text-muted)]" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            onSubmit={handleSubmit}
            className="surface-panel space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-medium text-[var(--text-secondary)]">
                  Name
                </span>
                <input
                  required
                  value={formState.name}
                  onChange={(event) =>
                    setFormState((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  className="form-input"
                  placeholder="Your name"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-[var(--text-secondary)]">
                  Email
                </span>
                <input
                  required
                  type="email"
                  value={formState.email}
                  onChange={(event) =>
                    setFormState((current) => ({
                      ...current,
                      email: event.target.value,
                    }))
                  }
                  className="form-input"
                  placeholder="you@example.com"
                />
              </label>
            </div>

            <label className="space-y-2">
              <span className="text-sm font-medium text-[var(--text-secondary)]">
                Message
              </span>
              <textarea
                required
                rows={7}
                value={formState.message}
                onChange={(event) =>
                  setFormState((current) => ({
                    ...current,
                    message: event.target.value,
                  }))
                }
                className="form-input min-h-[180px] resize-y"
                placeholder="Tell Darshan about the role, team, or project."
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm leading-6 text-[var(--text-muted)]" aria-live="polite">
                {statusMessage || 'This form opens a prefilled email draft in your default mail client.'}
              </p>
              <button type="submit" className="primary-button">
                Start Conversation
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
