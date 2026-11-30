#!/usr/bin/env bash
# Arranca la web Espura desde la raíz del repo (estáticos + API contacto / SQLite).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
PORT="${PORT:-8765}"

if [[ ! -d "$ROOT/web" ]]; then
  echo "No existe $ROOT/web" >&2
  exit 1
fi

export PORT
exec python3 "$ROOT/serve.py"
