import { PageIntro } from '../components/PageIntro';
import { ProjectsSection } from '../components/ProjectsSection';
import { featuredProjects } from '../data/portfolio';
import { useGithubProjects } from '../hooks/useGithubProjects';

export const ProjectsPage = () => {
  const { repoMap, isLoading, hasError } = useGithubProjects();

  return (
    <>
      <PageIntro
        eyebrow="Projects"
        title="Projects selected for hiring relevance, architecture signal, and execution depth."
        description="This route concentrates the repositories that best support Darshan’s candidacy for full-stack, backend, and software engineering roles. The emphasis is on system design, not just interface polish."
        imageUrl="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=80"
        actions={[
          {
            label: 'GitHub profile',
            href: 'https://github.com/Darshan2551',
            external: true,
          },
          { label: 'Contact', href: '/contact', variant: 'secondary' },
        ]}
        stats={[
          { value: `${featuredProjects.length}`, label: 'Curated featured repositories' },
          { value: 'Realtime', label: 'Strongest product theme' },
          { value: 'AI', label: 'Secondary product theme' },
          { value: 'Full-stack', label: 'Delivery model across projects' },
        ]}
      />

      <ProjectsSection
        repoMap={repoMap}
        isLoading={isLoading}
        hasError={hasError}
        showHeading={false}
      />
    </>
  );
};

