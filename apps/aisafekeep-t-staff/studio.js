// © 2026 SP Data Consultancy Ltd. "What AI are your staff using?" in the studio look (31 Dec 2026), for the 0.89.x screens.
const demo = require('../aisafekeep-shared/studio-demo.js'), B = require('../aisafekeep-shared/studio-bits.js');
module.exports = {
  file: 'what-ai-are-staff-using', plan: 'protect', voice: 'bf_emma', icon: B.icon,
  async capture({ open }) {
    const m = await open(true); await m.go('__demo/signin'); await m.keep(); const w = await open(false);
    await demo.tool(m); await demo.colours(m);
    await m.go('team/staff/import'); const paste = 'textarea[name="paste"]', chk = 'button:has-text("Check the list")', im = { form: [paste, chk], chk };
    await m.state('import', im); await m.p.fill(paste, demo.STAFF.join('\n')); await m.state('import2', im); await m.tap(chk);
    await m.p.locator('details:has-text("See the 4 people") summary').click(); await m.state('check', { all: ['main .card:has-text("4 people ready")', 'button:has-text("Add 4 people")'], add: 'button:has-text("Add 4 people")' }); await m.tap('button:has-text("Add 4 people")');
    await m.go('team/staff/send'); await m.state('send', { who: 'form.card:has-text("2. Choose who gets it")', go: 'button:has-text("Send emails")' }); await m.post('/team/staff/send', 'who=new');
    await m.go('__demo/stafflink?n=0'); await m.go(new URL(m.p.url()).pathname.slice(1) + '/ai-use');
    for (const v of ['chatgpt', 'copilot']) await m.p.locator(`label:has(input[name=tools][value=${v}]), input[name=tools][value=${v}] + label`).first().click();
    const fs = (n) => `main form fieldset >> nth=${n}`; await m.state('ask', { only: 'main .card:has-text("Only team totals")', q1: ['legend:has-text("Which AI tools")', 'main form :text("Something else") >> nth=0'], q2: fs(1), q3: fs(2), q4: fs(3) });
    await m.go('__demo/staffanswers');
    for (const [h, x] of [[w, ''], [m, '-m']]) { await h.go('team/staff'); await h.p.locator('#aiuse summary:has-text("See the totals")').click(); await h.state('totals' + x, { card: '#aiuse', steps: ['#aiuse h2', '#aiuse summary'], open: '#aiuse details', half: ['#aiuse details > summary', '#aiuse :text("Research and ideas")'], three: ['#aiuse h2', '#aiuse :text("Agree business accounts")'] }); }
  },
  scenes: [
    { chapter: 'Do you know what they use?', demo: false, lines: [{ say: 'Do you know which AI tools your staff use at work?', pause: .2 }, { say: 'If nobody has asked, you are guessing.', pause: .3 }],
      graphic: ({ tall }) => `<div class="center"><div class="big">Which AI tools do<br>your staff use?</div><div style="display:flex;${tall ? 'flex-direction:column;' : ''}gap:26px;margin-top:70px;align-items:center">${['ChatGPT?', 'Copilot?', 'Something else?'].map((t, i) => `<div class="chip" data-l="0" data-d="${1 + i * .5}" data-a="pop" style="padding:32px 44px;font-size:48px">${t}</div>`).join('')}</div></div>` },
    { chapter: 'What you will see', lines: [{ say: 'Here is the answer for one team: what they use, and what for. Totals only, with no names.' }], graphic: B.result(['totals-m', 'totals-m'], 'half', { w: 760, tw: 820, pad: 12 }) },
    { chapter: 'Add your staff', kicker: 'With the Protect plan', title: 'Add your staff', items: [{ text: 'Paste or upload a list', l: 0, d: 1.5 }, { text: 'Check it, then add them', l: 1 }], lines: [
      { say: 'In AI SafeKeep, go to Your staff, and paste or upload a list.', do: [{ show: 'import', y: 0 }, { at: .45, look: 'form' }, { at: .78, show: 'import2', keep: true }] },
      { say: 'Check it, then add everyone at once.', do: [{ show: 'check', look: 'all' }, { at: .75, tap: 'add' }] } ] },
    { chapter: 'Send their links', kicker: 'One go', title: 'Email their links', items: [{ text: 'Each person gets their own', l: 0, d: 1 }], lines: [
      { say: 'Then email each person their own link, in one go.', do: [{ show: 'send', look: 'who' }, { at: .8, tap: 'go' }] } ] },
    { chapter: 'Four quick questions', kicker: 'About 2 minutes each', title: 'Four quick questions', items: [{ icon: '1', text: 'Which AI tools', l: 1 }, { icon: '2', text: 'What for', l: 2 }, { icon: '3', text: 'Which account', l: 3 }, { icon: '4', text: 'What goes in', l: 4 }], lines: [
      { say: 'They answer four quick questions, with nothing to install and no account to set up.', do: [{ show: 'ask', y: 0 }, { at: .45, look: 'only' }] },
      { say: 'Which AI tools they use.', do: [{ look: 'q1' }], pause: .15 }, { say: 'What they use them for.', do: [{ look: 'q2' }], pause: .15 },
      { say: 'On which account.', do: [{ look: 'q3' }], pause: .15 }, { say: 'And what kind of information goes in.', do: [{ look: 'q4' }] } ] },
    { chapter: 'See the totals', kicker: 'Fair to everyone', title: 'Totals, never names', items: [{ text: 'No one is singled out', l: 0, d: 1.5 }, { text: 'Suggested next steps', l: 1 }], lines: [
      { say: "You see totals for the team, never one person's answers.", do: [{ show: 'totals-m', look: 'half' }] },
      { say: 'And we suggest what to do next, such as adding a tool to your list.', do: [{ look: 'three' }] } ] },
    { chapter: 'What you end up with', demo: false, hold: 1.2, lines: [{ say: 'Now your rules can fit the work people really do.' }, { say: 'See how to ask your team, at aisafekeep.com.', tts: 'See how to ask your team, ' + B.url }], graphic: B.end(['Everyone asked', 'No names', 'Rules that fit'], 'Know what AI<br>your team uses', 1) },
  ],
  thumb: ({ shapes, C }) => B.thumbText('What <span style="color:#7B3FC4">AI</span> is your<br>team using?', 'Four questions. No names.', 124) + B.thumbList([['<b class="num" style="width:66px;height:66px;font-size:34px">1</b>', 'Which tools?'], ['<b class="num" style="width:66px;height:66px;font-size:34px">2</b>', 'What for?'], ['<b class="num" style="width:66px;height:66px;font-size:34px">3</b>', 'Which account?'], ['<b class="num" style="width:66px;height:66px;font-size:34px">4</b>', 'What goes in?']]),
  youtube: { title: 'How to find out what AI your staff are using (without singling anyone out)', shortTitle: 'What AI does your team use?', link: 'https://aisafekeep.com/what-ai-are-staff-using',
    description: ["Ask them, in a way that's quick and doesn't single anyone out. AI SafeKeep emails each person a link with four short questions: which AI tools they use, what for, on which account, and what kind of information goes in. You see team totals only, never one person's answers.", 'We never connect to your AI tools or see what anyone types into them. The AI check is free; asking your staff is part of the Protect plan.'],
    tags: ['shadow AI', 'staff AI use', 'what AI do my staff use', 'AI survey staff', 'AI acceptable use', 'small business AI', 'HR AI', 'AI SafeKeep'], hashtags: ['#ShadowAI', '#SmallBusiness', '#AISafeKeep'] },
};
