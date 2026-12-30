// © 2026 SP Data Consultancy Ltd. "How AI SafeKeep works" in the studio look (Stuart, 30 Dec 2026), for the 0.85.0 to 0.89.x screens.
const path = require('path'), demo = require('../aisafekeep-shared/studio-demo.js');
const chips = (list, tall, l, step = 0) => list.map((t, i) => `<div class="chip" data-l="${l}" data-d="${(i * step).toFixed(2)}" data-a="pop" style="padding:${tall ? '30px 44px' : '34px 44px'};font-size:${tall ? 52 : 46}px">${t}</div>`).join('');
module.exports = {
  file: 'how-ai-safekeep-works', plan: 'protect', voice: 'bf_emma', speed: 1.0,
  icon: path.join(__dirname, '../aisafekeep-shared/aisk-icon-512.png'),

  async capture({ open }) {
    const m = await open(true); await m.go('__demo/signin'); await m.keep(); const w = await open(false);
    const both = async (url, name, boxes) => { await w.go(url); await w.state(name, boxes); await m.go(url); await m.state(name + '-m', boxes); };
    await both('setup', 'setup', { list: ['ol.su li:first-child', 'ol.su li:last-child'], free: ['ol.su li:nth-child(1)', 'ol.su li:nth-child(3)'] });
    await m.go('check/q/t1?edit=1'); await m.p.evaluate(() => { document.querySelectorAll('input[type=radio]').forEach((r) => (r.checked = false)); });
    const q = { card: 'main form .q', unsure: 'label:has-text("Not sure")' };
    await m.state('q', q); await m.p.evaluate(() => { [...document.querySelectorAll('label')].find((l) => l.textContent.trim() === 'Not sure').querySelector('input').checked = true; }); await m.state('q2', q);
    await both('results', 'results', { areas: '.tiles', next: 'main .card:has-text("Your top 3 next steps")' });
    await m.go('pack/tools'); const chat = '#quick label:has-text("ChatGPT")';
    await m.state('tools', { list: ['#quick input[type=checkbox]', chat, '#quick label:has-text("Zoho Zia")'], one: '#quick input[type=checkbox]' }); await m.p.locator(chat).first().click(); await m.p.locator('#quick label:has-text("Business account")').first().click();
    await m.state('tools2', { one: ['#quick input[type=checkbox]', chat, '#quick input[type=text]:visible', '#quick label:has-text("Microsoft Copilot")'] });
    await demo.tool(m);
    await both('pack/data', 'data', { all: 'form section:has-text("Black: never goes in")' }); await demo.colours(m);
    await both('pack/tools/1/mot?plan=business', 'mot', { one: ['text=Two-step sign-in is on', '.opts:has-text("Not sure")'] }); await demo.check(m);
    await both('policy', 'policy', { list: ['summary:has-text("1. Why we have this policy")', 'summary:has-text("6. What we use AI for")'] });
    await demo.policy(m); await demo.guide(m); await demo.staff(m);
    await m.go('__demo/stafflink?n=0'); await m.p.locator('main input[type=checkbox]').last().check(); await m.state('link', { read: ['a.tile:has-text("1. Read the staff guide")', 'a.tile:has-text("2. Read the AI policy")'], agree: 'form.card', button: 'button:has-text("I agree")' });
    for (const n of [0, 1, 2]) await demo.agree(m, n);
    await both('team/staff', 'staff', { count: '#people' });
    await both('', 'home', { todo: 'main .hl:has(ul.su)' });
    await both('evidence?part=summary', 'summary', { table: 'table', top: ['h1', 'table'] });
  },

  scenes: [
    { chapter: 'What AI SafeKeep helps with', lines: [
      { say: 'Is your team using AI at work? Which tools, on whose accounts, and with what information?', pause: .3 } ], demo: false,
      graphic: ({ tall }) => `<div class="center"><div class="big">Is your team<br>using AI at work?</div><div style="display:flex;${tall ? 'flex-direction:column;' : ''}gap:28px;margin-top:70px;align-items:center">${['Which tools?', 'Whose accounts?', 'What information?'].map((t, i) => `<div class="chip" data-l="0" data-d="${[2, 2.900, 4][i]}" data-a="pop" style="padding:32px 44px;font-size:${tall ? 52 : 46}px">${t}</div>`).join('')}</div></div>` },
    { chapter: 'The result', lines: [
      { say: 'AI SafeKeep helps you answer that, agree the rules, and show what you have in place.' } ],
      graphic: ({ tall, img, states }) => { const s = states[tall ? 'summary-m' : 'summary'], b = s.boxes.top, W = tall ? Math.min(820, 930 / (b.h + 36) * (b.w + 40)) : 1180, k = W / (b.w + 40), H = Math.min((b.h + 36) * k, tall ? 960 : 760); return `<div class="center" style="${tall ? '' : 'padding-top:120px;padding-bottom:110px'}"><div class="paper" data-l="0" data-a="paper" data-k=".7" style="width:${W}px;height:${H}px"><img src="${img(tall ? 'summary-m' : 'summary')}" style="width:${s.w * k}px;left:${-(b.x - 20) * k}px;top:${-(b.y - 16) * k}px"></div></div>`; } },
    { chapter: 'Set up: six steps', kicker: 'Set up', title: 'Six steps, one list', items: [{ text: 'The first three are free', l: 1 }, { text: 'Stop and carry on any time', l: 1, d: 1.6 }], lines: [
      { say: 'It all starts in Set up: one list, with six steps.', do: [{ show: 'setup' }, { at: .45, look: 'list', trim: .87 }] },
      { say: 'The first three are free, and everything saves as you go.', do: [{ show: 'setup-m', look: 'free' }] } ] },
    { chapter: 'The free AI check', kicker: 'Step 1, free', title: 'Answer the AI check', items: [{ text: 'About 12 plain questions', l: 0, d: 1.8 }, { text: '“Not sure” is a fine answer', l: 1 }], lines: [
      { say: 'Step one is the AI check: about twelve plain questions, one at a time.', do: [{ show: 'q' }, { at: .4, look: 'card' }] },
      { say: 'Not sure is a fine answer.', do: [{ at: .35, tap: 'unsure' }, { at: .5, show: 'q2', keep: true }] } ] },
    { chapter: 'Your results', kicker: 'Your results', title: 'See where you stand', items: [{ icon: 'green', text: 'All good', l: 0, d: 2.1 }, { icon: 'amber', text: 'Take a look', l: 0, d: 2.8 }, { icon: 'red', text: 'Act now', l: 0, d: 3.4 }], lines: [
      { say: 'You see four key areas, each marked All good, Take a look, or Act now.', do: [{ show: 'results-m', look: 'areas' }] },
      { say: 'And your top three next steps.', do: [{ look: 'next' }] } ] },
    { chapter: 'List your tools, agree what goes in', kicker: 'Steps 2 and 3, free', title: 'Tools and information', items: [{ icon: '2', text: 'List your AI tools', l: 0 }, { icon: '3', text: 'Confirm what can go in', l: 1 }], lines: [
      { say: 'Next, list the AI tools people use for work.', do: [{ show: 'tools', look: 'list' }, { at: .55, tap: 'one' }, { at: .68, show: 'tools2', look: 'one' }] },
      { say: 'Then confirm what can go into them, and what never does.', do: [{ show: 'data', look: 'all' }] } ] },
    { chapter: 'Check, approve and share', kicker: 'Steps 4 to 6, with Protect', title: 'Make it official', items: [{ icon: '4', text: 'Check each tool', l: 0 }, { icon: '5', text: 'Approve your policy', l: 1 }, { icon: '6', text: 'Share it with your team', l: 2 }], lines: [
      { say: 'With the Protect plan, you check how each tool is set up.', do: [{ show: 'mot', menu: false }, { at: .45, show: 'mot-m', look: 'one' }] },
      { say: 'You read and approve an AI policy, already drafted from your answers.', do: [{ show: 'policy-m', look: 'list' }] },
      { say: 'And with a subscription, each person gets their own link to read and agree it. No account, and no password.', do: [{ show: 'link', look: 'read' }, { at: .5, look: 'agree' }, { at: .74, tap: 'button' }, { at: .86, show: 'staff', look: 'count', trim: .55 }] } ] },
    { chapter: 'Keep it going', kicker: 'On Home', title: 'Know what to do next', items: [{ text: 'A short to-do list', l: 0 }], lines: [
      { say: 'After that, Home shows a short list of what to do next.', do: [{ show: 'home-m', look: 'todo' }] } ] },
    { chapter: 'When someone asks', kicker: 'When someone asks', title: 'Answers on one page', items: [{ text: 'For customers', l: 0, d: 1 }, { text: 'For insurers', l: 0, d: 1.600 }], lines: [
      { say: 'And when a customer or an insurer asks how you use AI, you have the answers on one page.', do: [{ show: 'summary-m', look: 'table' }] } ] },
    { chapter: 'Start free', demo: false, hold: 1.2, lines: [
      { say: 'Start with the free AI check, at aisafekeep.com.', tts: 'Start with the free AI check, at AI SafeKeep dot com.' } ],
      graphic: ({ tall }) => `<div class="center"><div style="display:flex;${tall ? 'flex-direction:column;' : ''}gap:26px;align-items:center">${chips(['Rules agreed', 'Policy approved', 'Answers ready'], tall, 0, .2)}</div><div class="big" data-l="0" data-d=".7" data-a="up" style="margin-top:70px">Start with the<br>free AI check</div><div data-l="0" data-d="1.4" data-a="up" style="margin-top:44px;font-weight:800;font-size:60px;color:#7B3FC4">aisafekeep.com</div></div>` },
  ],

  thumb: () => `<div style="position:absolute;left:90px;top:270px;width:960px"><div style="font-weight:800;font-size:138px;line-height:1;letter-spacing:-.04em">Is your team<br>using <span style="color:#7B3FC4">AI</span>?</div><div style="font-size:48px;font-weight:700;color:#4a5872;margin-top:48px">See how AI SafeKeep works</div></div>
    <div style="position:absolute;right:90px;top:176px;display:grid;gap:20px">${['Answer the AI check', 'List your AI tools', 'Agree what goes in', 'Check each tool', 'Approve your policy', 'Share it with your team'].map((t, i) => `<div class="chip" style="padding:20px 36px;font-size:46px;width:720px;white-space:nowrap"><b class="num" style="width:66px;height:66px;font-size:34px;${i < 3 ? 'background:#7B3FC4' : ''}">${i + 1}</b>${t}</div>`).join('')}</div>`,

  youtube: {
    title: 'How AI SafeKeep works: from a free AI check to an approved AI policy', shortTitle: 'Is your team using AI at work?', link: 'https://aisafekeep.com/guides/how-it-works',
    description: [
      'AI SafeKeep helps a small business see which AI tools its people use, agree what can go into them, and show what it has in place.',
      'This video follows Set up from start to finish: the free AI check, your tools list, what can go into AI, then, with the Protect plan, checking each tool, approving an AI policy and sharing it with your team.',
      'The first three steps are free. The policy is a draft you approve, not legal advice.' ],
    tags: ['AI for small business', 'AI policy', 'AI check', 'staff using AI', 'AI governance', 'AI rules for staff', 'small business AI', 'UK small business', 'AI SafeKeep'],
    hashtags: ['#AI', '#SmallBusiness', '#AISafeKeep'] },
};
