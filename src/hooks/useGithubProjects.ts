import { useEffect, useState } from 'react';
import { featuredProjects } from '../data/portfolio';

export type GithubRepo = {
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
};

export const useGithubProjects = () => {
  const [repoMap, setRepoMap] = useState<Record<string, GithubRepo>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    const loadRepos = async () => {
      try {
        const repos = await Promise.all(
          featuredProjects.map(async (project) => {
            const response = await fetch(
              `https://api.github.com/repos/Darshan2551/${project.repo}`,
            );

            if (!response.ok) {
              throw new Error(`GitHub request failed for ${project.repo}`);
            }

            return (await response.json()) as GithubRepo;
          }),
        );

        if (!isCancelled) {
          const nextRepoMap = Object.fromEntries(
            repos.map((repo) => [repo.name, repo]),
          );
          setRepoMap(nextRepoMap);
          setHasError(false);
        }
      } catch (error) {
        if (!isCancelled) {
          console.error(error);
          setHasError(true);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    void loadRepos();

    return () => {
      isCancelled = true;
    };
  }, []);

  return { repoMap, isLoading, hasError };
};
