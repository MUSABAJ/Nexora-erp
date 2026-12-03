# Nexora ERP

Browser-based ERP pilot (HR, Procurement, Inventory, Finance, Reporting) built as a 21-day internship project.
Stack: React + TypeScript + Vite + Tailwind (client), Node.js + Express 5 + TypeScript + Mongoose (server), MongoDB Atlas.

## Prerequisites
- Node.js 22 LTS and npm
- A MongoDB Atlas cluster (free tier is fine, it provides the replica set needed for transactions)

## Setup
```bash
git clone https://github.com/YOUR-USERNAME/nexora-erp.git
cd nexora-erp

# server
cd server
npm install
cp ../.env.example .env      # then edit .env
npm run dev                  # http://localhost:4000

# client (new terminal)
cd client
npm install
npm run dev                  # http://localhost:5173
```

## Useful URLs
- Health check: http://localhost:4000/api/v1/health
- API docs (Swagger): http://localhost:4000/api/docs

## Scripts
| Where | Command | Purpose |
|---|---|---|
| server | `npm run dev` | Start API with auto-reload |
| server | `npm test` | Run tests |
| server | `npm run typecheck` / `npm run build` | Type check / compile |
| client | `npm run dev` | Start Vite dev server |
| client | `npm run typecheck` / `npm run build` | Type check / production build |

## Project structure
See `docs/` and the SRS (Section 11.2). Work follows trunk-based development: short-lived branches, pull requests into `main`, Conventional Commits.

## Status
Day 1 deliverable (D1): repository, scaffolding, CI. Feature modules are added per the 21-day plan in the SRS.
