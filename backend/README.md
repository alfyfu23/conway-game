# Conway's Game of Life — Backend

A Django REST API backend for Conway's Game of Life. It provides user
authentication (JWT), and CRUD operations for game boards.

## Tech Stack

- Python 3.11+ / Django 5.1
- SQLite (default; swap for MySQL/PostgreSQL in production)
- uWSGI (production serving)

## Project Structure

```
backend/
├── conwaygame/        # Django project package (settings, urls, wsgi/asgi)
├── board/            # Core app: models, views, urls, tests
├── utils/            # Shared helpers (request, require, jwt, time)
├── manage.py
├── requirements.txt
└── start.sh
```

## API Endpoints

| Method | Path              | Description                          |
|--------|-------------------|--------------------------------------|
| GET    | `/startup`        | Health check                         |
| POST   | `/login`          | Register / login, returns a JWT      |
| GET    | `/boards`         | List all boards                      |
| POST   | `/boards`         | Create / update a board (auth)       |
| GET    | `/boards/<id>`    | Get a single board                   |
| DELETE | `/boards/<id>`    | Delete a board (owner only, auth)    |
| GET    | `/user/<userName>`| List boards of a user                |

### Response convention

Every JSON response carries a `code` field (`0` means success) and an `info`
field. Authenticated requests must send `Authorization: Bearer <token>`.

## Setup

```bash
# 1. Create and activate a conda environment (Python 3.11)
conda create -n django python=3.11 -y
conda activate django

# 2. Install dependencies
pip install -r requirements.txt

# 3. Initialize the database
python manage.py makemigrations board
python manage.py migrate
```

## Run (development)

```bash
conda activate django
python manage.py runserver
```

The API listens on http://localhost:8000. Visit http://localhost:8000/startup
to confirm it is up.

## Run (production, uWSGI)

```bash
DEPLOY=1 bash start.sh
```

## Test

```bash
python manage.py test          # built-in tests
sh test.sh                     # tests with coverage report
```

## Configuration

- `JWT_SECRET` — override the HMAC salt used to sign tokens.
- `DEPLOY` — set to disable `DEBUG` and run in production mode.
