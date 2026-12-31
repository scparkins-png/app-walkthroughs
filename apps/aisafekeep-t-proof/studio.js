// © 2026 SP Data Consultancy Ltd. "Show how you handle AI" in the studio look (31 Dec 2026), for the 0.89.x screens.
const demo = require('../aisafekeep-shared/studio-demo.js'), B = require('../aisafekeep-shared/studio-bits.js');
module.exports = {
  file: 'show-how-you-handle-ai', plan: 'protect', voice: 'bm_george', icon: B.icon,
  async capture({ open }) {
    const m = await open(true); await m.go('__demo/signin'); await m.keep(); const w = await open(false);
    await demo.tool(m); await demo.colours(m); await demo.check(m); await demo.policy(m); await demo.guide(m); await demo.staff(m); for (const n of [0, 1, 2]) await demo.agree(m, n);
    const q = (t) => `:text("${t}")`;
    for (const [h, x] of [[w, ''], [m, '-m']]) { await h.go('evidence?part=summary'); await h.state('sum' + x, { top: ['h1', 'table'], table: 'table', print: ':text("Print or save as PDF")', qs: [q('Questions we are often asked'), ':text("on business accounts") >> nth=0'], q1: q('Which AI tools do you use, and who approves') }); }
    await m.go('policy/share'); const sh = { form: 'form.card:has-text("Switch it on")', by: '#by', ok: '#ok', on: 'button:has-text("Switch on my page")', see: ['h1:has-text("uses AI")', 'main .card .card'] };
    await m.state('share', sh); await m.p.fill('#by', 'Sam Fielding, Director'); await m.p.check('#ok'); await m.state('share2', sh); await m.tap('button:has-text("Switch on my page")');
    await m.go('policy/share/print'); await m.p.evaluate(() => { const s = [...document.querySelectorAll('svg')].sort((a, b) => b.getBoundingClientRect().width - a.getBoundingClientRect().width)[0], r = s.getBoundingClientRect(), d = document.createElement('div'); d.textContent = 'Example'; d.style.cssText = `position:absolute;left:${r.left + r.width * .18}px;top:${r.top + scrollY + r.height * .34}px;width:${r.width * .64}px;height:${r.height * .32}px;background:#fff;border:2px solid #14284B;border-radius:12px;display:flex;align-items:center;justify-content:center;font:700 26px Inter;color:#14284B`; document.body.append(d); });   // a made-up page: nobody should scan it
    await m.state('qr', { card: 'svg >> nth=-1' });
  },
  scenes: [
    { chapter: 'When someone asks', demo: false, lines: [{ say: 'A bigger customer sends you a form. How do you use AI, and what do you do with our information?', pause: .3 }],
      graphic: ({ tall }) => `<div class="center"><div class="card" style="width:${tall ? 940 : 1100}px;padding:46px 50px"><div style="font-weight:800;font-size:${tall ? 46 : 44}px">Supplier questions</div>${['How do you use AI?', 'What happens to our information?', 'Who is responsible?'].map((t, i) => `<div data-l="0" data-d="${[1.700, 3, 4][i]}" data-a="up" style="margin-top:30px;font-size:${tall ? 42 : 38}px;font-weight:650">${i + 1}. ${t}<div style="height:58px;border:3px solid #d9dfea;border-radius:12px;margin-top:14px"></div></div>`).join('')}</div></div>` },
    { chapter: 'The answer on one page', lines: [{ say: 'Here is your answer on one page: your policy, who is responsible, your tools, and what never goes in.' }], graphic: B.result(['sum', 'sum-m'], 'top', { w: 1180, tw: 640 }) },
    { chapter: 'It fills in as you work', kicker: 'With the Protect plan', title: 'Summary and evidence', items: [{ text: 'Fills in as you work', l: 0, d: 2 }, { text: 'Common questions answered', l: 1 }, { text: 'Honest about its source', l: 2 }], lines: [
      { say: 'It is called Summary and evidence, and it fills in from what you have already done.', do: [{ show: 'sum-m', look: 'table' }] },
      { say: 'It answers the questions people often ask.', do: [{ look: 'qs' }] },
      { say: 'And it says where each answer comes from, so nothing is overstated.', do: [] } ] },
    { chapter: 'Print it or send it', kicker: 'Ready to go', title: 'Print it or send it', items: [{ text: 'On paper, or as a PDF', l: 0, d: .5 }], lines: [
      { say: 'Print it, or save it as a PDF and send it.', do: [{ show: 'sum-m', look: 'print' }, { at: .5, tap: 'print' }] } ] },
    { chapter: 'Your share page', kicker: 'With a subscription', title: 'Your own share page', items: [{ text: 'See it before it’s public', l: 1 }, { text: 'Switch it off any time', l: 2 }, { text: 'QR card and link', l: 3 }], lines: [
      { say: 'With a subscription, you can also have a page to share.', do: [{ show: 'share', y: 0 }] },
      { say: 'You see what people will see before you switch it on.', do: [{ look: 'see' }] },
      { say: 'You choose when it goes on, and you can switch it off at any time.', do: [{ show: 'share2', look: 'form' }, { at: .45, tap: 'on' }] },
      { say: 'It comes with a QR card for your counter or window.', do: [{ show: 'qr', look: 'card' }] } ] },
    { chapter: 'What you end up with', demo: false, hold: 1.2, lines: [{ say: 'It is a record of what you have in place, not a certificate.' }, { say: 'Start with the free AI check, at aisafekeep.com.', tts: 'Start with the free AI check, ' + B.url }], graphic: B.end(['On one page', 'Dated', 'Honest'], 'Ready when<br>someone asks', 1) },
  ],
  thumb: ({ img, states }) => B.thumbText('How do you<br>handle <span style="color:#7B3FC4">AI?</span>', 'Answer it on one page', 134) + `<div style="position:absolute;right:120px;top:140px;transform:rotate(1.5deg)">${B.paper(img, states, 'sum-m', 'top', 700, 800, { still: true })}</div>`,
  youtube: { title: 'How to show customers or insurers how your business handles AI', shortTitle: '"How do you handle AI?"', link: 'https://aisafekeep.com/show-how-you-handle-ai',
    description: ['Keep one dated record of what you have in place: your approved AI policy, your AI tools and their checks, what information can go in, and who has agreed the rules.', "AI SafeKeep turns it into a one-page summary with the evidence behind it, ready to print or send, and a share page with a QR card you can switch on. It's a record of what you have in place, not a certificate. The summary is part of the Protect plan, and the share page comes with a subscription."],
    tags: ['AI governance', 'AI questionnaire', 'supplier questionnaire AI', 'AI evidence', 'AI insurance', 'small business AI', 'AI transparency', 'AI SafeKeep'], hashtags: ['#AIgovernance', '#SmallBusiness', '#AISafeKeep'] },
};
