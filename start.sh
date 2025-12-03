#!/bin/bash

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

cd "$SCRIPT_DIR/Backend"
dotnet run --project FootballManager.API/FootballManager.API.csproj &
BACKEND_PID=$!

sleep 3

cd "$SCRIPT_DIR/Frontend"
npm run dev &
FRONTEND_PID=$!

trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT
wait
