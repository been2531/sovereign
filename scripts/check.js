#!/usr/bin/env node
/**
 * 한 번에 돌리는 AUTO 검사 (RULES.md의 AUTO 항목 전부).  사용: npm run check [-- --only copy_lint,ui_rules_lint] [-- --serial]
 * 순서: 빌드 일치 → 단위 테스트 → 브라우저 검사(문구·화면 규칙·팔레트·대비·레이아웃·글자 맞춤, 병렬)
 * 실패한 검사는 규칙 이름과 걸린 글을 그대로 보여 주고, 마지막에 요약을 찍는다. 하나라도 실패하면 종료코드 1.
 * 환경변수: PYTHON(기본 python3) · CHROME(브라우저 경로, 선택) · CHECK_JOBS(병렬 수, 기본 3)
 */
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const ROOT = path.join(__dirname, '..');
const PY = process.env.PYTHON || 'python3';
const JOBS = Math.max(1, +process.env.CHECK_JOBS || 3);
const args = process.argv.slice(2);
const only = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',') : null;
const serial = args.includes('--serial');
const sha = f => crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex');

const results = [];
function runCmd(name, cmd, argv) {
  return new Promise(res => {
    const t0 = Date.now();
    const p = spawn(cmd, argv, { cwd: ROOT, env: process.env });
    let out = '';
    p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d);
    p.on('error', e => { out += String(e); });
    p.on('close', code => res({ name, code: code === null ? 1 : code, out, sec: ((Date.now() - t0) / 1000).toFixed(0) }));
  });
}
function show(r) {
  console.log(`\n${r.code ? '✗' : '✓'} ${r.name} (${r.sec}s)`);
  if (r.code) console.log(r.out.trim().split('\n').slice(-120).map(l => '    ' + l).join('\n'));
}
(async () => {
  const want = n => !only || only.includes(n);
  // 1) index.html이 src와 같은지 (빌드 안 하고 커밋하면 화면 검사가 옛 화면을 본다)
  if (want('build')) {
    const idx = path.join(ROOT, 'index.html'), before = sha(idx);
    const r = await runCmd('build', PY, ['src/build.py']);
    if (!r.code && sha(idx) !== before) { r.code = 1; r.out = '[빌드 일치] index.html이 src/ 와 다릅니다. npm run build 를 하고 index.html도 함께 커밋하세요.'; }
    results.push(r); show(r);
  }
  // 2) 단위 테스트
  if (want('test')) { const r = await runCmd('test', 'npm', ['test', '--silent']); results.push(r); show(r); }
  // 3) 브라우저 검사
  const browser = [
    ['copy_lint', ['scripts/copy_lint.py']],
    ['ui_rules_lint', ['scripts/ui_rules_lint.py']],
    ['palette_qa', ['scripts/palette_qa.py']],
    ['contrast_qa', ['scripts/contrast_qa.py', 'both']],
    ['layout_qa', ['scripts/layout_qa.py']],
    ['textfit_qa', ['scripts/textfit_qa.py']],
  ].filter(([n]) => want(n));
  const queue = browser.slice();
  const worker = async () => { while (queue.length) { const [n, a] = queue.shift(); const r = await runCmd(n, PY, a); results.push(r); show(r); } };
  await Promise.all(Array.from({ length: serial ? 1 : JOBS }, worker));
  const failed = results.filter(r => r.code);
  console.log('\n──────── 요약 ────────');
  results.forEach(r => console.log(`${r.code ? '✗ 실패' : '✓ 통과'}  ${r.name}`));
  console.log(failed.length ? `\n실패 ${failed.length}개: ${failed.map(r => r.name).join(', ')}  — 규칙 설명은 RULES.md` : '\n모든 AUTO 검사 통과. MANUAL 항목은 PR 체크리스트로 확인하세요.');
  process.exit(failed.length ? 1 : 0);
})();
