# Conway's Game of Life — Frontend

A Next.js web client for Conway's Game of Life. Users can draw patterns on a
50×50 grid, step the simulation forward, run auto-play, and save / browse /
delete saved boards.

## Tech Stack

- Next.js 15 + React 19 + TypeScript
- Redux Toolkit (state management)
- pnpm (package manager)
- Jest (unit tests) + ESLint (linting)

## Project Structure

```
frontend/
├── src/
│   ├── components/   # BoardUI, Square
│   ├── pages/        # index (board), login, list
│   ├── redux/        # auth & board slices, store
│   ├── utils/        # game logic, network wrapper, types
│   ├── constants/    # shared constants & strings
│   └── styles/
├── next.config.js
├── package.json
└── tsconfig.json
```

## Setup

```bash
pnpm install
```

## Development

```bash
pnpm dev
```

Open http://localhost:3000. The app proxies `/api/*` requests to the backend
(see `next.config.js`). Point it at your backend with the `BACKEND_URL`
environment variable (defaults to `http://localhost:8000`):

```bash
BACKEND_URL=http://localhost:8000 pnpm dev
```

## Build

```bash
pnpm build
pnpm start
```

## Test & Lint

```bash
pnpm test
pnpm lint
```
