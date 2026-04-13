import { ContactSectionContent } from '../components/ContactSection';
import { PageIntro } from '../components/PageIntro';

export const ContactPage = () => (
  <>
    <PageIntro
      eyebrow="Contact"
      title="A direct page for recruiters, founders, and hiring managers."
      description="This route keeps the final step simple: role fit, contact options, and a message form that opens a ready-to-send email draft without additional setup."
      imageUrl="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1800&q=80"
      actions={[
        {
          label: 'LinkedIn',
          href: 'https://www.linkedin.com/in/darshan2551',
          external: true,
        },
        {
          label: 'Email directly',
          href: 'mailto:darshanaradhya20@gmail.com',
          external: true,
          variant: 'secondary',
        },
      ]}
    />

    <ContactSectionContent showHeading={false} />
  </>
);
