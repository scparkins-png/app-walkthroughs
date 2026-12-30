// © 2026 SP Data Consultancy Ltd. "What data can go into AI?" in the studio look (Stuart, 30 Dec 2026), for the
// 0.85.0 to 0.89.x screens: the app suggests a colour for each kind of information and the owner confirms them.
const path = require('path');
module.exports = {
  file: 'what-data-can-go-into-ai', plan: 'assess', voice: 'bm_george', speed: 1.0,
  icon: path.join(__dirname, '../aisafekeep-shared/aisk-icon-512.png'),

  async capture({ open }) {
    const h = await open(true); await h.go('__demo/signin'); await h.keep(); const w = await open(false);
    await h.go('setup'); await h.state('setup', { step3: 'ol.su li:nth-child(3)', list: ['ol.su li:nth-child(1)', 'ol.su li:nth-child(4)'] });
    const card = (n) => `form section:has-text("${n}")`;
    await w.go('pack/data'); await w.state('lists', { black: card('Black: never goes in'), red: card('Red: approved tools only'), amber: card('Amber: use with care'), green: card('Green: fine to use'), all: [card('Black: never goes in'), card('Red: approved tools only'), card('Amber: use with care'), card('Green: fine to use')] });
    await h.go('pack/data'); await h.state('lists-m', { black: card('Black: never goes in'), red: card('Red: approved tools only'), green: card('Green: fine to use'), amberopen: `${card('Amber: use with care')} summary`, amber: card('Amber: use with care'), confirm: 'button:has-text("Confirm these colours")' });
    await h.p.locator(`${card('Amber: use with care')} summary`).first().click();
    const row = `${card('Amber: use with care')} details > *:has-text("Internal meeting notes")`;
    await h.state('change', { amber: card('Amber: use with care'), row, red: `${row} label:has-text("Red")`, confirm: 'button:has-text("Confirm these colours")' });
    await h.p.locator(`${row} label:has-text("Red")`).first().click(); await h.state('changed', { row, confirm: 'button:has-text("Confirm these colours")' });
    await h.tap('button:has-text("Confirm these colours")'); await h.state('saved', { ok: 'main :text("Your traffic-light card is ready")' });
    await w.go('pack/print'); await w.state('print', { card: '.card4' });
  },

  scenes: [
    { chapter: 'Can I put this into AI?', demo: true, lines: [
      { say: 'Can your team paste this into AI?', pause: .2 },
      { say: 'Without an agreed answer, they have to guess.', pause: .3 } ],
      graphic: ({ tall, shapes }) => `<div class="center"><div class="card" style="width:${tall ? 940 : 1120}px;padding:${tall ? 40 : 44}px">
        <div style="display:flex;align-items:center;gap:14px;font-weight:700;font-size:28px;color:#4a5872"><span style="width:16px;height:16px;border-radius:50%;background:#7B3FC4"></span>AI chat</div>
        <div style="background:#f1eefa;border-radius:22px;padding:30px 34px;margin-top:26px;font-size:${tall ? 40 : 38}px;line-height:1.4;font-weight:550;min-height:${tall ? 300 : 230}px" data-l="0" data-d="-.1" data-k="1.700" data-a="type">Write a reply to this customer. Priya Shah, 14 Mill Lane, says her March invoice is wrong and she has paid from her other account…</div></div>
        <div style="margin-top:${tall ? 44 : 40}px" class="big" data-l="0" data-d=".5" data-a="up">Can I put this into AI?</div></div>` },

    { chapter: 'The answer on one page', lines: [
      { say: 'Here is the answer on one page: four colours that show what can go into AI, and what never does.' } ],
      graphic: ({ tall, img, states }) => { const b = states.print.boxes.card, W = tall ? 900 : 1180, k = W / (b.w + 24), H = (b.h + 20) * k;
        return `<div class="center" style="${tall ? '' : 'padding-top:120px;padding-bottom:110px'}"><div class="paper" data-l="0" data-a="paper" data-k=".7" style="width:${W}px;height:${Math.min(H, tall ? 900 : 760)}px"><img src="${img('print')}" style="width:${1440 * k}px;left:${-(b.x - 12) * k}px;top:${-(b.y - 5) * k}px"></div></div>`; } },

    { chapter: 'Find it in Set up', kicker: 'Free, in Set up', title: 'Confirm what can go in', items: [{ icon: '3', text: 'Step 3 of Set up', sub: 'About 2 minutes', l: 0, d: .9 }], lines: [
      { say: 'In AI SafeKeep, open Set up and choose Confirm what can go into AI. It is free, and takes about two minutes.', do: [{ show: 'setup' }, { at: .32, look: 'step3' }, { at: .62, tap: 'step3' }] } ] },

    { chapter: 'The four colours', kicker: 'Suggested for you', title: 'Four colours, four lists', items: [
      { icon: 'black', text: 'Black', sub: 'Never goes in', l: 1 }, { icon: 'red', text: 'Red', sub: 'Approved tools only', l: 2 }, { icon: 'amber', text: 'Amber', sub: 'Use with care', l: 3 }, { icon: 'green', text: 'Green', sub: 'Fine to use', l: 4 } ], lines: [
      { say: 'It suggests a colour for each kind of information.', do: [{ show: 'lists', y: 150 }] },
      { say: 'Black never goes in: passwords, bank details, or anything about health.', do: [{ look: 'black' }] },
      { say: "Red is personal or confidential, like customer names and emails. It only goes into tools you have approved for it.", do: [{ look: 'red' }] },
      { say: 'Amber is business information, with the names taken out first.', do: [{ look: 'amber', dy: 55 }] },
      { say: 'Green is already public, so it is fine to use.', do: [{ look: 'green', dy: -20 }] } ] },

    { chapter: 'Change any you disagree with', kicker: 'You decide', title: 'Change any of them', items: [{ text: 'Pick another colour', l: 0, d: 1.6 }, { text: 'Add your own examples', l: 1 }], lines: [
      { say: 'Want to be stricter? Tap Change any of these, and pick another colour.', do: [{ show: 'lists-m', look: 'amber' }, { at: .42, tap: 'amberopen' }, { at: .5, show: 'change', look: 'row' }, { at: .86, tap: 'red' }, { at: .93, show: 'changed', keep: true }] },
      { say: 'You can add examples of your own, too.', do: [] } ] },

    { chapter: 'Confirm them', kicker: 'Nothing counts until you say so', title: 'Then confirm', items: [{ text: 'Your colours, agreed', l: 0, d: 2.4 }], lines: [
      { say: 'Then press Confirm these colours. Until you do, they are only suggestions.', do: [{ show: 'changed', look: 'confirm' }, { at: .3, tap: 'confirm' }, { at: .42, show: 'saved', y: 0 }, { at: .72, look: 'ok' }] } ] },

    { chapter: 'What you end up with', lines: [
      { say: 'Now everyone has the same answer. Print the card, and put it on the wall.' },
      { say: 'Agree yours free, at aisafekeep.com.', tts: 'Agree yours free, at AI SafeKeep dot com.' } ], hold: 1.2, demo: false,
      graphic: ({ tall, shapes, icon }) => `<div class="center"><div style="display:grid;grid-template-columns:repeat(${tall ? 1 : 4},auto);gap:${tall ? 22 : 26}px">${[['green', 'Fine to use'], ['amber', 'Use with care'], ['red', 'Approved tools only'], ['black', 'Never goes in']].map(([k, t], i) => `<div class="chip" data-l="0" data-d="${.15 + i * .22}" data-a="pop" style="padding:${tall ? '24px 40px' : '26px 32px'};font-size:${tall ? 44 : 34}px"><span style="width:${tall ? 54 : 44}px;height:${tall ? 54 : 44}px">${shapes[k]}</span>${t}</div>`).join('')}</div>
        <div class="big" data-l="0" data-d="1.3" data-a="up" style="margin-top:${tall ? 60 : 70}px">One answer for<br>your whole team</div><div data-l="1" data-a="up" style="margin-top:44px;font-weight:800;font-size:${tall ? 62 : 60}px;color:#7B3FC4">aisafekeep.com</div></div>` },
  ],

  thumb: ({ shapes }) => `<div style="position:absolute;left:90px;top:300px;width:1050px"><div style="font-weight:800;font-size:150px;line-height:1;letter-spacing:-.04em">Can I put<br>this into <span style="color:#7B3FC4">AI?</span></div><div style="font-size:46px;font-weight:700;color:#4a5872;margin-top:48px">Four colours. One answer for your team.</div></div>
    <div style="position:absolute;right:90px;top:200px;display:grid;gap:26px">${[['green', 'Fine to use'], ['amber', 'Use with care'], ['red', 'Approved tools only'], ['black', 'Never goes in']].map(([k, t]) => `<div class="chip" style="padding:36px 44px;font-size:48px;width:700px;white-space:nowrap"><span style="width:76px;height:76px">${shapes[k]}</span>${t}</div>`).join('')}</div>`,

  youtube: {
    title: 'What information can your team put into AI? Four colours, free', shortTitle: 'Can I put this into AI?', link: 'https://aisafekeep.com/what-data-can-go-into-ai',
    description: [
      'Four colours show your team what can go into AI. Green is already public. Amber is business information with the names taken out. Red is personal or confidential, only in tools approved for it. Black, such as passwords, bank details and health information, never goes in.',
      'This video shows how AI SafeKeep suggests a colour for each kind of information, how you change any you disagree with, and the traffic-light card you can print for the wall. It is part of the free Assess plan.' ],
    tags: ['what data can I put into AI', 'AI data protection', 'personal data AI', 'ChatGPT data', 'AI rules for staff', 'small business AI', 'UK GDPR AI', 'AI SafeKeep'],
    hashtags: ['#AI', '#DataProtection', '#SmallBusiness', '#AISafeKeep'] },
};
