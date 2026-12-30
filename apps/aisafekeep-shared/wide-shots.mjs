// © 2026 SP Data Consultancy Ltd. Screenshots of AI SafeKeep for the home page, topic pages and guides, in both
// sizes: phone (390 x 844 at 2x) and wide (1440 x 900), shown from 840 px up (Stuart, 12 Dec 2026: a phone shot alone
// looks thin on a laptop). Same demo business as the clips (Larkfield Bookkeeping Ltd), same demo caption.
// 30 Dec 2026: rebuilt for the 0.85.0 to 0.89.0 screens; phone shots added (it was wide only).
//
// Nothing about "Allowed for now" or decisions may show until the data protection specialist has replied (Stuart,
// 30 Dec 2026). The Documents pages have a "Decisions" link in the menu, so their wide shots start below the menu, and
// the script stops if any of those words are inside a picture.
//
// Usage: APP_CODE=<ai-pack folder> node wide-shots.mjs <output folder> [filter]
// Writes <name>.png into the output folder; ai-pack keeps them as WebP in assets/img, assets/topic-img and assets/guide-img.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(process.argv[2] || 'page-shots');
const FILTER = process.argv[3] || '';
const DEMO = 'Example screen with demo data for an invented business';
const BADGE = (phone) => `addEventListener('DOMContentLoaded', () => { const b = document.createElement('div'); b.id = '__demo'; b.textContent = ${JSON.stringify(DEMO)};
  b.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:${phone ? 10 : 12}px;z-index:2147483646;background:#fff7e0;color:#7a5a00;border:1.5px solid #f0d27a;border-radius:10px;padding:${phone ? '3px 10px' : '4px 14px'};font:600 ${phone ? 12 : 14}px system-ui,sans-serif;white-space:nowrap;pointer-events:none';
  document.body.appendChild(b); });`;
const STAFF = 'Jo Brown, jo@larkfield-bookkeeping.example, Office\nAmir Shah, amir@larkfield-bookkeeping.example, Bookkeeping\nPriya Patel, priya@larkfield-bookkeeping.example, Payroll\nTom Reed, tom@larkfield-bookkeeping.example, Bookkeeping';
// The feature's own labels, which must not be in a picture for now. Ordinary uses are fine, such as the policy section
// "Decisions about people" or "for you to decide".
const HELD = /allowed for now|decide what to do|^(your )?decisions?$|^decide$/i;

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ args: ['--lang=en-GB'], env: { ...process.env, LANGUAGE: 'en_GB', LANG: 'en_GB.UTF-8', LC_ALL: 'en_GB.UTF-8' } }); // UK dates in date boxes
let port = 8850;
const servers = [];
process.on('exit', () => servers.forEach((c) => c.kill())); // also after an error, so no demo server is left running

async function serve(plan) {
  const at = port++;
  const server = spawn('node', ['demo-server.mjs', String(at), plan], { cwd: here, env: process.env, stdio: ['ignore', 'ignore', 'inherit'] });
  servers.push(server);
  const base = `http://localhost:${at}/`;
  for (let i = 0; i < 60; i++) { try { if ((await fetch(base + '__demo/health')).ok) return { base, stop: () => server.kill() }; } catch {} await new Promise((r) => setTimeout(r, 500)); }
  throw new Error('The demo server did not start');
}

async function open(base, phone) {
  const size = phone ? { width: 390, height: 844 } : { width: 1440, height: 900 };
  const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: phone ? 2 : 1, locale: 'en-GB', timezoneId: 'Europe/London' });
  await ctx.addInitScript(BADGE(phone));
  const p = await ctx.newPage();
  p.setDefaultTimeout(8000);
  const h = {
    p, phone,
    async go(u) { const r = await p.goto(base + u.replace(/^\//, '')); if (r.status() >= 400) throw new Error(`${u} gave ${r.status()}`); await p.waitForLoadState('networkidle').catch(() => {}); await p.waitForTimeout(300); },
    // Put the first match near the top, below whatever stays stuck there. gap = space left above it.
    async to(sel, gap = 16) {
      const l = p.locator(sel).first();
      await l.waitFor({ state: 'visible' });
      await l.evaluate((el, gap) => {
        const stuck = [...document.querySelectorAll('header, nav')].filter((e) => getComputedStyle(e).position === 'sticky').reduce((n, e) => n + e.getBoundingClientRect().height, 0);
        window.scrollTo(0, el.getBoundingClientRect().top + scrollY - stuck - gap);
      }, gap);
      await p.waitForTimeout(250);
    },
    async post(u, body) { const s = await p.evaluate(async ([u, body]) => (await fetch(u, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body })).status, [u, body]); if (s >= 400) throw new Error(`${u} gave ${s}`); },
    // Take the picture. belowMenu (wide only) leaves the menu out: a taller window, cut just under the menu.
    async shot(name, { belowMenu = false, height } = {}) {
      if (FILTER && !name.includes(FILTER)) return;
      let clip;
      if (belowMenu && !phone) {
        const under = () => p.evaluate(() => Math.ceil(Math.max(...[...document.querySelectorAll('nav.tabs, nav.subtabs')].map((e) => e.getBoundingClientRect().bottom))));
        await p.setViewportSize({ width: size.width, height: size.height + await under() });
        const y = await under();
        await p.setViewportSize({ width: size.width, height: size.height + y });
        clip = { x: 0, y, width: size.width, height: size.height };
      } else if (height) { await p.setViewportSize({ width: size.width, height }); }
      await p.waitForTimeout(200);
      const area = clip || { x: 0, y: 0, width: size.width, height: height || size.height };
      const text = await p.evaluate((a) => { const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
        while ((n = w.nextNode())) { if (!n.textContent.trim() || !n.parentElement.checkVisibility({ visibilityProperty: true, contentVisibilityAuto: true })) continue;
          const r = document.createRange(); r.selectNodeContents(n); const q = r.getBoundingClientRect();
          if (q.width > 1 && q.bottom > a.y && q.top < a.y + a.height && q.right > 0 && q.left < a.width) out.push(n.textContent.trim().replace(/\s+/g, ' ')); }
        return out; }, area);
      const held = text.filter((t) => HELD.test(t));
      if (held.length) throw new Error(`${name}: held wording in the picture: ${held.join(' | ')}`);
      await p.screenshot({ path: path.join(OUT, `${name}.png`), ...(clip ? { clip } : {}) });
      console.log('shot', name);
      await p.setViewportSize(size);
    },
    close: () => ctx.close(),
  };
  return h;
}

for (const phone of [true, false]) {
  const s = phone ? 'phone' : 'wide';
  // ---- Assess: the sign-in page, a new owner's first question, and the free screens. ----
  let demo = await serve('assess'), h = await open(demo.base, phone);
  await h.go('/'); await h.shot(`signin-${s}`);
  await h.go('__demo/new'); await h.go('check');
  await h.p.locator('label:has-text("mostly on our own accounts")').first().click(); await h.p.locator('button:has-text("Start")').first().click(); await h.p.waitForLoadState(); await h.p.waitForTimeout(400);
  await h.shot(`check-question-${s}`);
  await h.go('__demo/signin');
  if (phone) { await h.go('/'); await h.shot('home-phone'); await h.go('results'); await h.shot('results-phone'); await h.go('pathway'); await h.shot('pathway-phone'); }
  await h.go('pack/data'); await h.shot(`data-top-${s}`);
  await h.to('text=never goes in', 40); await h.shot(`data-lists-${s}`);
  await h.go('pack/prompt'); if (phone) await h.to('text=How we use AI prompts at', 30); await h.shot(`prompt-${s}`, { belowMenu: true });
  await h.close(); demo.stop();

  // ---- Protect: the ready-made demo business, worked through in order so the later screens aren't empty. ----
  demo = await serve('protect'); h = await open(demo.base, phone);
  await h.go('__demo/signin');
  if (!phone) { await h.go('/'); await h.shot('home-wide'); await h.go('results'); await h.shot('results-wide'); await h.go('pathway'); await h.shot('pathway-wide'); }
  await h.post('/pack/tools', 'name=ChatGPT+Team&purpose=Drafting+emails+and+summaries&account=business');
  await h.go('pack/data'); await h.p.locator('main button:has-text("Confirm")').first().click(); await h.p.waitForLoadState(); await h.p.waitForTimeout(300);
  await h.post('/pack/rules', 'lead=Jo+Brown&tools=ChatGPT+Team');
  await h.go('pack/tools/1/mot?plan=business'); // Wide: further down the list, past the side card with its "Decide what to do" link.
  await h.to(phone ? 'text=Two-step sign-in is on' : 'text=Memory checked', 60); await h.shot(`tool-${s}`);
  await h.post('/policy/details', 'contact=Jo+Brown%2C+office+manager&insurance=unsure&agents=no');
  await h.go('policy'); await h.p.locator('summary:has-text("4. Approved AI tools")').first().click(); await h.to('summary:has-text("1. Why we have this policy")', 10); await h.shot(`policy-${s}`, { belowMenu: true });
  await h.post('/policy', 'action=approve&approved_by=Sam+Fielding%2C+Director&confirm=yes');
  await h.post('/team/guide', 'action=approve&approved_by=Sam+Fielding%2C+Director&confirm=yes');
  await h.go('live/trials');
  if (!(await h.p.locator('[name="task"]').first().isVisible())) await h.p.locator('summary:has-text("Start a trial")').first().click();
  for (const [k, v] of [['task', 'Writing up meeting notes'], ['problem', 'Notes take about an hour a week'], ['measure', 'Time saved, and notes needing no fixes'], ['owner', 'Jo Brown'], ['checker', 'Sam Fielding'], ['end_on', '2026-12-08'], ['tool', 'Microsoft Copilot']]) { const f = h.p.locator(`input[name="${k}"], textarea[name="${k}"]`).first(); if (await f.count()) await f.fill(v); }
  await h.p.evaluate(() => document.activeElement?.blur());
  await h.to('text=Before you trial', 26); await h.shot(`trial-${s}`);
  await h.post('/pack/dpia', 'q1=yes&q2=no&q3=no&q4=yes&q5=no&q6=no&q7=no&q8=unsure&q9=no');
  await h.go('pack/dpia'); await h.shot(`dpia-${s}`);
  await h.go('team/practice'); await h.shot(`practice-${s}`);
  await h.go('team/staff/import'); await h.p.fill('textarea[name="paste"]', STAFF); await h.p.locator('button:has-text("Check the list")').click(); await h.p.waitForLoadState();
  await h.p.locator('button:has-text("Add 4 people")').click(); await h.p.waitForLoadState();
  await h.post('/team/staff/send', 'who=new');
  await h.go('__demo/stafflink?n=0'); await h.shot(`staff-link-${s}`);
  await h.go('__demo/staffanswers'); await h.p.locator('summary:has-text("See the totals")').first().click(); await h.to('text=What your team told us', 24); await h.shot(`staff-totals-${s}`);
  // The evidence map, last, when most of it is filled in: its top (with the one-page summary) and the full map.
  await h.go('evidence'); await h.to('h1', 60); await h.shot(`evidence-top-${s}`);
  await h.to('h1.mapt', 24); await h.shot(`evidence-map-${s}`);
  await h.close();
  if (!phone) { // The home page's picture: the full map, 1000 x 800 at 2x.
    const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 }, deviceScaleFactor: 2, locale: 'en-GB', timezoneId: 'Europe/London' });
    await ctx.addInitScript(BADGE(false)); const p = await ctx.newPage();
    await p.goto(demo.base + '__demo/signin'); await p.goto(demo.base + 'evidence');
    await p.locator('h1.mapt').first().evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 24)); await p.waitForTimeout(300);
    if (!FILTER || 'evidence-home'.includes(FILTER)) { await p.screenshot({ path: path.join(OUT, 'evidence-home.png') }); console.log('shot evidence-home'); }
    await ctx.close();
  }
  demo.stop();
}
await browser.close();
console.log('Done:', OUT);
process.exit(0);
