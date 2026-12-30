// © 2026 SP Data Consultancy Ltd. "Get an AI policy" in the studio look (Stuart, 30 Dec 2026), for the 0.85.0 to 0.89.x screens.
const path = require('path'), demo = require('../aisafekeep-shared/studio-demo.js');
const paper = (tall, img, s, name, W, maxH) => { const b = s.boxes.top, k = W / (b.w + 60), H = Math.min((b.h + 50) * k, maxH); return `<div class="paper" data-l="0" data-a="paper" data-k=".7" style="width:${W}px;height:${H}px"><img src="${img(name)}" style="width:${s.w * k}px;left:${-(b.x - 30) * k}px;top:${-(b.y - 22) * k}px"></div>`; };
module.exports = {
  file: 'get-an-ai-policy', plan: 'protect', voice: 'bm_george', speed: 1.0,
  icon: path.join(__dirname, '../aisafekeep-shared/aisk-icon-512.png'),

  async capture({ open }) {
    const m = await open(true); await m.go('__demo/signin'); await m.keep(); const w = await open(false);
    const both = async (url, name, boxes) => { await w.go(url); await w.state(name, boxes); await m.go(url); await m.state(name + '-m', boxes); };
    const li = (n) => `ol.su li:nth-child(${n})`; await both('setup', 'setup', { s2: li(2), s3: li(3), s4: li(4), s24: [li(2), li(4)] });
    await demo.tool(m); await demo.colours(m); await demo.check(m);
    const sec = 'summary:has-text("4. Approved AI tools")', open4 = async (h) => { await h.p.locator(sec).click(); await h.p.evaluate(() => { const t = document.querySelector('textarea[name=tools]'); t.style.height = (innerWidth < 600 ? 200 : t.scrollHeight + 4) + 'px'; }); };
    for (const [h, x] of [[w, ''], [m, '-m']]) {
      const pol = { list: ['summary:has-text("1. Why we have this policy")', 'summary:has-text("6. What we use AI for")'], four: sec };
      await h.go('policy'); await h.state('policy' + x, pol); await open4(h); await h.state('section' + x, { ...pol, open: 'details:has(textarea[name=tools])' }); }
    const ap = { fill: ['#approve h2', '#approve label[for=ok]'], done: ['#approve p.help:has-text("not legal advice")', '#approve button:has-text("Save and approve")'], by: '#by', ok: '#ok', button: '#approve button:has-text("Save and approve")' };
    await m.go('policy'); await m.p.fill('#by', ''); await m.state('approve1', ap); await m.p.fill('#by', 'Sam Fielding, Director'); await m.state('approve2', ap); await m.p.check('#ok'); await m.state('approve3', ap);
    await m.tap('#approve button:has-text("Save and approve")'); await m.state('approved', { pill: 'main .pill.green:has-text("Approved: version")' });
    await both('policy/print', 'print', { top: ['h1', 'h2:has-text("3. Our AI lead")'] });
    await demo.guide(m); await demo.staff(m); for (const n of [0, 1, 2]) await demo.agree(m, n);
    await m.go('__demo/stafflink?n=3'); await m.p.locator('main input[type=checkbox]').last().check(); await m.state('link', { read: ['a.tile:has-text("1. Read the staff guide")', 'a.tile:has-text("2. Read the AI policy")'], agree: 'form.card', button: 'button:has-text("I agree")' });
    await both('team/staff', 'staff', { count: '#people' });
  },

  scenes: [
    { chapter: 'When a customer asks', lines: [ { say: 'A customer asks: do you have an AI policy? Could you send one today?', pause: .35 } ],
      graphic: ({ tall }) => `<div class="center"><div class="card" style="width:${tall ? 940 : 1120}px;padding:44px 48px"><div style="display:flex;align-items:center;gap:20px"><span style="width:72px;height:72px;border-radius:50%;background:#14284B;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:32px">C</span><div><div style="font-weight:700;font-size:34px">A customer</div><div style="font-size:27px;color:#4a5872">Before we sign</div></div></div>
        <div style="background:#f1eefa;border-radius:22px;padding:32px 36px;margin-top:30px;font-size:${tall ? 48 : 46}px;line-height:1.35;font-weight:600;min-height:${tall ? 200 : 200}px" data-l="0" data-d="0" data-k="3.4" data-a="type">Do you have an AI policy? Could you send us a copy today?</div></div></div>` },
    { chapter: 'What you will have', lines: [ { say: 'Here is one that is written, dated and approved. This is how you get there.' } ],
      graphic: ({ tall, img, states }) => { const n = tall ? 'print-m' : 'print'; return `<div class="center" style="${tall ? '' : 'padding-top:120px;padding-bottom:110px'}">${paper(tall, img, states[n], n, tall ? 860 : 1180, tall ? 940 : 760)}</div>`; } },
    { chapter: 'Three short steps first', kicker: 'First, in Set up', title: 'Three short steps', items: [{ icon: '2', text: 'List your AI tools', l: 0, d: 1.6 }, { icon: '3', text: 'Confirm what can go in', l: 1 }, { icon: '4', text: 'Check each tool', l: 2 }], lines: [
      { say: 'First, three short steps. List your AI tools.', do: [{ show: 'setup' }, { at: .4, show: 'setup-m', look: 's2' }], pause: .12 },
      { say: 'Confirm what can go into them.', do: [{ look: 's3' }], pause: .12 },
      { say: 'And check how each one is set up.', do: [{ look: 's4' }] } ] },
    { chapter: 'Read your draft', kicker: 'With the Protect plan', title: 'It’s already drafted', items: [{ text: '18 short sections', l: 0, d: 2.4 }, { text: 'Change any wording', l: 1, d: 1.6 }], lines: [
      { say: 'Then open your AI policy. It is already drafted from your answers, in eighteen short sections.', do: [{ show: 'policy', y: 0, menu: false }, { at: .4, show: 'policy-m', look: 'list' }] },
      { say: 'Open any section to read it, or to change the wording.', do: [{ at: .1, tap: 'four' }, { at: .22, show: 'section-m', look: 'open' }] } ] },
    { chapter: 'Approve it', kicker: 'When you’re happy', title: 'Read it, then approve it', items: [{ text: 'Your name and role', l: 0, d: 1.2 }, { text: 'A draft, not legal advice', l: 1 }, { text: 'Every version kept', l: 2 }], lines: [
      { say: 'When you are happy with it, add your name, tick to say you have read it, and press Save and approve.', do: [{ show: 'approve1', look: 'fill' }, { at: .3, show: 'approve2', keep: true }, { at: .52, tap: 'ok' }, { at: .56, show: 'approve3', keep: true }, { at: .76, look: 'done' }] },
      { say: 'It is a draft for you to approve, not legal advice.', do: [{ at: .9, tap: 'button' }] },
      { say: 'Every approved version is kept, with the date and who approved it.', do: [{ show: 'approved', look: 'pill' }] } ] },
    { chapter: 'Share it with your team', kicker: 'With a subscription', title: 'Your team agrees it', items: [{ text: 'A link for each person', l: 0, d: 1.2 }, { text: 'See who has agreed', l: 1 }], lines: [
      { say: 'With a subscription, each person gets a link, to read the policy and agree it.', do: [{ show: 'link', look: 'read' }, { at: .62, look: 'agree' }, { at: .92, tap: 'button' }] },
      { say: 'And you can see who has.', do: [{ show: 'staff', look: 'count', trim: .55 }] } ] },
    { chapter: 'Ready to send', demo: false, hold: 1.2, lines: [
      { say: 'So next time someone asks, you can send it the same day.' },
      { say: 'Start with the free AI check, at aisafekeep.com.', tts: 'Start with the free AI check, at AI SafeKeep dot com.' } ],
      graphic: ({ tall, shapes }) => `<div class="center"><div style="display:flex;${tall ? 'flex-direction:column;' : ''}gap:26px;align-items:center">${['Written', 'Approved', 'Dated'].map((t, i) => `<div class="chip" data-l="0" data-d="${.2 + i * .3}" data-a="pop" style="padding:28px 40px;font-size:${tall ? 50 : 44}px"><span style="width:52px;height:52px">${shapes.tick}</span>${t}</div>`).join('')}</div>
        <div class="big" data-l="0" data-d="1.2" data-a="up" style="margin-top:70px">Your AI policy,<br>ready to send</div><div data-l="1" data-d=".2" data-a="up" style="margin-top:44px;font-weight:800;font-size:60px;color:#7B3FC4">aisafekeep.com</div></div>` },
  ],

  thumb: ({ img, states }) => `<div style="position:absolute;left:90px;top:290px;width:960px"><div style="font-weight:800;font-size:142px;line-height:1;letter-spacing:-.04em">Got an<br><span style="color:#7B3FC4">AI policy</span>?</div><div style="font-size:48px;font-weight:700;color:#4a5872;margin-top:48px">From a draft to an approved one</div></div>
    <div style="position:absolute;right:110px;top:150px;transform:rotate(1.5deg)">${paper(true, img, states['print-m'], 'print-m', 760, 800).replace('data-a="paper"', '')}</div>`,

  youtube: {
    title: 'How to get an AI policy for your small business: drafted, read and approved', shortTitle: 'A customer asks for your AI policy', link: 'https://aisafekeep.com/ai-policy',
    description: [
      'An AI policy sets out which AI tools your team can use, what information can go into them, who checks the results and what to do when something goes wrong. Keep it short and specific to how your business actually uses AI.',
      'This video shows how AI SafeKeep drafts one from your answers for you to read, change and approve, and how your team then reads and agrees it. The AI check is free. The policy is part of the Protect plan, and staff links come with a subscription.',
      'It is a draft you approve, not legal advice.' ],
    tags: ['AI policy', 'AI policy template', 'AI policy for small business', 'AI acceptable use policy', 'staff AI use', 'AI governance', 'small business AI', 'UK small business', 'AI SafeKeep'],
    hashtags: ['#AIpolicy', '#SmallBusiness', '#AISafeKeep'] },
};
