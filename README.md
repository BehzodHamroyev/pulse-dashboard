# Pulse: Sales Analytics Dashboard

A demo analytics dashboard built with **React, TypeScript, Recharts and TanStack**. It shows how I build data-heavy interfaces: KPIs, charts, a filterable data table, live updates and role-based access, with loading, empty and error states handled on every screen.

**Live demo:** https://behzodhamroyev.github.io/pulse-dashboard/

> **Demo project.** All data is generated in the browser from a fixed seed. There are no real customers, orders or backend.

![Pulse dashboard overview, dark mode](docs/screenshots/upwork-cover.jpg)

## Features

- **KPI cards** with change against the previous period (revenue, orders, average order, refund rate)
- **Charts**: revenue over time, revenue by channel (donut), by category (bars), top regions
- **Filters** for period (7 / 30 / 90 days), channel and region, shared by every page and saved between visits
- **Live orders**: a simulated WebSocket stream pushes a new order every few seconds; the KPIs and charts refresh on their own without a page reload
- **Orders table**: search, sorting, pagination, CSV export of the filtered rows, refunds (TanStack Table)
- **Roles**: Admin, Analyst and Viewer. Each sees a different dashboard: viewers get masked customer names and no export, only admins can refund orders and manage the team
- **Dark mode** that follows the system setting and remembers your choice, with no flash on load
- **Every state handled**: skeletons while loading, empty results, and an error state with retry (open the app with `?fail` in the URL to see it)
- **Responsive** from phone to wide desktop

| Light mode | Orders table |
|---|---|
| ![Overview, light mode](docs/screenshots/overview-light.jpg) | ![Orders table](docs/screenshots/orders-dark.jpg) |

## Tech stack

| Area | Choice |
|---|---|
| UI | React 19, TypeScript (strict), Tailwind CSS v4 |
| Build | Vite |
| Server state | TanStack Query (caching, background refetch, mutations) |
| Table | TanStack Table v8 |
| Charts | Recharts 3 |
| Client state | Zustand (theme, role, filters; persisted) |
| Dates | date-fns |
| Tests | Vitest |

## How it is built

- **A fake API with real behaviour.** `src/api/client.ts` adds network latency and can fail on purpose, so the UI is written exactly as it would be against a real backend.
- **Live events trigger a refetch.** A new order does not patch the cache by hand: it marks the dashboard and orders queries stale, and TanStack Query refetches them (at most every 10 seconds). The old numbers stay on screen while new ones load.
- **Money in integer cents.** Amounts are stored as integers and formatted only at the edge, so totals never drift because of floating point.
- **Pure, tested metrics.** KPI, time series and grouping logic lives in `src/lib/metrics.ts` as plain functions with unit tests.
- **Permissions in one place.** `src/lib/permissions.ts` maps roles to permissions; components ask `can(role, permission)` instead of checking role names.
- **Smaller first load.** Each page is lazy-loaded, so the charts library is downloaded only with the overview.

## Project structure

```
src/
├── api/          fake API client and query keys
├── data/         seeded data generator, in-memory store, live stream
├── lib/          metrics, formatting, permissions, CSV (pure functions + tests)
├── store/        persisted UI settings (Zustand)
├── hooks/        data and UI hooks
├── components/   layout, controls and shared UI pieces
└── features/     overview, orders and team pages
```

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # unit tests
npm run build      # type check + production build
```

## Author

Built by Behzod Hamroyev, software engineer (React, Next.js, TypeScript). More work: [github.com/BehzodHamroyev](https://github.com/BehzodHamroyev).
