// © 2026 SP Data Consultancy Ltd. Wide (desktop) screenshots of AI SafeKeep for the topic pages and guides
// (Stuart, 12 Dec 2026: a phone shot alone looks thin on a laptop). Same demo business as the clips (Larkfield
// Bookkeeping Ltd), same demo caption, 1440 x 900, first screen only. Pages show the phone shot on phones and
// this one from 840 px up.
// Usage: APP_CODE=<ai-pack folder> node wide-shots.mjs <output folder>
// Writes <name>.png into the output folder; ai-pack keeps them as WebP in assets/topic-img/ and assets/guide-img/.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(process.argv[2] || 'wide-shots');
const PORT = 8850;
const BASE = `http://localhost:${PORT}/`;
const DEMO = 'Example screen with demo data for an invented business';
const BADGE = `addEventListener('DOMContentLoaded', () => { const b = document.createElement('div'); b.textContent = ${JSON.stringify(DEMO)};
  b.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:12px;z-index:2147483646;background:#fff7e0;color:#7a5a00;border:1.5px solid #f0d27a;border-radius:10px;padding:4px 14px;font:600 14px system-ui,sans-serif;pointer-events:none';
  document.body.appendChild(b); });`;
const STAFF = 'Jo Brown, jo@larkfield-bookkeeping.example, Office\nAmir Shah, amir@larkfield-bookkeeping.example, Bookkeeping\nPriya Patel, priya@larkfield-bookkeeping.example, Payroll\nTom Reed, tom@larkfield-bookkeeping.example, Bookkeeping';

fs.mkdirSync(OUT, { recursive: true });
const server = spawn('node', ['demo-server.mjs', String(PORT), 'protect'], { cwd: here, env: process.env, stdio: ['ignore', 'pipe', 'pipe'] });
for (let i = 0; i < 60; i++) { try { if ((await fetch(BASE + '__demo/health')).ok) break; } catch {} await new Promise((r) => setTimeout(r, 500)); }

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'en-GB' });
await ctx.addInitScript(BADGE);
const p = await ctx.newPage();
const go = async (u) => { await p.goto(BASE + u.replace(/^\//, '')); await p.waitForLoadState('networkidle').catch(() => {}); await p.waitForTimeout(400); };
const shot = async (name) => { await p.screenshot({ path: path.join(OUT, `${name}.png`) }); console.log('shot', name); };
const post = (u, body) => p.evaluate(async ([u, body]) => { await fetch(u, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body }); }, [u, body]);
const to = async (sel) => { const l = p.locator(sel).first(); if (await l.count()) { await l.evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 90)); await p.waitForTimeout(300); } };

// Signed out: the sign-in page on the app address (A30).
await go('/'); await shot('signin');
// A brand-new owner: the first AI check question (A03).
await go('__demo/new'); await go('check');
await p.locator('label:has-text("mostly on our own accounts")').first().click(); await p.locator('button:has-text("Start")').first().click(); await p.waitForLoadState();
await p.waitForTimeout(500); await shot('check-question');
// The ready-made demo business on Protect, with a few things done so the screens aren't empty.
await go('__demo/signin');
await go('/'); await shot('home');
await go('results'); await shot('results');
await go('pathway'); await shot('pathway');
await go('pack/data'); await to('text=Data traffic lights'); await shot('data');
await go('pack/prompt'); await shot('prompt');
await post('/policy/details', 'contact=Jo+Brown%2C+office+manager&insurance=unsure&agents=no');
await go('policy'); await p.locator('summary:has-text("4. Approved AI tools")').first().click(); await to('text=Tap a section to read or change it'); await shot('policy');
await post('/policy', 'action=approve&approved_by=Sam+Fielding%2C+Director&confirm=yes');
await post('/pack/tools', 'name=ChatGPT+Team&purpose=Drafting+emails+and+summaries&account=business');
await go('pack/tools/1/mot?plan=business'); await to('text=Memory checked'); await shot('tool-mot');
await post('/live/trials', 'tool=Microsoft+Copilot&task=Writing+up+meeting+notes&problem=Notes+take+about+an+hour+a+week&measure=Time+saved%2C+and+notes+needing+no+fixes&owner=Jo+Brown');
await go('live/trials'); await shot('trial');
await post('/pack/dpia', 'q1=yes&q2=no&q3=no&q4=yes&q5=no&q6=no&q7=no&q8=unsure&q9=no');
await go('pack/dpia'); await shot('dpia');
await go('team/practice'); await shot('practice');
await go('team/staff/import'); await p.fill('textarea[name="paste"]', STAFF); await p.locator('button:has-text("Check the list")').click(); await p.waitForLoadState();
await p.locator('button:has-text("Add 4 people")').click(); await p.waitForLoadState();
await post('/team/staff/send', 'who=new');
await go('__demo/stafflink?n=0'); await shot('staff-link');
await go('__demo/staffanswers'); await to('text=What your team told us'); await shot('staff-totals');
await go('evidence'); await shot('evidence');

await browser.close();
server.kill();
console.log('Done:', OUT);
