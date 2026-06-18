#!/usr/bin/env bash
#
# Start the full stack (Django backend + Next.js frontend) for local development.
#   - Backend: http://localhost:8000
#   - Frontend: http://localhost:3000
#
# Requires conda. A shared conda env named "django" is used for the backend.
#
set -e

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$ROOT_DIR/backend"
FRONTEND_DIR="$ROOT_DIR/frontend"
ENV_NAME="django"

BACKEND_PID=""

cleanup() {
    echo
    echo "==> Stopping services..."
    if [ -n "$BACKEND_PID" ]; then
        kill "$BACKEND_PID" 2>/dev/null || true
    fi
}
trap cleanup EXIT INT TERM

# Make conda available inside this script.
if ! command -v conda &>/dev/null; then
    echo "ERROR: conda was not found on PATH. Please install Miniconda/Anaconda first." >&2
    exit 1
fi
eval "$(conda shell.bash hook)"

# ---------------------------------------------------------------------------
# Backend
# ---------------------------------------------------------------------------
if ! conda env list | grep -q "^${ENV_NAME} "; then
    echo "==> Creating conda environment '${ENV_NAME}' (python=3.11)"
    conda create -n "$ENV_NAME" python=3.11 -y
fi
conda activate "$ENV_NAME"

echo "==> Setting up backend (Django) in conda env '${ENV_NAME}'"
pip install -q -r "$BACKEND_DIR/requirements.txt"

echo "==> Running database migrations"
(cd "$BACKEND_DIR" && python manage.py makemigrations board >/dev/null && python manage.py migrate >/dev/null)

echo "==> Starting backend on http://localhost:8000"
(cd "$BACKEND_DIR" && python manage.py runserver 0.0.0.0:8000) &
BACKEND_PID=$!

# Give the backend a moment to boot before the frontend starts hammering it.
sleep 2

# ---------------------------------------------------------------------------
# Frontend
# ---------------------------------------------------------------------------
echo "==> Setting up frontend (Next.js)"
(cd "$FRONTEND_DIR" && pnpm install --silent)

echo "==> Starting frontend on http://localhost:3000"
echo "==> Press Ctrl+C to stop both services."
cd "$FRONTEND_DIR" && pnpm dev
