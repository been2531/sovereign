#!/usr/bin/env bash
# Background server refresh: API fetches → recompute → build. Never aborts the server process.
# Skips each source if refreshed within REFRESH_MIN_INTERVAL_SEC (default 3h). State: scripts/cache/refresh_state.json
set -uo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
mkdir -p scripts/cache

INTERVAL="${REFRESH_MIN_INTERVAL_SEC:-10800}"
STATE="${REFRESH_STATE_PATH:-scripts/cache/refresh_state.json}"
FETCHED=0

warn() { echo "[refresh] WARN: $*" >&2; }
log() { echo "[refresh] $*"; }

if [[ -z "${SEC_UA:-}" ]]; then
  for f in "$ROOT/.sec_ua.local" "$ROOT/sec_ua.local"; do
    if [[ -f "$f" ]]; then
      line="$(grep -v '^[[:space:]]*#' "$f" | grep -v '^[[:space:]]*$' | head -1 | tr -d '\r')"
      if [[ -n "$line" ]]; then
        export SEC_UA="$line"
        break
      fi
    fi
  done
fi

if ! command -v python3 >/dev/null 2>&1; then
  warn "python3 not found — skip startup refresh"
  exit 0
fi

HAS_NODE=0
if command -v node >/dev/null 2>&1; then
  HAS_NODE=1
else
  warn "node not found — will skip recompute, research index, and build"
fi

is_fresh() {
  local key="$1"
  python3 - "$key" "$STATE" "$INTERVAL" <<'PY'
import json, sys, time
key, path, interval = sys.argv[1], sys.argv[2], int(sys.argv[3])
try:
    with open(path) as f:
        d = json.load(f)
    if time.time() - float(d.get(key, 0)) < interval:
        sys.exit(0)
except (FileNotFoundError, json.JSONDecodeError, TypeError, ValueError):
    pass
sys.exit(1)
PY
}

mark_done() {
  local key="$1"
  python3 - "$key" "$STATE" <<'PY'
import json, sys, time, os
key, path = sys.argv[1], sys.argv[2]
d = {}
try:
    with open(path) as f:
        d = json.load(f)
except (FileNotFoundError, json.JSONDecodeError):
    d = {}
d[key] = time.time()
os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
with open(path, "w") as f:
    json.dump(d, f, indent=2)
    f.write("\n")
PY
}

run_step() {
  local key="$1"
  shift
  if is_fresh "$key"; then
    log "skip $key (refreshed within ${INTERVAL}s)"
    return 0
  fi
  log "run $key"
  if "$@"; then
    mark_done "$key"
    FETCHED=1
  else
    warn "$key failed — using last saved data"
  fi
  return 0
}

if [[ -n "${SEC_UA:-}" ]]; then
  if is_fresh "sec"; then
    log "skip sec (refreshed within ${INTERVAL}s)"
  else
    log "run sec + milestones"
    ok=1
    python3 scripts/fetch_sec_snapshot.py || { warn "fetch_sec_snapshot failed"; ok=0; }
    python3 scripts/refresh_milestones.py || { warn "refresh_milestones failed"; ok=0; }
    if [[ "$ok" -eq 1 ]]; then
      mark_done "sec"
      FETCHED=1
    else
      warn "sec pipeline incomplete"
    fi
  fi
else
  log "SEC_UA unset — skip live SEC/milestones (optional: SEC_UA env or .sec_ua.local)"
  if [[ -f scripts/cache/sec_snapshot.json ]]; then
    python3 scripts/fetch_sec_snapshot.py --cached 2>/dev/null || warn "sec --cached failed"
  fi
fi

run_step clinical python3 scripts/fetch_clinical_snapshot.py
run_step kr python3 scripts/fetch_kr_proof.py
run_step prices python3 scripts/refresh_prices_snapshot.py
# SEC 주식 수·현금·차입·매출 → 시총·EV/매출·버틸힘 재료 (src/sec_val.js). 시세 다음에 돈다.
if [[ -n "${SEC_UA:-}" ]]; then
  run_step secval python3 scripts/sec_val.py
else
  python3 scripts/sec_val.py --cached 2>/dev/null || warn "sec_val --cached failed"
fi

if [[ "$HAS_NODE" -eq 1 ]]; then
  run_step research_index node scripts/research_repo_index.js
else
  log "skip research_index (no node)"
fi

if [[ "$HAS_NODE" -eq 0 ]]; then
  log "skip recompute+build (no node)"
elif [[ "$FETCHED" -eq 1 ]] || ! is_fresh "recompute"; then
  log "recompute scores + build index.html"
  if node scripts/recompute_scores_snapshot.js && python3 src/build.py; then
    mark_done "recompute"
    log "rebuild done — reload the browser tab for new data"
  else
    warn "recompute or build failed — last build still served"
  fi
else
  log "skip recompute+build (nothing fetched · recompute still fresh)"
fi

log "startup refresh finished"
