# Architecture

## Design

This repository implements one project-management domain in two independent frontend applications. Vue and Angular share the same API and TypeScript contract so their state, routing, component and template patterns can be compared without changing product behaviour.

## Request flow

1. A browser app calls the Express API over HTTP.
2. The API validates incoming project data and applies changes to its in-memory collection.
3. Responses use a `{ data }` envelope; errors use a `{ message }` envelope.
4. Vue uses Pinia and Composition API. Angular uses standalone components and Signals.

## Local development

Vite runs on 5173, Angular CLI on 4200 and Express on 4000. Demo data resets when the API process restarts.

## Production considerations

Add persistent storage, authentication and authorization, schema validation, rate limiting, observability, a strict CORS allowlist and deployment-specific environment variables before exposing the API publicly.
