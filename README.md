# Nova Admin Dashboard

Responsive React dashboard with animated KPI charts, a filterable inventory grid,
user management with Zod validation, order history, and dark mode.

Live demo: _add your Vercel URL_
API (JSON Server on Render): _add your Render URL_

## Tech stack

React, Vite, Tailwind CSS, Zustand, React Query, Axios, React Router v6,
React Hook Form + Zod, Recharts, Lucide React, Jest + React Testing Library.

## Features

- Dashboard: animated KPI cards (Revenue, Orders, Users) and revenue and sales trend charts
- Inventory: debounced search, category filter, sortable columns, pagination, stock badges
- Users: add, edit and delete with Zod validation, modals, toasts and optimistic delete
- Orders: history with status badges and a status filter
- Dark and light mode, skeleton loaders, error states with retry, protected routes, lazy loading

## Setup

1. Install Node.js 18 or newer
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env` (the default points to `http://localhost:3001`)
4. Start the mock API and the app together: `npm run dev:all`
5. Open http://localhost:5173 and click **Sign in as Demo Admin**

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start Vite |
| `npm run api` | Start JSON Server on port 3001 |
| `npm run dev:all` | Start both |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm test` | Run the Jest test suite |

## Environment variables

| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL of the REST API |

## Project structure

```text
src/
  api/          Axios client and React Query hooks
  components/
    ui/         Reusable UI atoms (Button, Card, Badge, Modal, ...)
    layout/     Layout, Sidebar, Header
    users/      UserForm
  hooks/        useCountUp, useDebounce
  pages/        Dashboard, Inventory, Users, Orders, Login, NotFound
  routes/       ProtectedRoute auth guard
  schemas/      Zod schemas
  store/        Zustand store (theme, auth, notifications)
db.cjs          Mock API data for JSON Server
```

## Architecture notes

Pages are lazy loaded so charts only download with the Dashboard. Server data is
cached by React Query with an optimistic delete. UI state lives in Zustand. Theme
colors are CSS variables switched by a `dark` class on the html element.

## Deployment

- API: Render web service, build `npm install`, start `npx json-server db.cjs --host 0.0.0.0 --port $PORT`
- App: Vercel, framework preset Vite, environment variable `VITE_API_URL` set to the Render URL

## Screenshots

_Add light, dark and mobile screenshots, plus Lighthouse and test results._
# Dashboard
Dashboard
