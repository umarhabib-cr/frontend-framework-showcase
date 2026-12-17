import express from 'express';
import cors from 'cors';
import { randomUUID } from 'node:crypto';

type ProjectStatus = 'Planning' | 'In progress' | 'Completed';
type ProjectPriority = 'Low' | 'Medium' | 'High';
interface Project { id: string; name: string; description: string; status: ProjectStatus; priority: ProjectPriority; owner: string; dueDate: string; createdAt: string }
interface CreateProjectInput { name: string; description: string; status: ProjectStatus; priority: ProjectPriority; owner: string; dueDate: string }

const app = express();
const port = Number(process.env.PORT ?? 4000);
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',').map(value => value.trim()) ?? true }));
app.use(express.json({ limit: '32kb' }));

let projects: Project[] = [
  { id: 'prj-101', name: 'Customer portal redesign', description: 'Refresh the customer workspace and improve onboarding.', status: 'In progress', priority: 'High', owner: 'Olivia Chen', dueDate: '2026-12-28', createdAt: '2026-12-02T09:00:00.000Z' },
  { id: 'prj-102', name: 'Analytics foundation', description: 'Create a reliable reporting layer for product metrics.', status: 'Planning', priority: 'Medium', owner: 'Noah Williams', dueDate: '2027-01-12', createdAt: '2026-12-04T09:00:00.000Z' },
  { id: 'prj-103', name: 'Design system v2', description: 'Standardise components, tokens and accessibility patterns.', status: 'Completed', priority: 'Low', owner: 'Ava Patel', dueDate: '2026-12-10', createdAt: '2026-11-20T09:00:00.000Z' },
  { id: 'prj-104', name: 'API observability', description: 'Add service health visibility and actionable alerts.', status: 'In progress', priority: 'High', owner: 'Liam Garcia', dueDate: '2027-01-05', createdAt: '2026-12-07T09:00:00.000Z' }
];

const statuses: ProjectStatus[] = ['Planning', 'In progress', 'Completed'];
const priorities: ProjectPriority[] = ['Low', 'Medium', 'High'];
const isValidDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
};

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'framework-showcase-api', timestamp: new Date().toISOString() }));
app.get('/api/stats', (_req, res) => res.json({ data: { total: projects.length, inProgress: projects.filter(p => p.status === 'In progress').length, completed: projects.filter(p => p.status === 'Completed').length, planning: projects.filter(p => p.status === 'Planning').length } }));
app.get('/api/projects', (req, res) => {
  const q = String(req.query.search ?? '').trim().toLowerCase();
  const status = String(req.query.status ?? '');
  if (status && !statuses.includes(status as ProjectStatus)) return res.status(400).json({ message: 'Invalid project status filter.' });
  const data = projects.filter(p => (!q || [p.name, p.owner, p.description].join(' ').toLowerCase().includes(q)) && (!status || p.status === status));
  res.json({ data });
});
app.post('/api/projects', (req, res) => {
  const body = req.body as Partial<CreateProjectInput>;
  if (typeof body.name !== 'string' || body.name.trim().length < 3 ||
      typeof body.owner !== 'string' || !body.owner.trim() ||
      typeof body.dueDate !== 'string' || !isValidDate(body.dueDate) ||
      !statuses.includes(body.status as ProjectStatus) ||
      !priorities.includes(body.priority as ProjectPriority) ||
      (body.description !== undefined && typeof body.description !== 'string')) {
    return res.status(400).json({ message: 'Invalid project input. Check name, owner, date, status and priority.' });
  }
  const item: Project = {
    id: `prj-${randomUUID().slice(0, 8)}`, name: body.name.trim(),
    description: (body.description ?? '').trim(), status: body.status!,
    priority: body.priority!, owner: body.owner.trim(), dueDate: body.dueDate,
    createdAt: new Date().toISOString()
  };
  projects = [item, ...projects];
  res.status(201).json({ data: item });
});
app.patch('/api/projects/:id/status', (req, res) => {
  const status = req.body?.status as ProjectStatus;
  if (!statuses.includes(status)) return res.status(400).json({ message: 'Invalid project status.' });
  const index = projects.findIndex(p => p.id === req.params.id);
  if (index < 0) return res.status(404).json({ message: 'Project not found.' });
  projects[index] = { ...projects[index], status };
  res.json({ data: projects[index] });
});
app.delete('/api/projects/:id', (req, res) => {
  const before = projects.length;
  projects = projects.filter(p => p.id !== req.params.id);
  if (before === projects.length) return res.status(404).json({ message: 'Project not found.' });
  res.status(204).send();
});
app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ message: 'Unexpected server error.' });
});

if (process.env.NODE_ENV !== 'test') app.listen(port, () => console.log(`Framework Showcase API listening on http://localhost:${port}`));
export default app;
