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
- Search and status filtering through the REST API.
- Shared API contract and consistent response envelopes.
- Responsive dark interface and accessible form labels.
- Configurable CORS origin through `CORS_ORIGIN`.
- API integration tests plus Vue and Angular unit tests.
- GitHub Actions builds all three applications and runs every test suite.

## Requirements

- Node.js 20.11+
- npm 10.2+

## Setup

```bash
npm install
npm run dev:api
# In another terminal:
npm run dev:vue
# In another terminal:
npm run dev:angular
```

Vue: http://localhost:5173 · Angular: http://localhost:4200 · API health: http://localhost:4000/api/health

## Build and test

```bash
npm run build
npm test
```

Individual checks are also available as `npm run build:api`, `npm run build:vue`, `npm run build:angular`, `npm run test:api`, `npm run test:vue` and `npm run test:angular`.

## Configuration

`PORT` defaults to `4000`. `CORS_ORIGIN` accepts a comma-separated allowlist. When `CORS_ORIGIN` is omitted, the demo API allows cross-origin requests for easy local development.

## Demo limitations

The API uses in-memory demo data; changes reset when the API restarts. This is a portfolio demonstration, not a production multi-user system. Before production use, add persistent storage, authentication and authorization, rate limiting, structured logging, strict deployment-specific CORS configuration, and deployment secrets management.

See [Architecture](docs/ARCHITECTURE.md) for implementation details. MIT licensed.
