// Checks that every backend function the app calls really exists on marmaroph.com.
// Runs on every change and every hour (see .github/workflows/backend-check.yml). It never creates or changes data.
import fs from 'fs';
import path from 'path';
const BASE = 'https://www.marmaroph.com/_functions/';
// Known and accepted: phone notifications are switched off in the app (PUSH_KEY is empty); communityPost is old code no screen uses.
const IGNORE = new Set(['pushSubscribe', 'practicePing', 'communityPost']);
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { if (['.git', 'node_modules', 'wix-velo', 'scripts', '.github'].includes(f.name)) continue; const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (/\.(html|js)$/.test(f.name)) files.push(p); } })('.');
const used = new Map();
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  const add = n => { if (!used.has(n)) used.set(n, new Set()); used.get(n).add(f); };
  for (const re of [/_functions\/([A-Za-z]\w+)/g, /\b[A-Z_]*API[A-Z_]*\s*\+\s*['"`]\/?([A-Za-z]\w+)/g, /['"`]\/((?:login|register)Member)['"`]/g, /['"`](couple[A-Z]\w+)['"`?]/g])
    for (const m of s.matchAll(re)) if (!/^coupleCard/.test(m[1])) add(m[1]);
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function call(method, name, body) {
  for (let i = 0; ; i++) {
    try { const r = await fetch(BASE + name, { method, headers: body ? { 'Content-Type': 'application/json' } : {}, body, signal: AbortSignal.timeout(25000) }); return { status: r.status, text: await r.text() }; }
    catch (e) { if (i >= 2) return { status: 0, text: String(e) }; await sleep(4000); }
  }
}
const there = r => r.status > 0 && (r.status !== 404 || r.text.trim() !== '');
const problems = [];
for (const [name, where] of [...used].sort()) {
  if (IGNORE.has(name)) continue;
  if (there(await call('OPTIONS', name)) || there(await call('GET', name))) { console.log('ok      ' + name); continue; }
  console.log('MISSING ' + name + '  used in ' + [...where].join(', ')); problems.push({ kind: 'missing', detail: name + ' (used in ' + [...where].slice(0, 3).join(', ') + ')' });
}
// Sign-in and sign-up must answer properly, not just exist
const isJson = r => { try { return !!JSON.parse(r.text).error; } catch { return false; } };
const li = await call('POST', 'loginMember', JSON.stringify({ email: 'check@marmaroph.invalid', password: 'not-a-real-password' }));
if (li.status !== 401 || !isJson(li)) problems.push({ kind: 'signin', detail: 'Log in answered ' + li.status + ' ' + li.text.slice(0, 120) });
const su = await call('POST', 'registerMember', JSON.stringify({ email: 'not-an-email', password: 'not-a-real-password' }));
if (su.status !== 400 || !isJson(su)) problems.push({ kind: 'signup', detail: 'Sign up answered ' + su.status + ' ' + su.text.slice(0, 120) });
console.log('log in ' + li.status + ', sign up ' + su.status);
if (problems.length) {
  console.error('\n' + problems.map(p => '✗ ' + p.kind + ': ' + p.detail).join('\n'));
  if (process.env.SEND_ALERT === 'true') for (const kind of new Set(problems.map(p => p.kind))) await call('POST', 'appAlert', JSON.stringify({ kind, detail: problems.filter(p => p.kind === kind).map(p => p.detail).join('; ') }));
  process.exit(1);
}
console.log('\nEverything the app needs is there (' + used.size + ' functions).');
