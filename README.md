# Patient Benefits & EOB Dashboard

A simple web app for viewing patients, their dental insurance benefits, and Explanation of Benefits (EOB) records with a basic analysis view.

## Stack

- **Frontend:** React 18 + Vite + React Router v6
- **Backend:** Node.js + Express (serves mock data over a REST API)
- **Styling:** Plain CSS with CSS variables (no framework, no design system dependency)

## Project structure

```
patient-eob-dashboard/
├── server/                    # Express API
│   ├── index.js               # Routes
│   └── data.json              # Mock dataset (from the prompt)
└── client/                    # Vite + React frontend
    └── src/
        ├── App.jsx            # Shell with header + <Outlet />
        ├── main.jsx           # Router setup
        ├── api.js             # Centralised fetch client
        ├── styles.css
        ├── components/
        │   ├── StatusBadge.jsx
        │   └── AsyncBoundary.jsx
        ├── utils/format.js    # Currency + date formatters
        └── pages/
            ├── PatientList.jsx
            ├── PatientDetail.jsx
            └── EOBAnalysis.jsx
```

## Routes

| Path | Page |
|------|------|
| `/` | Patient list |
| `/patients/:id` | Patient detail (info, benefits, EOB list) |
| `/patients/:id/eobs/:eobId` | EOB analysis |

## API endpoints

| Method | Path | Returns |
|--------|------|---------|
| `GET` | `/api/patients` | Slim list of patients for the index page |
| `GET` | `/api/patients/:id` | Full patient record with benefits and EOBs |
| `GET` | `/api/patients/:id/eobs/:eobId` | Single EOB with analysis |

The Vite dev server proxies `/api/*` to the Express server on port 4000, so the frontend can call relative URLs.

## Running locally

Requires **Node.js 18+** (uses native `fetch` and ESM).

```bash
# 1. Install dependencies (root, server, client)
npm install
npm run install:all

# 2. Start both server and client in parallel
npm run dev
```

Then open **http://localhost:5173**.

The API is served on **http://localhost:4000** — try 
[http://localhost:4000/api/patients](http://localhost:4000/api/patients) 
to see the patient list endpoint.

### Running them separately

```bash
# Terminal 1
cd server && npm install && npm run dev

# Terminal 2
cd client && npm install && npm run dev
```

## What I'd improve with more time

- **Data layer:** Move the in-memory JSON to SQLite (or Postgres) with Prisma. The `patient → benefits → eobs → analysis` shape maps cleanly to a relational model and would unlock querying by status, payer, or date range.
- **Type safety & validation:** Migrate to TypeScript and validate API responses at the client boundary with Zod, so server and client can't drift.
- **Caching & loading UX:** Use React Query for cache and stale-while-revalidate, plus skeleton rows so the layout doesn't jump.
- **UX:** Filtering and search on the patient list, sortable columns, and breadcrumbs across detail pages.
- **Accessibility:** Proper focus styles on rows, keyboard navigation, and ARIA labels on status badges.
- **Tests:** Vitest + React Testing Library for components and supertest for the Express endpoints.
- **Analysis view:** Today the analysis is static text from the dataset. With more time I'd build a rules-based engine keyed on procedure code, denial reason, and benefits state — and only later explore AI-assisted suggestions with proper validation and guardrails (important in a healthcare/insurance context).
