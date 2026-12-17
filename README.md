# Multi-Framework Frontend Showcase

A dark, responsive project-management workspace implemented independently in **Vue 3** and **Angular 19**. Both clients consume the same typed Express REST API and shared TypeScript domain contract.

## Applications

| App | Stack | Local URL |
|---|---|---|
| Vue edition | Vue 3, TypeScript, Pinia, Vue Router, Vite | http://localhost:5173 |
| Angular edition | Angular 19, TypeScript, standalone components, Signals, HttpClient | http://localhost:4200 |
| API | Node.js, Express, TypeScript | http://localhost:4000 |

## Features

- Dashboard with total, planning, in-progress and completed metrics.
- Project directory with live search.
- Create projects with client and server validation.
- Change project status and delete projects.
- Shared API contract and consistent response envelopes.
- Responsive dark interface and accessible form labels.
- Docker-free local setup; Docker support can be added for deployment scenarios.

## Requirements

- Node.js 20.11+
- npm 10.2+

## Setup

```bash
npm install
npm run dev:api
npm run dev:vue
# In another terminal:
npm run dev:angular
```

Vue: http://localhost:5173 · Angular: http://localhost:4200 · API health: http://localhost:4000/api/health

## Build and test

```bash
npm run build:api
npm run build:vue
npm run build:angular
npm run test:vue
npm run test:angular
# Run both suites
npm test
```

The API uses in-memory demo data; changes reset when the API restarts. For production, add persistent storage, authentication/authorization, rate limiting, structured logging and a strict CORS allowlist.

See [Architecture](docs/ARCHITECTURE.md) for implementation details. MIT licensed.
