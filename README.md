# it-portal-kth

Self-service IT portal for KTH. Browse IT services and submit/track IT support tickets.

Built with [Next.js](https://nextjs.org) (App Router) + React + TypeScript.

## Requirements

- Node.js 22 (the version used in CI and the Cloud Agent environment)
- npm

## Getting started

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Features

- **Services dashboard** (`/`) — overview of available IT services.
- **Support tickets** (`/tickets`) — submit a ticket and see it appear in the list.
- **Tickets API** (`/api/tickets`) — `GET` lists tickets, `POST` creates one with validation.

Tickets are stored in an in-memory store (`src/lib/tickets.ts`) that resets when
the server restarts. Replace this module with a database layer when persistence
is needed.

## Scripts

| Command             | Description                          |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Start the dev server (port 3000)     |
| `npm run build`     | Production build                     |
| `npm start`         | Serve the production build           |
| `npm run lint`      | Run ESLint                           |
| `npm run typecheck` | Type-check with `tsc --noEmit`       |
| `npm test`          | Run unit tests with Vitest           |

## API example

```bash
# List tickets
curl http://localhost:3000/api/tickets

# Create a ticket
curl -X POST http://localhost:3000/api/tickets \
  -H 'Content-Type: application/json' \
  -d '{"title":"Laptop will not boot","description":"Black screen on startup.","category":"hardware","priority":"high","requester":"me@kth.se"}'
```
