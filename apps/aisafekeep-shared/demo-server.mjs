// © 2026 SP Data Consultancy Ltd. Demo server for the AI SafeKeep help clips. Demo data only.
//
// Runs the real AI SafeKeep Worker code (the ai-pack repo, from APP_CODE) in Node, with a fresh in-memory
// database. It is started with no secrets, no database binding, no email token and no Stripe, its app
// address is localhost, and every outgoing request is refused, so nothing here can reach the live app, its
// database or any real client. The business is invented: Larkfield Bookkeeping Ltd, six people.
//
// Usage: node demo-server.mjs <port> <assess|protect>
// Demo-only routes:
//   /__demo/health          ready check for the recorder
//   /__demo/new             a brand-new owner with nothing done yet (a fresh one each visit)
//   /__demo/signin          the owner of the ready-made demo business
//   /__demo/finish          answers the rest of the AI check for whoever is signed in and opens the 12-month screen
//   /__demo/finish?goal=1   …and answers that screen too, then opens Results
//   /__demo/days?n=14      moves the demo's clock forward that many days, then opens Home
//   /__demo/plan?tier=      changes the signed-in business's plan (free | paid | build | managed), as a test account
//   /__demo/stafflink?n=    opens the nth staff link emailed so far (0 = first), as that person would
//   /__demo/staffanswers    answers "How you use AI at work" on every staff link emailed so far, then opens Your staff
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const PORT = Number(process.argv[2] || 8816);
const PLAN = process.argv[3] === 'protect' ? 'protect' : 'assess';
const CODE = process.env.APP_CODE;
if (!CODE) { console.error('Set APP_CODE to the ai-pack folder'); process.exit(1); }

// --- Fixed clock: 24 Nov 2026, 10:00 UK time, then runs normally (dates on screen stay the same). ----
const RealDate = Date;
let offset = RealDate.UTC(2026, 10, 24, 10, 0, 0) - RealDate.now();
globalThis.Date = class extends RealDate {
  constructor(...a) { if (a.length) super(...a); else super(RealDate.now() + offset); }
  static now() { return RealDate.now() + offset; }
};

// --- No network: email is accepted and dropped; everything else is refused and logged. ----------------
// Staff links in emails are kept (in memory) so a clip can open one as that person would.
const staffLinks = [];
globalThis.fetch = async (input, init = {}) => {
  const u = new URL(typeof input === 'string' ? input : input.url);
  if (u.hostname.includes('zeptomail')) {
    const m = String(init.body || '').match(/\/s\/[A-Za-z0-9_-]{16,}/);
    if (m && !staffLinks.includes(m[0])) staffLinks.push(m[0]);
    return Response.json({ data: [{ code: 'EM_104' }] }, { status: 201 });
  }
  console.log(`[demo] blocked outgoing request to ${u.hostname}`);
  return Response.json({ demo: true }, { status: 503 });
};

const worker = (await import(pathToFileURL(path.join(CODE, 'src/worker/index.js')).href)).default;
const { TERMS_VERSION } = await import(pathToFileURL(path.join(CODE, 'src/worker/terms.js')).href).catch(() => ({}));

// --- Small D1 stand-in on SQLite (as ai-pack's own scripts/local-check.mjs) ---------------------------
function d1() {
  const sql = new DatabaseSync(':memory:');
  const stmt = (q, args = []) => ({
    bind: (...a) => stmt(q, a),
    run: async () => { const r = sql.prepare(q).run(...args); return { success: true, meta: { last_row_id: Number(r.lastInsertRowid), changes: Number(r.changes) } }; },
    first: async () => sql.prepare(q).get(...args) ?? null,
    all: async () => ({ results: sql.prepare(q).all(...args) }),
  });
  const batch = async (list) => { sql.exec('BEGIN'); try { const out = []; for (const st of list) out.push(await st.run()); sql.exec('COMMIT'); return out; } catch (e) { sql.exec('ROLLBACK'); throw e; } };
  return { prepare: (q) => stmt(q), batch };
}

const BASE = `http://localhost:${PORT}`;
// Demo values only. No ZEPTO_TOKEN, no Stripe, no Turnstile, no HQ key: those features stay switched off.
const env = { DB: d1(), ADMIN_KEY: 'demo-admin', APP_URL: BASE, SIGNUP_MODE: 'invite' };
// Staff link emails (0.58.0) go through a queue: this stand-in hands them straight to the Worker's own
// consumer, which "sends" them through the blocked fetch above. ZEPTO_TOKEN is a dummy so sending is on.
env.ZEPTO_TOKEN = 'demo-no-email';
env.STAFF_MAIL = { async send(m) { return this.sendBatch([{ body: m }]); },
  async sendBatch(msgs) { await worker.queue({ messages: msgs.map((m) => ({ body: m.body, attempts: 1, ack() {}, retry() {} })) }, env, ctx); } };
const ctx = { waitUntil: (p) => Promise.resolve(p).catch(() => {}), passThroughOnException() {} };
const call = (p, { jar = '', method = 'GET', form } = {}) => worker.fetch(new Request(BASE + p, {
  method, redirect: 'manual',
  headers: { ...(jar ? { cookie: jar } : {}), ...(form ? { 'content-type': 'application/x-www-form-urlencoded' } : {}) },
  body: form ? new URLSearchParams(form) : undefined,
}), env, ctx);
const post = (p, form, jar) => call(p, { method: 'POST', form, jar });
const cookieOf = (r) => (r.headers.get('set-cookie') || '').split(';')[0];
const SESSION = 'ap_session';

// --- The invented business ---------------------------------------------------------------------------
const BUSINESS = 'Larkfield Bookkeeping Ltd';
const OWNER = 'sam@larkfield-bookkeeping.example';
const START = 'chat_own'; // "Some of us use AI chat tools … mostly on our own accounts" (0.30.0 ladder)
const GOAL = 'stage2'; // 12 months: "Using the AI built into our systems"
// Preset check answers (any not asked for this starting point are ignored by the app's own flow).
const ANSWERS = { t1: 'partly', t2: 'partly', t3: 'partly', d1: 'partly', d2: 'no', d3: 'partly', p1: 'no', p2: 'unsure', p3: 'yes', o1: 'yes', o2: 'yes', o3: 'na', o4: 'yes' };

let admin = '';
async function inviteLink(email) {
  const r = await post('/admin/invite', { email, business: BUSINESS }, admin);
  const m = (await r.text()).match(/\/signin\?t=([a-f0-9]+)/);
  if (!m) throw new Error('no sign-in link');
  return `/signin?t=${m[1]}`;
}
async function accountFor(jar) {
  const raw = (jar.match(new RegExp(`${SESSION}=([^;]+)`)) || [])[1];
  if (!raw) return null;
  const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw)))].map((b) => b.toString(16).padStart(2, '0')).join('');
  return env.DB.prepare('SELECT a.id, a.business_id FROM sessions s JOIN accounts a ON a.id = s.account_id WHERE s.token_hash = ?').bind(hash).first().catch(() => null);
}

// Answer whatever the check still asks, using the app's own forms (start first if needed).
// With withGoal, also answers the last screen (where they want to be in 12 months); otherwise it stops there.
async function finishCheck(jar, withGoal = true) {
  let r = await call('/check', { jar });
  if (r.status === 200 && /action="\/check\/start"/.test(await r.text())) r = await post('/check/start', { start: START }, jar);
  for (let i = 0; i < 20; i++) {
    const loc = r.headers.get('location') || '';
    const m = loc.match(/\/check\/q\/([a-z0-9]+)/);
    if (!m) break;
    r = await post(`/check/q/${m[1]}`, { answer: ANSWERS[m[1]] || 'yes' }, jar);
  }
  if (withGoal) await post('/check/goal', { goal: GOAL }, jar);
}

// Every demo account has accepted the current terms, as at sign-up.
async function acceptTerms() {
  if (TERMS_VERSION) await env.DB.prepare("UPDATE accounts SET terms_version = ?, terms_at = '2026-11-24T10:00:00Z', terms_how = 'signup' WHERE terms_version IS NULL").bind(TERMS_VERSION).run();
}

async function build() {
  admin = cookieOf(await post('/admin/login', { key: 'demo-admin' }));
  const owner = cookieOf(await call(await inviteLink(OWNER)));
  // Accept the terms before anything else (30 Dec 2026): until then the app sends every signed-in page and form
  // to /terms, so the AI check below was never saved and the demo business looked brand new.
  await acceptTerms();
  await post('/check/start', { start: START }, owner);
  await finishCheck(owner);
  await call('/', { jar: owner });
  if (PLAN === 'protect') {
    const acc = await env.DB.prepare('SELECT business_id FROM accounts WHERE email = ?').bind(OWNER).first();
    await post('/admin/plan', { b: String(acc.business_id), tier: 'paid', source: 'test' }, admin);
  }
}

await build();
{ // Stop here if the ready-made business isn't ready, rather than recording empty screens.
  const n = (await env.DB.prepare('SELECT COUNT(*) AS n FROM ai_checks WHERE completed_at IS NOT NULL').first()).n;
  if (!n) { console.error('The demo business has no finished AI check: the app has changed since this was written.'); process.exit(1); }
}
console.log(`AI SafeKeep demo (${PLAN}) ready on ${BASE}`);

// --- Static files: on Cloudflare these come from ai-pack's assets/ folder before the Worker runs. ------
const ASSETS = path.join(CODE, 'assets');
const TYPES = { '.png': 'image/png', '.ico': 'image/x-icon', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain' };
function staticFile(p) {
  const f = path.join(ASSETS, path.normalize(decodeURIComponent(p)).replace(/^(\.\.[/\\])+/, ''));
  return f.startsWith(ASSETS + path.sep) && fs.existsSync(f) && fs.statSync(f).isFile() ? f : null;
}

let n = 0;
const send = (res, loc, clear = true) => { res.writeHead(303, { location: loc, ...(clear ? { 'set-cookie': `${SESSION}=; Path=/; Max-Age=0` } : {}) }); res.end(); };

http.createServer(async (req, res) => {
  try {
    const u = new URL(req.url, BASE);
    const jar = String(req.headers.cookie || '');
    if (u.pathname === '/__demo/health') { res.writeHead(200); return res.end('ok'); }
    // The invented business has already accepted the terms, so that page never interrupts a recording.
    await acceptTerms();
    if (u.pathname === '/__demo/new') return send(res, await inviteLink(`new${++n}@larkfield-bookkeeping.example`));
    if (u.pathname === '/__demo/signin') {
      const acc = await env.DB.prepare('SELECT id FROM accounts WHERE email = ?').bind(OWNER).first();
      const r = await post('/admin/link', { a: String(acc.id) }, admin);
      return send(res, `/signin?t=${(await r.text()).match(/\/signin\?t=([a-f0-9]+)/)[1]}`);
    }
    if (u.pathname === '/__demo/days') { offset += (Number(u.searchParams.get('n')) || 0) * 864e5; return send(res, '/', false); }
    if (u.pathname === '/__demo/finish') { const g = u.searchParams.has('goal'); await finishCheck(jar, g); return send(res, g ? '/results' : '/check/goal', false); }
    if (u.pathname === '/__demo/stafflink') {
      const link = staffLinks[Number(u.searchParams.get('n') || 0)];
      return send(res, link || '/team/staff', false);
    }
    if (u.pathname === '/__demo/staffanswers') {
      const sets = [
        { tools: ['chatgpt', 'builtin'], uses: ['emails', 'summaries'], account: ['own_free'], info: ['names'] },
        { tools: ['copilot'], uses: ['docs'], account: ['work'], info: ['none'] },
        { tools: ['chatgpt'], uses: ['emails', 'research'], account: ['own_free'], info: ['details'] },
        { tools: ['gemini', 'chatgpt'], uses: ['summaries'], account: ['unsure'], info: ['unsure'] },
      ];
      for (const [i, link] of staffLinks.entries()) {
        const a = sets[i % sets.length], f = new URLSearchParams();
        for (const [k, vs] of Object.entries(a)) for (const v of vs) f.append(k, v);
        await worker.fetch(new Request(`${BASE}${link}/ai-use`, { method: 'POST', redirect: 'manual',
          headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: f }), env, ctx);
      }
      return send(res, '/team/staff', false);
    }
    if (u.pathname === '/__demo/plan') {
      const acc = await accountFor(jar);
      if (acc) await post('/admin/plan', { b: String(acc.business_id), tier: u.searchParams.get('tier') || 'free', source: 'test' }, admin);
      return send(res, '/', false);
    }
    const file = req.method === 'GET' && staticFile(u.pathname);
    if (file) { res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' }); return fs.createReadStream(file).pipe(res); }
    const chunks = []; for await (const ch of req) chunks.push(ch);
    const r = await worker.fetch(new Request(BASE + req.url, {
      method: req.method, headers: req.headers, redirect: 'manual',
      body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks),
    }), env, ctx);
    const headers = {};
    r.headers.forEach((v, k) => { if (k !== 'set-cookie') headers[k] = v; });
    const cookies = r.headers.getSetCookie ? r.headers.getSetCookie() : [];
    if (cookies.length) headers['set-cookie'] = cookies;
    res.writeHead(r.status, headers);
    res.end(Buffer.from(await r.arrayBuffer()));
  } catch (e) { console.error(e); res.writeHead(500); res.end(String(e)); }
}).listen(PORT);
