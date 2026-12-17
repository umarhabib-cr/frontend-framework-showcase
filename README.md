# Frontend Framework Showcase

A dark, responsive project-management workspace implemented twice: once with **Vue 3** and once with **Angular**. Both clients consume the same typed Express API and share a framework-neutral TypeScript contract.

## Applications

| App | Stack | Local URL | Purpose |
|---|---|---|---|
| Vue edition | Vue 3, TypeScript, Pinia, Vue Router, Vite | http://localhost:5173 | Composition API, store-driven state, route-based views |
| Angular edition | Angular 19, TypeScript, Signals, standalone components, Router | http://localhost:4200 | Dependency injection, reactive signals, template control flow |
| API | Node.js, Express, TypeScript | http://localhost:4000 | Shared REST API and in-memory sample data |

## Features

- Dashboard metrics for total, planning, in-progress and completed projects.
- Project listing with live search.
- Create projects with required-field validation.
- Update project status and delete projects.
- Shared REST API contract across both implementations.
- Responsive dark UI, accessible labels and semantic page structure.
- API health endpoint and consistent JSON error responses.
- GitHub Actions build pipeline and Docker Compose development environment.

## Requirements

- Node.js 20.11 or newer
- npm 10.2 or newer
- Docker Desktop (optional, for container-based development)

## Quick start

```bash
npm install
npm run dev:api
npm run dev:vue
npm run dev:angular
```

Open Vue at http://localhost:5173 or Angular at http://localhost:4200. API health: http://localhost:4000/api/health.

## Build and test

```bash
npm run build
npm run test:vue
```

The API currently stores data in memory for a zero-configuration portfolio demo. Restarting the API resets the sample dataset. For production use, replace the in-memory store with a database, add authentication/authorization, request rate limiting, structured logging, and environment-specific CORS policy.

## Architecture

- `apps/api`: Express REST API
- `apps/vue-showcase`: Vue 3 + Pinia + Vue Router
- `apps/angular-showcase`: Angular standalone components + Signals
- `packages/contracts`: Shared TypeScript domain types

This is a portfolio and learning showcase, not a production multi-tenant product. The two frontend applications are independently runnable and share the API contract/backend, not a cross-framework UI runtime.

## License

MIT. See [LICENSE](LICENSE).
