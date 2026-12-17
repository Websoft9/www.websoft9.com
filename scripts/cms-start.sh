#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ENV_FILE="$ROOT/.secrets/.env.cms"
STATE_FILE="$ROOT/cms/.cms-start.state"
BASE_PORT=9001
MAX_PORT=9999

if [ ! -f "$ENV_FILE" ]; then
  echo "Missing .secrets/.env.cms; run: make connector NAME=cms" >&2
  exit 1
fi

port_listeners() {
  local port="$1"
  if command -v ss >/dev/null 2>&1; then
    ss -ltnpH "sport = :$port" 2>/dev/null | grep -oE 'pid=[0-9]+' | cut -d= -f2 | sort -u || true
  elif command -v lsof >/dev/null 2>&1; then
    lsof -nP -iTCP:"$port" -sTCP:LISTEN -t 2>/dev/null | sort -u || true
  fi
}

port_in_use() {
  local port="$1"
  if command -v ss >/dev/null 2>&1; then
    [ -n "$(ss -ltnH "sport = :$port" 2>/dev/null || true)" ]
    return $?
  fi
  [ -n "$(port_listeners "$port")" ]
}

state_pid_is_cms() {
  local pid="$1"
  [ -n "$pid" ] || return 1
  kill -0 "$pid" 2>/dev/null || return 1
  local args
  args="$(ps -p "$pid" -o args= 2>/dev/null || true)"
  [[ "$args" == *"npm"*"start"* || "$args" == *"next"*"start"* || "$args" == *"next-server"* ]]
}

read_state() {
  STATE_PID=""
  STATE_PORT=""
  if [ -f "$STATE_FILE" ]; then
    # shellcheck disable=SC1090
    . "$STATE_FILE"
    STATE_PID="${CMS_START_PID:-}"
    STATE_PORT="${CMS_START_PORT:-}"
  fi
}

is_own_server() {
  local port="$1"
  read_state
  [ -n "$STATE_PID" ] && [ "$STATE_PORT" = "$port" ] || return 1
  state_pid_is_cms "$STATE_PID"
}

find_port() {
  local port="$BASE_PORT"
  CHOSEN_PORT=""
  RESTARTED=0
  while [ "$port" -le "$MAX_PORT" ]; do
    if ! port_in_use "$port"; then
      CHOSEN_PORT="$port"
      return 0
    fi
    if is_own_server "$port"; then
      local answer=""
      echo "CMS is already running on http://localhost:$port (PID $STATE_PID)." >&2
      if [ -t 0 ]; then
        read -r -p "Restart it? [y/N] " answer || true
      else
        echo "Non-interactive shell; keeping the existing server. Use 'make cms-stop' to stop it." >&2
      fi
      case "$answer" in
        y|Y|yes|YES)
          bash "$ROOT/scripts/cms-stop.sh" >&2
          RESTARTED=1
          return 0
          ;;
        *)
          echo "Keeping existing CMS server on http://localhost:$port" >&2
          exit 0
          ;;
      esac
    fi
    local owners
    owners="$(port_listeners "$port" | tr '\n' ' ' | sed 's/ $//')"
    echo "Port $port is in use${owners:+ by PID $owners}; trying next port..." >&2
    port=$((port + 1))
  done
  echo "No free port found between $BASE_PORT and $MAX_PORT" >&2
  exit 1
}

# Remove stale state from a crashed previous run.
read_state
if [ -n "$STATE_PID" ] && ! state_pid_is_cms "$STATE_PID"; then
  rm -f "$STATE_FILE"
fi

while true; do
  find_port
  # After stopping our own server, rescan from the base port.
  [ "$RESTARTED" = 1 ] && continue
  PORT="$CHOSEN_PORT"
  break
done

set -a
# shellcheck disable=SC1090
. "$ENV_FILE"
set +a

cd "$ROOT/cms"
echo "Starting CMS on http://localhost:$PORT"

if command -v setsid >/dev/null 2>&1; then
  setsid env NODE_OPTIONS=--no-deprecation npm run start -- -p "$PORT" &
else
  env NODE_OPTIONS=--no-deprecation npm run start -- -p "$PORT" &
fi
SERVER_PID=$!

cleanup() {
  rm -f "$STATE_FILE"
}
on_signal() {
  kill -TERM -- "-$SERVER_PID" 2>/dev/null || kill "$SERVER_PID" 2>/dev/null || true
  exit 130
}
trap cleanup EXIT
trap on_signal INT TERM

cat > "$STATE_FILE" <<EOF
CMS_START_PID=$SERVER_PID
CMS_START_PGID=$SERVER_PID
CMS_START_PORT=$PORT
EOF

status=0
wait "$SERVER_PID" || status=$?
# Treat a clean or externally requested (SIGTERM from cms-stop) shutdown as success.
if [ "$status" -eq 143 ]; then
  exit 0
fi
exit "$status"
