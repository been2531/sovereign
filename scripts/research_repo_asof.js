#!/usr/bin/env node
/**
 * as-of 되감기 기초: 회사 timeline에서 date≤as_of 이고 as_of_ok 인 이벤트 출력.
 *
 * 사용:
 *   node scripts/research_repo_asof.js <company_id> <YYYY-MM-DD>
 *   node scripts/research_repo_asof.js palantir 2026-06-01
 *   node scripts/research_repo_asof.js palantir 2026-06-01 --json
 *   node scripts/research_repo_asof.js palantir 2026-06-01 --include-blocked
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const RR = path.join(ROOT, 'research-repository');

function usage(msg) {
  if (msg) console.error(msg);
  console.error('usage: node scripts/research_repo_asof.js <company_id> <YYYY-MM-DD> [--json] [--include-blocked]');
  process.exit(msg ? 1 : 0);
}

function main() {
  const args = process.argv.slice(2);
  const jsonOut = args.includes('--json');
  const includeBlocked = args.includes('--include-blocked');
  const pos = args.filter((a) => !a.startsWith('--'));
  if (pos.length < 2) usage('company_id and as_of date required');
  const [companyId, asOf] = pos;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(asOf)) usage(`bad as_of date: ${asOf}`);

  const tlPath = path.join(RR, 'companies', companyId, 'timeline.jsonl');
  if (!fs.existsSync(tlPath)) {
    console.error(`no timeline for company_id=${companyId}`);
    process.exit(1);
  }
  const events = fs.readFileSync(tlPath, 'utf8')
    .split(/\n/)
    .filter((l) => l.trim())
    .map((l) => JSON.parse(l))
    .filter((e) => e.date && e.date <= asOf)
    .filter((e) => includeBlocked || e.as_of_ok !== false);

  if (jsonOut) {
    console.log(JSON.stringify({
      company_id: companyId,
      as_of: asOf,
      count: events.length,
      events,
    }, null, 2));
    return;
  }

  console.log(`# as-of ${asOf} · ${companyId} · ${events.length} events`);
  for (const e of events) {
    const flag = e.as_of_ok === false ? ' [blocked]' : '';
    console.log(`${e.date}  [${e.slot}/${e.status}/${e.source_class}]${flag}  ${e.claim}`);
    if (e.url) console.log(`         ${e.url}`);
  }
}

main();
