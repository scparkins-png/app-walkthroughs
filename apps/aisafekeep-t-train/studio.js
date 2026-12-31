// © 2026 SP Data Consultancy Ltd. "How to train your staff to use AI safely" in the studio look (31 Dec 2026), for the 0.89.x screens.
const demo = require('../aisafekeep-shared/studio-demo.js'), B = require('../aisafekeep-shared/studio-bits.js');
module.exports = {
  file: 'train-your-staff-to-use-ai-safely', plan: 'protect', voice: 'bf_emma', icon: B.icon,
  async capture({ open }) {
    const m = await open(true); await m.go('__demo/signin'); await m.keep(); const w = await open(false);
    await demo.tool(m); await demo.colours(m); await demo.check(m); await demo.policy(m);
    await m.go('team/guide'); await m.p.evaluate(() => document.querySelectorAll('main form .q textarea').forEach((t) => { t.style.height = '210px'; }));
    const g = { one: 'main form .q >> nth=0', two: 'main form .q >> nth=1', approve: ['h2:has-text("Approve")', 'button:has-text("Save and approve")'], button: 'button:has-text("Save and approve")', ok: 'main form input[type=checkbox]' };
    await m.state('guide', g); await m.p.locator('main form input[type=text]').last().fill('Sam Fielding, Director'); await m.p.locator('main form input[type=checkbox]').last().check(); await m.state('guide2', g); await demo.guide(m);
    for (const [h, x] of [[w, ''], [m, '-m']]) { await h.go('team/guide/print'); await h.state('print' + x, { top: ['h1', 'h2:has-text("3. Check it")'] }); }
    await m.go('team/practice'); await m.state('practice', { tiles: '.tiles', three: ['.tiles > * >> nth=0', '.tiles > * >> nth=2'], two: ['.tiles > * >> nth=0', '.tiles > * >> nth=1'], fact: '.tiles > * >> nth=1' });
    const right = 'main label:has-text("Check every fact")', e = { all: ['main .card >> nth=0', 'button:has-text("Check my answer")'], said: 'main .card >> nth=0', q: 'main form.q', right, go: 'button:has-text("Check my answer")' };
    await m.go('team/practice/fact'); await m.state('ex', e); await m.p.locator(right).click(); await m.state('ex2', e); await m.tap('button:has-text("Check my answer")'); await m.state('ex3', { ok: 'main .card.ok' });
    await demo.staff(m);
    await m.go('__demo/stafflink?n=0'); const link = m.p.url().replace(/^http:..[^/]+\//, ''); const T = (t) => `a.tile:has-text("${t}")`;
    await m.state('link', { read: [T('1. Read the staff guide'), T('2. Read the AI policy')], practice: T('Practice'), agree: 'form.card', button: 'button:has-text("I agree")' });
    for (const n of [0, 1, 2]) await demo.agree(m, n);
    for (const x of ['fact', 'colour']) { await m.go('__demo/stafflink?n=0'); await m.go(m.p.url().replace(/^http:..[^/]+\//, '').split('?')[0] + '/practice/' + x); for (let i = 0; i < 24; i++) { const go = m.p.locator('main button:has-text("Check my answer")'), next = m.p.locator('main a:has-text("Next"), main button:has-text("Next"), main a:has-text("Finish"), main button:has-text("Finish")'); if (await go.count()) { await m.p.locator('main form.q label').nth(x === 'fact' ? 1 : i % 4).click(); await go.click(); } else if (await next.count()) await next.first().click(); else break; await m.p.waitForLoadState(); await m.p.waitForTimeout(120); } }
    await m.go('team/staff'); await m.state('staff', { count: '#people', first: 'table.ct tr:has-text("Jo Brown") >> nth=0' });
  },
  scenes: [
    { chapter: 'Do they know the rules?', demo: false, lines: [{ say: 'You have agreed your AI rules. But does your team know them?', pause: .3 }], graphic: () => `<div class="center"><div class="big">You have AI rules.</div><div class="big" data-l="0" data-d="1.9" data-a="up" style="color:#7B3FC4;margin-top:20px">Does your team<br>know them?</div></div>` },
    { chapter: 'The one-page guide', lines: [{ say: 'Here is a one-page guide, in plain words, built from your own rules.' }], graphic: B.result(['print', 'print-m'], 'top', { w: 1180, tw: 760 }) },
    { chapter: 'Approve the guide', kicker: 'With the Protect plan', title: 'Your staff guide', items: [{ text: 'Drafted from your answers', l: 0, d: 1.500 }, { text: 'Change any part', l: 1 }, { text: 'Then approve it', l: 1, d: 1.300 }], lines: [
      { say: 'With the Protect plan, the staff guide is drafted for you.', do: [{ show: 'guide', y: 60 }, { at: .5, look: 'one' }] },
      { say: 'Change any part you like, then approve it.', do: [{ look: 'two' }, { at: .4, show: 'guide2', look: 'approve' }, { at: .88, tap: 'button' }] } ] },
    { chapter: 'Practise on real situations', kicker: 'About 3 minutes each', title: 'Five short exercises', items: [{ text: 'Real situations', l: 1 }, { text: 'Answers explained', l: 2 }, { text: 'Nobody fails', l: 2, d: 2.2 }], lines: [
      { say: 'Then there are five short practice exercises.', do: [{ show: 'practice', look: 'three' }] },
      { say: 'In this one, AI has drafted a reply to a customer. What should you do before you send it?', do: [{ show: 'ex', look: 'said' }, { at: .55, look: 'q' }, { at: .84, tap: 'right' }, { at: .9, show: 'ex2', keep: true }] },
      { say: 'It explains the right answer straight away, and nobody fails.', do: [{ show: 'ex3', look: 'ok' }] } ] },
    { chapter: 'Send each person a link', kicker: 'With a subscription', title: 'A link for each person', items: [{ text: 'No account to set up', l: 0, d: 2 }, { text: 'Read, agree, practise', l: 1 }], lines: [
      { say: 'With a subscription, each person gets their own link, with no account to set up.', do: [{ show: 'link', y: 0 }, { at: .5, look: 'read' }] },
      { say: 'They read the rules, agree them, and practise.', do: [{ look: 'read' }, { at: .4, look: 'agree' }, { at: .72, look: 'practice' }] } ] },
    { chapter: 'See who is up to date', kicker: 'On Your staff', title: 'See who’s up to date', items: [{ text: 'Who has agreed', l: 0, d: .6 }, { text: 'Who has practised', l: 0, d: 1.700 }], lines: [
      { say: 'And you can see who has agreed, and who has practised.', do: [{ show: 'staff', look: 'count' }, { at: .5, look: 'first' }] } ] },
    { chapter: 'What you end up with', demo: false, hold: 1.2, lines: [{ say: 'So your rules are something people know, not just a document.' }, { say: 'Start with the free AI check, at aisafekeep.com.', tts: 'Start with the free AI check, ' + B.url }], graphic: B.end(['Read', 'Agreed', 'Practised'], 'A team that<br>knows the rules', 1) },
  ],
  thumb: ({ shapes }) => B.thumbText('Train your<br>team on <span style="color:#7B3FC4">AI</span>', 'A one-page guide and short practice') + B.thumbList([[shapes.tick, 'Read'], [shapes.tick, 'Agree'], [shapes.tick, 'Practise']]),
  youtube: { title: 'How to train your staff to use AI safely: a one-page guide and practice', shortTitle: 'Does your team know your AI rules?', link: 'https://aisafekeep.com/train-staff-on-ai',
    description: ['Keep AI training short and practical: a plain staff guide to your own rules, a few minutes of practice on real situations, and a way to see who has read and agreed it.', 'AI SafeKeep drafts the guide from your answers for you to approve, and adds five short practice exercises, such as spotting a made-up fact. The guide and practice are part of the Protect plan. Staff links, and seeing who is up to date, come with a subscription.'],
    tags: ['AI training for staff', 'staff AI training', 'AI staff guide', 'train employees on AI', 'AI acceptable use', 'AI hallucination', 'small business AI', 'AI SafeKeep'], hashtags: ['#AITraining', '#SmallBusiness', '#AISafeKeep'] },
};
