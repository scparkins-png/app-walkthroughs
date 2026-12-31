// © 2026 SP Data Consultancy Ltd. "Do you need a DPIA for AI?" in the studio look (31 Dec 2026), for the 0.89.x screens.
const demo = require('../aisafekeep-shared/studio-demo.js'), B = require('../aisafekeep-shared/studio-bits.js');
module.exports = {
  file: 'do-you-need-a-dpia-for-ai', plan: 'protect', voice: 'bf_emma', icon: B.icon,
  async capture({ open }) {
    const m = await open(true); await m.go('__demo/signin'); await m.keep(); const w = await open(false); await demo.tool(m); await demo.colours(m);
    await m.go('pack/dpia'); const box = { q1: ['form.card :text("1. Does any information")', ':text("checklist item: Personal data")'], q2: ['form.card :text("2. Does it include")', ':text("checklist item: Special category")'], q4: ['form.card :text("4. Does AI help")', ':text("checklist item: Evaluation")'], intro: 'form.card > p >> nth=0', see: 'button:has-text("See my answer")' };
    await m.p.evaluate(() => document.querySelectorAll('form.card input[type=radio]').forEach((r) => (r.checked = false))); await m.state('ask', box);
    await m.p.evaluate(() => { document.querySelectorAll('form.card input[type=radio]').forEach((r) => (r.checked = r.value === (['q1', 'q2'].includes(r.name) ? 'yes' : 'no'))); }); await m.state('ask2', box);
    await m.tap('button:has-text("See my answer")'); await m.state('answer', { card: '.dres', head: ['.dres h2', '.dres li'], check: '.dres :text("Check this with the ICO") >> nth=0', print: ':text("Print or save this record")' });
    await m.p.locator(':text("Print or save this record")').first().evaluate((a) => (a.closest('a').target = '')); await m.tap(':text("Print or save this record")'); const pr = m.p.url().replace(/^http:..[^/]+\//, '');
    for (const [h, x] of [[w, ''], [m, '-m']]) { await h.go(pr); await h.state('record' + x, { top: ['h1', 'h1 ~ * >> nth=5'] }); }
    await m.go('pack/dpia/doc'); const sec = (t) => `form section:has(h2:has-text("${t}"))`; await m.state('doc', { a: sec("What you're using AI for"), b: sec('Whose information'), sign: ['h2:has-text("Sign-off and review")', 'input[type=date]'] });
  },
  scenes: [
    { chapter: 'Do you need one?', demo: false, lines: [{ say: "If people's information goes into AI, do you need a DPIA?", tts: "If people's information goes into AI, do you need a D P I A?", pause: .2 }, { say: 'That is a data protection impact assessment.', pause: .3 }], graphic: () => `<div class="center"><div class="big">Do you need<br>a DPIA for AI?</div><div class="lead" data-l="1" data-a="up">Data protection impact assessment</div></div>` },
    { chapter: 'What you get', lines: [{ say: 'Nine short questions give you an answer, with the reasons, and a dated record to keep.' }], graphic: B.result(['record', 'record-m'], 'top', { w: 1120, tw: 760 }) },
    { chapter: 'Nine questions', kicker: 'Free, about 5 minutes', title: 'Nine short questions', items: [{ text: 'Based on the ICO checklist', l: 0, d: 2 }, { text: 'Sensitive information?', l: 1 }, { text: 'Judging people?', l: 2 }], lines: [
      { say: "The screening is free, and it is based on the ICO's own checklist.", do: [{ show: 'ask', y: 0 }, { at: .5, look: 'q1' }] },
      { say: 'Does any sensitive information go in, such as health?', do: [{ look: 'q2' }] },
      { say: 'Does AI help to judge, score or decide things about people?', do: [{ look: 'q4' }] } ] },
    { chapter: 'Your answer', kicker: 'Saved with the date', title: 'A clear answer', items: [{ text: 'With the reasons', l: 1, d: 1 }, { text: 'Check it with the ICO, your DPO or privacy lead', l: 2 }], lines: [
      { say: 'Then press See my answer.', do: [{ show: 'ask2', look: 'see' }, { at: .5, tap: 'see' }] },
      { say: 'In this example it is yes, because sensitive information goes in.', do: [{ show: 'answer', look: 'head' }] },
      { say: 'It is a guide. Check your answer with the ICO, or your DPO or privacy lead.', do: [{ look: 'check' }] } ] },
    { chapter: 'Write it in the app', kicker: 'With the Protect plan', title: 'Write it here too', items: [{ text: 'Drafted from your answers', l: 0, d: 2 }, { text: 'Approved, with a review date', l: 1 }], lines: [
      { say: 'If you need one, the Protect plan drafts it from what you have already done in the app.', do: [{ show: 'doc', y: 0 }, { at: .45, look: 'a' }] },
      { say: 'You change anything that is not right, then approve it with a review date.', do: [{ look: 'b' }, { at: .5, look: 'sign' }] } ] },
    { chapter: 'What you end up with', demo: false, hold: 1.2, lines: [{ say: 'Either way, you have a dated answer on file.' }, { say: 'Find out free, at aisafekeep.com.', tts: 'Find out free, ' + B.url }], graphic: B.end(['Asked', 'Answered', 'Dated'], 'Know whether you<br>need a DPIA', 1) },
  ],
  thumb: ({ shapes }) => B.thumbText('Need a <span style="color:#7B3FC4">DPIA</span><br>for AI?', 'Nine short questions, free') + B.thumbList([['<b class="num" style="width:66px;height:66px;font-size:38px;background:#7B3FC4">?</b>', 'Sensitive information'], ['<b class="num" style="width:66px;height:66px;font-size:38px;background:#7B3FC4">?</b>', 'Judging people'], ['<b class="num" style="width:66px;height:66px;font-size:38px;background:#7B3FC4">?</b>', 'Watching people']]),
  youtube: { title: 'Do you need a DPIA for AI? A free screening for small businesses', shortTitle: 'Does your AI use need a DPIA?', link: 'https://aisafekeep.com/ai-dpia',
    description: ["You need a DPIA, a data protection impact assessment, when your AI use is likely to put people's information at high risk, for example health details, monitoring people, or decisions about them.", "AI SafeKeep's free screening asks nine short questions, based on the ICO's checklist, and tells you whether you need one, with the reasons. It's a guide, not legal advice: check it with the ICO, or your DPO or privacy lead. Writing the DPIA in the app is part of the Protect plan."],
    tags: ['DPIA', 'DPIA for AI', 'data protection impact assessment', 'UK GDPR AI', 'ICO DPIA', 'AI data protection', 'small business AI', 'AI SafeKeep'], hashtags: ['#DPIA', '#DataProtection', '#AISafeKeep'] },
};
