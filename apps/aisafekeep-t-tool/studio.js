// © 2026 SP Data Consultancy Ltd. "Is your AI tool set up properly?" in the studio look (31 Dec 2026), for the 0.89.x screens.
const demo = require('../aisafekeep-shared/studio-demo.js'), B = require('../aisafekeep-shared/studio-bits.js');
const mot = (n) => `main form:has([name=done_by]) .card >> nth=${n}`;
module.exports = {
  file: 'is-your-ai-tool-set-up-properly', plan: 'protect', voice: 'bm_george', icon: B.icon,
  async capture({ open }) {
    const m = await open(true); await m.go('__demo/signin'); await m.keep(); const w = await open(false); await demo.tool(m); await demo.colours(m);
    await m.go('pack/tools/1/mot?plan=business'); const c = { one: mot(0), two: mot(1), three: mot(2), done: `main form:has([name=done_by]) .card label:has-text("Done") >> nth=0`, it: '#it' }; await m.state('mot', c);
    await m.p.evaluate(() => { document.querySelector('input[type=radio][name^=a_][value=done]').checked = true; }); await m.state('mot2', c);
    await demo.check(m); await m.state('after', { allowed: 'main .card:has-text("What information can go into")' });
    for (const [h, x] of [[w, ''], [m, '-m']]) { await h.go('pack/tools/1/card'); await h.state('card' + x, { top: ['h1', 'table'], sheet: ['h1', 'tr:has-text("Leavers are removed")'], facts: 'table', due: 'tr:has-text("Next check due")' }); }
  },
  scenes: [
    { chapter: 'Fine or risky?', demo: false, lines: [{ say: 'The same AI tool can be fine, or risky. It depends how it is set up.', pause: .3 }],
      graphic: ({ tall, shapes }) => `<div class="center"><div class="big">Same AI tool.<br>Different risk.</div><div style="display:flex;${tall ? 'flex-direction:column;' : ''}gap:34px;margin-top:70px;align-items:center">${[['amber', 'Free, personal account'], ['green', 'Business account, checked']].map(([k, t], i) => `<div class="chip" data-l="0" data-d="${1 + i * .9}" data-a="pop" style="padding:34px 44px;font-size:${tall ? 48 : 44}px"><span style="width:54px;height:54px;flex:none">${shapes[k]}</span>${t}</div>`).join('')}</div></div>` },
    { chapter: 'The tool card', lines: [{ say: 'This is a tool card. It shows what was checked, when, and how much the tool is allowed to see.' }], graphic: B.result(['card', 'card-m'], 'sheet', { w: 1120, tw: 760, pad: 16 }) },
    { chapter: 'One setting at a time', kicker: 'With the Protect plan', title: 'Give it an AI MOT', items: [{ text: 'How to check it', l: 1, d: .5 }, { text: 'Why it matters', l: 1, d: 1.6 }], lines: [
      { say: 'Pick a tool from your list, and run its AI MOT. It takes you through the settings, one at a time.', do: [{ show: 'mot', y: 120 }, { at: .55, look: 'one' }] },
      { say: 'Each check tells you how to do it, and why it matters.', do: [] },
      { say: 'Is everyone on the business account? Is training on your data switched off?', do: [{ look: 'two' }, { at: .5, look: 'three' }] } ] },
    { chapter: 'Answer each check', kicker: 'You look, you record', title: 'Done, Not yet or Not sure', items: [{ text: 'We never connect to your tools', l: 1 }, { text: 'IT checks kept together', l: 2 }], lines: [
      { say: 'Answer Done, Not yet, or Not sure.', do: [{ show: 'mot', look: 'one' }, { at: .4, tap: 'done' }, { at: .52, show: 'mot2', keep: true }] },
      { say: 'We never connect to your tools. You look at the setting, and record what you find.', do: [] },
      { say: 'Checks for whoever looks after your IT are kept together, so you can pass them on.', do: [{ look: 'it' }] } ] },
    { chapter: 'What it is allowed', kicker: 'Your answer', title: 'What can go into it', items: [{ text: 'Allowed up to a colour', l: 0, d: 1.500 }, { text: 'Next check due', l: 1 }], lines: [
      { say: 'Then you see what information can go into that tool, and what to do to allow more.', do: [{ show: 'after', look: 'allowed' }] },
      { say: 'And the card shows when to check it again.', do: [{ show: 'card-m', look: 'due' }] } ] },
    { chapter: 'What you end up with', demo: false, hold: 1.2, lines: [{ say: 'Every tool checked, with a dated card to show for it.' }, { say: 'Start with the free AI check, at aisafekeep.com.', tts: 'Start with the free AI check, ' + B.url }], graphic: B.end(['Checked', 'Dated', 'Ready to show'], 'Know each AI tool<br>is set up properly', 1) },
  ],
  thumb: ({ shapes }) => B.thumbText('Does your <span style="color:#7B3FC4">AI</span><br>pass its MOT?', 'Check the settings, one at a time', 118) + B.thumbList([[shapes.tick, 'Business account'], [shapes.tick, 'Training switched off'], [shapes.tick, 'Two-step sign-in'], [shapes.tick, 'Connected apps']]),
  youtube: { title: 'Is your AI tool set up properly? An AI MOT for ChatGPT, Copilot and more', shortTitle: 'An MOT for your AI tools', link: 'https://aisafekeep.com/ai-tool-check',
    description: ["Check your AI tool's settings one at a time: a business account, training on your information switched off, two-step sign-in, connected apps, and who can see what.", "AI SafeKeep's AI MOT walks you through each setting for ChatGPT, Microsoft Copilot, Google Gemini, Claude and Zoho Zia, or any other tool, and gives you a printable tool card. We never connect to your AI tools: you check the settings and record what you found. It is part of the Protect plan."],
    tags: ['ChatGPT settings', 'Copilot settings', 'AI tool settings', 'ChatGPT training off', 'AI MOT', 'AI security settings', 'small business AI', 'AI SafeKeep'], hashtags: ['#AI', '#SmallBusiness', '#AISafeKeep'] },
};
