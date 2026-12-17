import { describe, expect, it } from 'vitest';
import type { Project } from '@showcase/contracts';
import { filterProjects, isValidProjectDraft, summarizeProjects } from './project-utils';

const projects: Project[] = [
  { id: '1', name: 'Website redesign', description: 'Public marketing site', owner: 'Ava', dueDate: '2027-01-15', priority: 'High', status: 'In progress', createdAt: '2026-12-01' },
  { id: '2', name: 'Mobile app', description: 'Customer experience', owner: 'Noah', dueDate: '2027-02-01', priority: 'Medium', status: 'Planning', createdAt: '2026-12-02' },
  { id: '3', name: 'API migration', description: 'Move legacy endpoints', owner: 'Mia', dueDate: '2026-12-20', priority: 'Low', status: 'Completed', createdAt: '2026-11-01' },
];

describe('Angular project utilities', () => {
  it('filters by project name, owner, and description without case sensitivity', () => {
    expect(filterProjects(projects, 'WEBSITE')).toHaveLength(1);
    expect(filterProjects(projects, 'noah')[0]?.id).toBe('2');
    expect(filterProjects(projects, 'legacy')[0]?.id).toBe('3');
  });

  it('returns all projects for an empty or whitespace query', () => {
    expect(filterProjects(projects, '  ')).toHaveLength(3);
  });

  it('summarizes each project status accurately', () => {
    expect(summarizeProjects(projects)).toEqual({
      total: 3, inProgress: 1, completed: 1, planning: 1,
    });
  });

  it('validates trimmed project names and owners', () => {
    expect(isValidProjectDraft(' App ', ' Omar ')).toBe(true);
    expect(isValidProjectDraft('ab', 'Omar')).toBe(false);
    expect(isValidProjectDraft('App', '   ')).toBe(false);
  });
});
