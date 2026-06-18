# conway-game

A full-stack implementation of **Conway's Game of Life** with a Django REST
backend and a Next.js frontend.

Users can draw patterns on a 50×50 grid, run the simulation (manual steps or
auto-play), register / log in, and save / browse / delete their boards.

## Architecture

```
conway-game/
├── backend/    # Django 5.1 REST API (JWT auth, board CRUD), SQLite
│   ├── conwaygame/   # project package (settings, urls, wsgi/asgi)
│   ├── board/        # core app: models, views, urls, tests
│   └── utils/        # shared helpers (request, require, jwt, time)
├── frontend/   # Next.js 15 + React 19 + Redux Toolkit client
│   └── src/
│       ├── pages/        # index (board), login, list
│       ├── components/   # BoardUI, Square
│       ├── redux/        # auth & board slices
│       └── utils/        # game logic, network wrapper, types
└── dev.sh      # one-command local dev launcher
```

### How the two sides talk

The frontend calls relative `/api/*` endpoints. Next.js rewrites strip the
`/api` prefix and proxy the request to the backend (`next.config.js`):

| Frontend call            | → Backend route        |
|--------------------------|------------------------|
| `POST /api/login`        | `POST /login`          |
| `GET  /api/boards`       | `GET  /boards`         |
| `POST /api/boards`       | `POST /boards` (auth)  |
| `GET  /api/boards/<id>`  | `GET  /boards/<id>`    |
| `DELETE /api/boards/<id>`| `DELETE /boards/<id>`  |
| `GET  /api/user/<name>`  | `GET  /user/<name>`    |

Since the proxy is server-side, the browser sees same-origin requests and no
CORS configuration is required.

## Prerequisites

- [Miniconda](https://docs.conda.io/projects/miniconda/) / Anaconda (for the Python backend)
- Node.js 20+ and [pnpm](https://pnpm.io) (for the frontend)

## Quick start (local dev)

```bash
bash dev.sh
```

This script will:

1. create a conda environment named `django` (python=3.11) if missing and install backend dependencies,
2. run database migrations,
3. start the Django backend on http://localhost:8000,
4. install frontend dependencies with pnpm,
5. start the Next.js frontend on http://localhost:3000.

Open http://localhost:3000 and start playing. Press `Ctrl+C` to stop both.

## Manual setup

### Backend

```bash
cd backend
conda create -n django python=3.11 -y
conda activate django
pip install -r requirements.txt
python manage.py makemigrations board
python manage.py migrate
python manage.py runserver        # http://localhost:8000
```

### Frontend

```bash
cd frontend
pnpm install
pnpm dev                           # http://localhost:3000
```

## Configuration

| Variable       | Default                  | Description                                  |
|----------------|--------------------------|----------------------------------------------|
| `BACKEND_URL`  | `http://localhost:8000`  | Where the Next.js proxy forwards `/api/*` to |
| `JWT_SECRET`   | built-in dev salt        | HMAC salt used to sign JWT tokens            |
| `DEPLOY`       | unset                    | Set in production to disable Django `DEBUG`  |

## Testing

```bash
# Backend
cd backend && python3 manage.py test     # or: sh test.sh (with coverage)

# Frontend
cd frontend && pnpm test
```

## License

MIT
