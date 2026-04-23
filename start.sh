#!/bin/bash
set -e

if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created .env from .env.example — edit GEMMA_BASE_URL if needed."
fi

export $(grep -v '^#' .env | xargs)

echo "Starting FastAPI backend on :8000..."
uvicorn backend.server:app --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

echo "Starting Next.js frontend on :3000..."
cd frontend && npm run dev &
FRONTEND_PID=$!

trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null" EXIT
wait
