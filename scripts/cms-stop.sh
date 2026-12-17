#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
STATE_FILE="$ROOT/cms/.cms-start.state"

pid_alive() {
  local pid="$1"
  [ -n "$pid" ] || return 1
  kill -0 "$pid" 2>/dev/null || return 1
  local stat
  stat="$(ps -p "$pid" -o stat= 2>/dev/null | tr -d ' ')"
  [ -n "$stat" ] && [[ "$stat" != Z* ]]
}

port_listeners() {
  local port="$1"
  if command -v ss >/dev/null 2>&1; then
    ss -ltnpH "sport = :$port" 2>/dev/null | grep -oE 'pid=[0-9]+' | cut -d= -f2 | sort -u || true
  elif command -v lsof >/dev/null 2>&1; then
    lsof -nP -iTCP:"$port" -sTCP:LISTEN -t 2>/dev/null | sort -u || true
  fi
}

if [ ! -f "$STATE_FILE" ]; then
  echo "CMS is not running."
  exit 0
fi

# shellcheck disable=SC1090
. "$STATE_FILE"
PID="${CMS_START_PID:-}"
PGID="${CMS_START_PGID:-}"
PORT="${CMS_START_PORT:-}"

if ! pid_alive "$PID"; then
  rm -f "$STATE_FILE"
  echo "CMS is not running (removed stale state)."
  exit 0
fi

TARGETS="$PID"
if [ -n "$PORT" ]; then
  LISTENERS="$(port_listeners "$PORT")"
  if [ -n "$LISTENERS" ]; then
    TARGETS="$TARGETS"$'\n'"$LISTENERS"
  fi
fi
TARGETS="$(printf '%s\n' "$TARGETS" | tr ' ' '\n' | sed '/^$/d' | sort -u)"

echo "Stopping CMS${PORT:+ on port $PORT} (PID $(echo "$TARGETS" | tr '\n' ' ' | sed 's/ $//'))..."
if [ -n "$PGID" ] && [ "$PGID" = "$(ps -p "$PID" -o pgid= 2>/dev/null | tr -d ' ')" ]; then
  kill -TERM -- "-$PGID" 2>/dev/null || true
else
  # shellcheck disable=SC2086
  kill -TERM $TARGETS 2>/dev/null || true
fi

for _ in $(seq 1 50); do
  alive=""
  if [ -n "$PGID" ] && kill -0 -- "-$PGID" 2>/dev/null; then
    alive=1
  fi
  for pid in $TARGETS; do
    if pid_alive "$pid"; then
      alive=1
    fi
  done
  [ -z "$alive" ] && break
  sleep 0.2
done

if [ -n "$PGID" ] && kill -0 -- "-$PGID" 2>/dev/null; then
  kill -KILL -- "-$PGID" 2>/dev/null || true
fi
for pid in $TARGETS; do
  if pid_alive "$pid"; then
    kill -KILL "$pid" 2>/dev/null || true
  fi
done

rm -f "$STATE_FILE"
echo "CMS stopped."
