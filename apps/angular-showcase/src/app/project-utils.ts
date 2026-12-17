import type { Project, ProjectSummary } from '@showcase/contracts';

export function filterProjects(projects: Project[], query: string): Project[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return projects;
  return projects.filter((project) =>
    [project.name, project.owner, project.description ?? '']
      .join(' ')
      .toLowerCase()
      .includes(normalized),
  );
}

export function summarizeProjects(projects: Project[]): ProjectSummary {
  return {
    total: projects.length,
    inProgress: projects.filter((project) => project.status === 'In progress').length,
    completed: projects.filter((project) => project.status === 'Completed').length,
    planning: projects.filter((project) => project.status === 'Planning').length,
  };
}

export function isValidProjectDraft(name: string, owner: string): boolean {
  return name.trim().length >= 3 && owner.trim().length > 0;
}
