import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';

process.env.NODE_ENV = 'test';
const { default: app } = await import('./index.js');
let server: ReturnType<typeof app.listen>;
let baseUrl = '';

before(async () => {
  server = app.listen(0);
  await new Promise<void>(resolve => server.once('listening', resolve));
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('Test server did not bind to a TCP port.');
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
});

describe('Project API', () => {
  it('reports service health', async () => {
    const response = await fetch(`${baseUrl}/api/health`);
    const body = await response.json() as { status: string; service: string };
    assert.equal(response.status, 200);
    assert.equal(body.status, 'ok');
    assert.equal(body.service, 'framework-showcase-api');
  });

  it('returns consistent project summary counts', async () => {
    const response = await fetch(`${baseUrl}/api/stats`);
    const body = await response.json() as { data: { total: number; inProgress: number; planning: number; completed: number } };
    assert.equal(response.status, 200);
    assert.equal(body.data.total, body.data.inProgress + body.data.planning + body.data.completed);
  });

  it('filters projects by search and status', async () => {
    const response = await fetch(`${baseUrl}/api/projects?search=customer&status=In%20progress`);
    const body = await response.json() as { data: Array<{ name: string }> };
    assert.equal(response.status, 200);
    assert.equal(body.data.length, 1);
    assert.equal(body.data[0].name, 'Customer portal redesign');
  });

  it('rejects invalid project data including impossible calendar dates', async () => {
    const response = await fetch(`${baseUrl}/api/projects`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: 'Bad date', owner: 'Test', dueDate: '2026-02-31', status: 'Planning', priority: 'Low' })
    });
    assert.equal(response.status, 400);
  });

  it('creates, updates and deletes a project', async () => {
    const created = await fetch(`${baseUrl}/api/projects`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: '  Test project  ', owner: '  Test owner ', dueDate: '2027-02-10', status: 'Planning', priority: 'High', description: '  Integration test  ' })
    });
    assert.equal(created.status, 201);
    const createdBody = await created.json() as { data: { id: string; name: string; description: string } };
    assert.equal(createdBody.data.name, 'Test project');
    assert.equal(createdBody.data.description, 'Integration test');

    const updated = await fetch(`${baseUrl}/api/projects/${createdBody.data.id}/status`, {
      method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ status: 'Completed' })
    });
    assert.equal(updated.status, 200);
    const updatedBody = await updated.json() as { data: { status: string } };
    assert.equal(updatedBody.data.status, 'Completed');

    const deleted = await fetch(`${baseUrl}/api/projects/${createdBody.data.id}`, { method: 'DELETE' });
    assert.equal(deleted.status, 204);
    const missing = await fetch(`${baseUrl}/api/projects/${createdBody.data.id}`);
    assert.equal(missing.status, 200);
    const missingBody = await missing.json() as { data: unknown[] };
    assert.equal(missingBody.data.length, 0);
  });

  it('returns 404 when updating or deleting an unknown project', async () => {
    const update = await fetch(`${baseUrl}/api/projects/not-a-project/status`, {
      method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ status: 'Completed' })
    });
    const remove = await fetch(`${baseUrl}/api/projects/not-a-project`, { method: 'DELETE' });
    assert.equal(update.status, 404);
    assert.equal(remove.status, 404);
  });
});
