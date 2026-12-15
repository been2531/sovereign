#!/usr/bin/env bash
# Full manual refresh (includes npm test). Server startup uses scripts/startup_refresh.sh instead.
# Philosophy axis *text* in data.js is not auto-edited; scores/bands/pf/leap recompute from refreshed numerics.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
LOG="${WEEKLY_REFRESH_LOG:-/tmp/weekly_refresh.log}"
: > "$LOG"

log() { echo "[$(date -Iseconds)] $*" | tee -a "$LOG"; }

log "=== weekly refresh start ==="

if [[ -n "${SEC_UA:-}" ]]; then
  log "SEC fetch + milestones (SEC_UA set)"
  python3 scripts/fetch_sec_snapshot.py 2>&1 | tee -a "$LOG" || log "WARN: fetch_sec_snapshot failed"
  python3 scripts/refresh_milestones.py 2>&1 | tee -a "$LOG" || log "WARN: refresh_milestones failed"
else
  log "SKIP SEC + milestones — SEC_UA secret not set (SEC EDGAR requires contact User-Agent)"
  if [[ -f scripts/cache/sec_snapshot.json ]]; then
    python3 scripts/fetch_sec_snapshot.py --cached 2>&1 | tee -a "$LOG" || true
  fi
fi

python3 scripts/fetch_clinical_snapshot.py 2>&1 | tee -a "$LOG" || log "WARN: clinical snapshot failed"
python3 scripts/fetch_kr_proof.py 2>&1 | tee -a "$LOG" || log "WARN: kr_proof failed"

log "Yahoo prices + analyst targets (prices.js)"
python3 scripts/refresh_prices_snapshot.py 2>&1 | tee -a "$LOG" || log "WARN: refresh_prices_snapshot failed"

if command -v node >/dev/null; then
  node scripts/research_repo_index.js 2>&1 | tee -a "$LOG" || log "WARN: research_repo_index failed"
fi

log "Recompute scores (deterministic VM)"
node scripts/recompute_scores_snapshot.js 2>&1 | tee -a "$LOG"

log "Build index.html"
npm run build 2>&1 | tee -a "$LOG"

log "Unit tests"
npm test 2>&1 | tee -a "$LOG"

log "=== weekly refresh done ==="
