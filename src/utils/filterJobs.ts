import type { Job } from '../types/Job';

export interface Filters {
  search: string;
  modality: string;
  seniority: string;
}

export function filterJobs(jobs: Job[], filters: Filters): Job[] {
  const search = filters.search.trim().toLowerCase();

  return jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search) ||
      job.company.toLowerCase().includes(search) ||
      job.technologies.some((technology) =>
        technology.toLowerCase().includes(search),
      );

    const matchesModality =
      filters.modality === '' || job.modality === filters.modality;

    const matchesSeniority =
      filters.seniority === '' || job.seniority === filters.seniority;

    return matchesSearch && matchesModality && matchesSeniority;
  });
}
