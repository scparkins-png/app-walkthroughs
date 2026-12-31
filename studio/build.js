// © 2026 SP Data Consultancy Ltd. Studio look for walkthrough videos (Stuart, 30 Dec 2026: "a better production level").
// The app's screens are photographed at high resolution, then a stage zooms, points and explains in time with the voice.
// An app chooses it by having a studio.js in its folder; every other app keeps the first look (run.sh).
// Usage: node studio/build.js <app folder> <work> <out> <step> [from] [to]
//   steps: script | capture | stills <t,t,…> | sample | render <wide|tall> | finish     (see studio.sh)
const fs = require('fs'), path = require('path'), { spawn, spawnSync } = require('child_process');
const { chromium } = require('playwright');
const { html, esc } = require('./stage.js');
const [, , appArg, work, out, step, a1, a2] = process.argv;
const appDir = path.resolve(appArg), def = require(path.join(appDir, 'studio.js'));
fs.mkdirSync(work, { recursive: true }); fs.mkdirSync(out, { recursive: true });
const J = (f) => JSON.parse(fs.readFileSync(path.join(work, f)));
const HELD = /allowed for now|decide what to do|^(your )?decisions?$|^decide$|£\s?\d/i;   // never in a picture (prices too)
const BR = { args: ['--lang=en-GB', '--allow-file-access-from-files'], env: { ...process.env, LANG: 'en_GB.UTF-8', LANGUAGE: 'en_GB' } };

async function capture() {
  const at = 9700 + Math.floor(Math.random() * 200), dir = path.join(work, 'shots'); fs.mkdirSync(dir, { recursive: true });
  const srv = spawn('node', ['demo-server.mjs', String(at), def.plan], { cwd: path.join(appDir, '../aisafekeep-shared'), env: process.env, stdio: 'ignore' });
  process.on('exit', () => srv.kill());
  const base = `http://localhost:${at}/`;
  for (let i = 0; i < 80; i++) { try { if ((await fetch(base + '__demo/health')).ok) break; } catch {} await new Promise((r) => setTimeout(r, 300)); }
  const b = await chromium.launch(BR), states = {}, jar = await b.newContext(); await jar.close();
  let store;
  const open = async (phone) => {   // both sizes share one sign-in, so they show the same business at the same moment
    const c = await b.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: phone ? 3 : 2, locale: 'en-GB', timezoneId: 'Europe/London', storageState: store });
    const p = await c.newPage(); p.setDefaultTimeout(8000);
    const h = { p, c,
      async go(u) { const r = await p.goto(base + u); if (r.status() >= 400) throw new Error(u + ' ' + r.status()); await p.waitForTimeout(250); },
      async post(u, body) { const s = await p.evaluate(async ([u, x]) => (await fetch(u, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: x })).status, [u, body]); if (s >= 400) throw new Error(u + ' ' + s); },
      async tap(sel) { await p.locator(sel).first().click(); await p.waitForLoadState(); await p.waitForTimeout(350); },
      // Photograph the whole page and note where the named things are, for the camera. boxes: name → selector or [selector, selector] (from first to last).
      async state(name, boxes = {}) {
        await p.evaluate(() => { document.activeElement?.blur(); scrollTo(0, 0); });
        await p.addStyleTag({ content: 'header,nav,.stickybar{position:static!important}*{caret-color:transparent!important}' }); await p.waitForTimeout(120);
        const file = path.join(dir, name + '.png'); await p.screenshot({ path: file, fullPage: true });
        const box = async (sel) => { const l = p.locator(sel).first(); if (!(await l.count())) throw new Error(`${name}: not found ${sel}`); const r = await l.boundingBox(); if (!r) throw new Error(`${name}: hidden ${sel}`); return { x: r.x, y: r.y, w: r.width, h: r.height }; };
        const bx = {};
        for (const [k, v] of Object.entries(boxes)) { const l = await Promise.all([].concat(v).map(box)); const x = Math.min(...l.map((r) => r.x)), y = Math.min(...l.map((r) => r.y)); bx[k] = { x, y, w: Math.max(...l.map((r) => r.x + r.w)) - x, h: Math.max(...l.map((r) => r.y + r.h)) - y }; }
        const m = await p.evaluate((re) => { const R = new RegExp(re, 'i'), held = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
          while ((n = w.nextNode())) { const t = n.textContent.trim(); if (!t || !R.test(t) || !n.parentElement.checkVisibility()) continue; const r = document.createRange(); r.selectNodeContents(n); const q = r.getBoundingClientRect(); if (q.width > 1) held.push({ t: t.slice(0, 60), x: q.left, y: q.top + scrollY, w: q.width, h: q.height }); }
          const nav = [...document.querySelectorAll('nav.tabs, nav.subtabs')].filter((e) => e.checkVisibility()).map((e) => e.getBoundingClientRect().bottom + scrollY);
          return { w: document.documentElement.clientWidth, h: document.documentElement.scrollHeight, held, menu: nav.length ? Math.max(...nav) : 0 }; }, HELD.source);
        states[name] = { file, boxes: bx, ...m }; console.log('  screen', name, m.w + 'x' + m.h, m.held.length ? 'held: ' + m.held.map((x) => x.t).join(' | ') : '');
      },
      async keep() { store = await c.storageState(); } };
    return h;
  };
  await def.capture({ open }); fs.writeFileSync(path.join(work, 'states.json'), JSON.stringify(states, null, 1)); await b.close(); srv.kill();
}

// Put the script on the clock: when each line is spoken, then when each camera move, screen, tap and caption happens.
function plan(fmt) {   // the upright version uses the phone copy of a laptop screen when there is one: "policy" → "policy-m"
  
  const v = J('voice.json'), states = J('states.json'), as = (k) => (fmt === 'tall' && states[k + '-m'] ? k + '-m' : k); let t = 0; const cams = [], shows = [], taps = [], caps = [], sub = [];
  const scenes = def.scenes.map((s, i) => {
    const t0 = t; t += i ? .3 : .15;
    const lines = s.lines.map((l, j) => { const a = t, d = v[`${i}-${j}`].d; t += d + (l.pause ?? (j < s.lines.length - 1 ? .32 : .5)); return { ...l, t0: a, t1: a + d }; });
    if (s.hold) t += s.hold;
    let state = null;
    for (const [j, l] of lines.entries()) for (const [n, e] of (l.do || []).entries()) {
      const at = Math.max(t0, l.t0 + (e.at || 0) * (l.t1 - l.t0)); const first = j === 0 && n === 0;
      if (e.show) { state = as(e.show); if (!states[state]) throw new Error('No screen ' + state); shows.push({ t: first ? t0 : at, s: state, cut: first, keep: !!e.keep }); }
      const box = (k) => { const b = states[state].boxes[k]; if (!b) throw new Error(`No box ${k} on ${state}`); return b; };
      if ('look' in e || (e.show && !e.keep)) cams.push({ t: first ? t0 : at, s: state, b: e.look ? { ...box(e.look), ...(e.trim && states[state].w > 600 ? { w: box(e.look).w * e.trim } : {}) } : null, y: e.y ?? (e.menu === false ? states[state].menu : 0), top: e.menu === false ? states[state].menu : 0, spot: e.spot, dy: e.dy, jump: !!e.show, cut: first });
      if (e.tap) { const b = box(e.tap); taps.push({ t: at, x: b.x + b.w / 2, y: b.y + b.h / 2 }); }
    }
    for (const l of lines) {   // captions: short pieces, timed by their share of the line
const cut = (max) => l.say.match(/[^.?!:]+(?:\.(?=\w)[^.?!:]+)*[.?!:]*\s*/g).flatMap((q) => {   // whole sentences first, then even pieces that break at a comma where they can
        const w = q.trim().split(' '), out = []; let left = q.trim().length, n = Math.ceil(left / max), c = '';
        for (const [k, x] of w.entries()) { c = (c + ' ' + x).trim(); const nx = w[k + 1], want = left / n; if (nx && n > 1 && ((/,$/.test(x) && c.length > want * .6) || c.length + nx.length / 2 >= want)) { out.push(c); left -= c.length + 1; n = Math.max(1, Math.ceil(left / max)); c = ''; } }
        return c ? [...out, c] : out; });
      for (const [list, max] of [[caps, 46], [sub, 78]]) { const p = cut(max), n = p.reduce((a, x) => a + x.length, 0); let q = l.t0; p.forEach((x, k) => { const d = (l.t1 - l.t0) * x.length / n; list.push({ t0: q, t1: k === p.length - 1 ? l.t1 + .22 : q + d, text: x }); q += d; }); }
    }
    return { ...s, t0, t1: t, lines };
  });
  return { scenes, states, cams, shows, taps, caps, sub, total: t + .4, icon: def.icon, css: def.css };
}

async function stagePage(b, p, fmt) {
  const W = fmt === 'tall' ? [1080, 1920] : [1920, 1080], f = path.join(work, `stage-${fmt}-${process.pid}-${Math.random().toString(36).slice(2)}.html`); fs.writeFileSync(f, html(p, fmt));
  const pg = await b.newPage({ viewport: { width: W[0], height: W[1] } }); pg.on('console', (m) => console.log('  page:', m.text())); pg.on('pageerror', (e) => { console.error(e); process.exit(1); });
  await pg.goto('file://' + path.resolve(f)); await pg.evaluate(() => window.ready); fs.rmSync(f); return pg;
}
// Stop if a held word (decisions, prices) would be inside the window at any moment.
async function guard(pg, p) {
  const bad = new Set(); for (let t = 0; t < p.total; t += .1) { if (!p.scenes.some((s) => !s.graphic && t >= s.t0 && t < s.t1 + .3)) continue; const v = await pg.evaluate((t) => window.visible(t), t); if (!v.s) continue; for (const h of p.states[v.s].held) if (h.x < v.x1 && h.x + h.w > v.x0 && h.y < v.y1 && h.y + h.h > v.y0) bad.add(`${v.s}: "${h.t}" at ${t.toFixed(1)}s`); }
  if (bad.size) { console.error('HELD WORDING IN THE PICTURE\n' + [...bad].slice(0, 12).join('\n')); process.exit(1); }
}

async function render(fmt, from, to, file) {
  const p = plan(fmt), end = Math.min(to ?? p.total, p.total), F = 30, n0 = Math.round((from || 0) * F), n1 = Math.round(end * F);
  const b0 = await chromium.launch(BR), g = await stagePage(b0, p, fmt); await guard(g, p); await b0.close();
  const parts = 3, len = Math.ceil((n1 - n0) / parts);
  await Promise.all([...Array(parts).keys()].map(async (k) => {
    const b = await chromium.launch(BR), pg = await stagePage(b, p, fmt), cdp = await pg.context().newCDPSession(pg), tmp = `${file}.${k}.tmp.mp4`;
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(F), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'fast', '-crf', '17', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-vf', 'scale=out_range=tv', '-r', String(F), tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = n0 + k * len; i < Math.min(n1, n0 + (k + 1) * len); i++) { await pg.evaluate((t) => window.seek(t), i / F); const s = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 93, optimizeForSpeed: true }); if (!ff.stdin.write(Buffer.from(s.data, 'base64'))) await new Promise((r) => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise((r, j) => ff.on('close', (c) => (c ? j(new Error('ffmpeg')) : r()))); fs.renameSync(tmp, `${file}.${k}.mp4`); await b.close();
  }));
  fs.writeFileSync(file + '.txt', [...Array(parts).keys()].map((k) => `file '${path.resolve(`${file}.${k}.mp4`)}'`).join('\n'));
  ff(['-f', 'concat', '-safe', '0', '-i', file + '.txt', '-c', 'copy', file]);
}
const ff = (a) => { const r = spawnSync('ffmpeg', ['-hide_banner', '-v', 'error', '-y', ...a], { encoding: 'utf8' }); if (r.status) { console.error(r.stderr); process.exit(1); } };

function sound(p) {   // every line at its time, then evened out to a steady level
  const ins = [], f = []; let n = 0;
  p.scenes.forEach((s, i) => s.lines.forEach((l, j) => { ins.push('-i', path.join(work, 'voice', `${i}-${j}.wav`)); f.push(`[${n}]aresample=48000,adelay=${Math.round(l.t0 * 1000)}:all=1[a${n}]`); n++; }));
  const raw = path.join(work, 'voice-raw.wav'), fin = path.join(work, 'voice.wav');
  ff([...ins, '-filter_complex', f.join(';') + ';' + [...Array(n).keys()].map((k) => `[a${k}]`).join('') + `amix=inputs=${n}:normalize=0,apad,atrim=0:${p.total.toFixed(3)}[o]`, '-map', '[o]', '-ac', '1', raw]);
  const m = spawnSync('ffmpeg', ['-hide_banner', '-i', raw, '-af', 'highpass=f=70,loudnorm=I=-15:TP=-1.5:LRA=7:print_format=json', '-f', 'null', '-'], { encoding: 'utf8' }).stderr, q = JSON.parse(m.slice(m.lastIndexOf('{'), m.lastIndexOf('}') + 1));
  ff(['-i', raw, '-af', `highpass=f=70,loudnorm=I=-15:TP=-1.5:LRA=7:measured_I=${q.input_i}:measured_TP=${q.input_tp}:measured_LRA=${q.input_lra}:measured_thresh=${q.input_thresh}:offset=${q.target_offset}:linear=true`, '-ar', '48000', '-ac', '2', fin]);
  return fin;
}
const mux = (v, a, o, extra = []) => ff(['-i', v, '-i', a, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', ...extra, o]);
const ts = (t) => { const m = Math.round(t * 1000); return `${String(Math.floor(m / 3600000)).padStart(2, '0')}:${String(Math.floor(m / 60000) % 60).padStart(2, '0')}:${String(Math.floor(m / 1000) % 60).padStart(2, '0')},${String(m % 1000).padStart(3, '0')}`; };
const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

(async () => {
  const name = def.file;
  if (step === 'script') fs.writeFileSync(path.join(work, 'script.json'), JSON.stringify({ voice: def.voice, speed: def.speed, scenes: def.scenes.map((s) => ({ lines: s.lines.map((l) => ({ say: l.say, tts: l.tts || l.say.replace(/\u00a0/g, ' ') })) })) }));
  else if (step === 'capture') await capture();
  else if (step === 'stills') {   // stills <times|scenes> [wide|tall]: "scenes" = near the end of every spoken line
    const fmt = a2 || 'wide', p = plan(fmt), b = await chromium.launch(BR), pg = await stagePage(b, p, fmt); await guard(pg, p);
    const T = a1 === 'scenes' ? p.scenes.flatMap((s) => s.lines.map((l) => l.t1 - .12)) : a1.split(',').map(Number); const d = path.join(work, 'stills'); fs.mkdirSync(d, { recursive: true }); fs.readdirSync(d).filter((f) => f.startsWith(fmt)).forEach((f) => fs.rmSync(path.join(d, f)));
    for (const t of T) { await pg.evaluate((t) => window.seek(t), t); await pg.screenshot({ path: path.join(d, `${fmt}-${t.toFixed(1).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 90 }); }
    await b.close(); console.log(`${T.length} stills, video ${p.total.toFixed(1)}s`); p.scenes.forEach((s) => console.log(clock(s.t0), s.title || s.chapter || ''));
  } else if (step === 'render') { const p = plan(); await render(a1, 0, null, path.join(work, `${a1}.mp4`)); mux(path.join(work, `${a1}.mp4`), sound(p), path.join(out, a1 === 'tall' ? `${name}-upright-9x16.mp4` : `${name}-wide-16x9.mp4`)); console.log('made', a1, p.total.toFixed(1) + 's'); }
  else if (step === 'sample') { const p = plan(); await render('wide', 0, 15, path.join(work, 'sample.mp4')); mux(path.join(work, 'sample.mp4'), sound(p), path.join(work, 'sample-15s.mp4')); console.log('sample made'); }
  else if (step === 'finish') {
    const p = plan(); fs.writeFileSync(path.join(out, `${name}-captions.srt`), p.sub.map((c, i) => `${i + 1}\n${ts(c.t0)} --> ${ts(c.t1)}\n${c.text}\n`).join('\n'));
    const b = await chromium.launch(BR), pg = await stagePage(b, { ...p, scenes: [{ graphic: def.thumb, demo: false, t0: 0, t1: 9, lines: [{ t0: -9, t1: 9, say: '' }] }], cams: p.cams }, 'wide');
    await pg.addStyleTag({ content: '.url,.pill{display:none!important}' }); await pg.evaluate(() => window.seek(5)); await pg.screenshot({ path: path.join(work, 'thumb.png') }); await b.close(); ff(['-i', path.join(work, 'thumb.png'), '-vf', 'scale=1280:720:flags=lanczos', path.join(out, `${name}-thumbnail.png`)]);
    const y = def.youtube, ch = []; for (const s of p.scenes) if (s.chapter && (!ch.length || s.t0 - ch[ch.length - 1][0] >= 10)) ch.push([ch.length ? s.t0 : 0, s.chapter]);
    const NOTE = 'An AI-generated voice-over was used, read from the text in this video.', body = [...y.description, `Start free: ${y.link}`, 'The screens show demo data for an invented business.', ...(y.after || [])];
    fs.writeFileSync(path.join(out, `${name}-youtube.txt`), [`WIDE VIDEO`, `Title: ${y.title}`, '', 'Description:', ...body.flatMap((x) => [x, '']), ...(ch.length > 2 ? ['Chapters', ...ch.map(([t, c]) => `${clock(t)} ${c}`), ''] : []), NOTE, '', y.hashtags.join(' '), '', `Tags: ${y.tags.join(', ')}`, `Captions: upload ${name}-captions.srt (English, United Kingdom)`, `Thumbnail: ${name}-thumbnail.png`, 'Audience: not made for kids', '', 'UPRIGHT VIDEO (Short)', `Title: ${y.shortTitle}`, '', 'Description:', y.description[0], '', `Start free: ${y.link}`, '', NOTE, '', [...y.hashtags, '#Shorts'].join(' '), ''].join('\n'));
    console.log('captions, thumbnail and YouTube text made');
  }
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
