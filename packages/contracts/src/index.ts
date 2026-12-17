export type ProjectStatus = 'Planning' | 'In progress' | 'Completed';
export type ProjectPriority = 'Low' | 'Medium' | 'High';
export interface Project { id: string; name: string; description: string; status: ProjectStatus; priority: ProjectPriority; owner: string; dueDate: string; createdAt: string; }
export interface CreateProjectInput { name: string; description: string; status: ProjectStatus; priority: ProjectPriority; owner: string; dueDate: string; }
export interface ProjectSummary { total: number; inProgress: number; completed: number; planning: number; }
export interface ApiError { message: string; statusCode?: number; }