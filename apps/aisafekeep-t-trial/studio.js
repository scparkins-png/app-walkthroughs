// © 2026 SP Data Consultancy Ltd. "How to try a new AI tool safely" in the studio look (31 Dec 2026), for the 0.89.x screens.
const demo = require('../aisafekeep-shared/studio-demo.js'), B = require('../aisafekeep-shared/studio-bits.js');
module.exports = {
  file: 'try-a-new-ai-tool-safely', plan: 'protect', voice: 'bm_george', icon: B.icon,
  async capture({ open }) {
    const m = await open(true); await m.go('__demo/signin'); await m.keep();
    await demo.tool(m); await demo.colours(m); await demo.check(m);
    await m.go('live/trials'); const f = (n, v) => m.p.fill(`main form [name=${n}]`, v), n = (x) => `main form [name=${x}]`, lab = (t) => `main form.card label:has-text("${t}")`;
    const bx = { top: ['h2:has-text("Before you trial")', n('measure')], who: [lab('Who owns the trial'), n('end_on')], tool: [lab('Which tool'), lab('Red')], green: lab('Green'), go: 'button:has-text("Start the trial")' };
    await m.state('form', bx); await f('task', 'First drafts of client emails'); await f('problem', 'Routine replies take too long'); await f('measure', 'Saves 30 minutes a week'); await m.state('form2', bx);
    await f('checker', 'Amir Shah'); await f('end_on', '2026-12-08'); await m.state('form3', bx); await f('tool', 'ChatGPT Team'); await m.state('form4', bx);
    await m.p.locator(lab('Green')).click(); await m.p.locator('main form.card label:has-text("No")').last().click(); await m.state('form5', bx); await m.tap('button:has-text("Start the trial")');
    await m.p.fill('[name=how_where]', 'The drafts folder'); await m.p.fill('[name=how_look]', 'Facts are right, and it sounds like us'); await m.p.fill('[name=how_often]', 'Every email, before it goes'); await m.state('details', { check: ['#check :text("Where to find what it produced")', '[name=how_often]'] }); await m.tap('button:has-text("Save") >> nth=-1');
    await m.go('__demo/days?n=14'); await m.go('live/trials'); const r = { how: ['form:has([name=outcome]) label:has-text("How did it go?")', 'form:has([name=outcome]) button'], worked: 'form:has([name=outcome]) label:has-text("It worked")', save: 'button:has-text("Record the result")' };
    await m.state('list', r); await m.p.locator(r.worked).click(); await m.p.fill('form:has([name=outcome]) [name=note]', 'Good for routine replies'); await m.state('list2', r);
    await m.tap(r.save); await m.go('live/trials'); await m.p.evaluate(() => document.querySelectorAll('details.trl').forEach((d) => (d.open = true))); await m.state('done', { rec: 'details.trl' });
  },
  scenes: [
    { chapter: 'Does it really help?', demo: false, lines: [{ say: 'There is always another AI tool to try. How do you know if one really helps?', pause: .3 }], graphic: () => `<div class="center"><div class="big">Another new<br>AI tool.</div><div class="big" data-l="0" data-d="2.4" data-a="up" style="color:#7B3FC4;margin-top:24px">Does it help?</div></div>` },
    { chapter: 'A trial on record', lines: [{ say: 'Try it properly, once. Here is a finished trial: what it was for, who checked it, and how it went.' }], graphic: B.result(['done', 'done'], 'rec', { w: 660, tw: 780, pad: 12 }) },
    { chapter: 'Start a trial', kicker: 'With a Protect subscription', title: 'Start a trial', items: [{ text: 'One task', l: 1 }, { text: 'The problem it should solve', l: 1, d: .8 }, { text: 'How you’ll know it helped', l: 1, d: 2.3 }], lines: [
      { say: 'With a Protect subscription, you get a trial tracker.', do: [{ show: 'form', y: 60 }] },
      { say: 'Pick one task, the problem it should solve, and how you will know it helped.', do: [{ show: 'form', look: 'top' }, { at: .4, show: 'form2', keep: true }] } ] },
    { chapter: 'Set the limits', kicker: 'Before you begin', title: 'Set the limits', items: [{ text: 'Who checks its work', l: 0, d: .4 }, { text: 'When it ends', l: 0, d: 1.700 }, { text: 'What can go into it', l: 1 }], lines: [
      { say: 'Say who checks its work, and when the trial ends.', do: [{ show: 'form2', look: 'who' }, { at: .4, show: 'form3', keep: true }] },
      { say: 'Then what kind of information goes in. Black never does, so it is not on the list.', do: [{ show: 'form4', look: 'tool' }, { at: .32, tap: 'green' }, { at: .4, show: 'form5', keep: true }] } ] },
    { chapter: 'Check its work', kicker: 'While it runs', title: 'Check its work', items: [{ text: 'Where to look', l: 0, d: .6 }, { text: 'What to check', l: 0, d: 1.400 }, { text: 'How often', l: 0, d: 2.2 }], lines: [
      { say: 'Write down how to check what it produces, so someone else can do it if you are away.', do: [{ show: 'details', look: 'check' }] } ] },
    { chapter: 'Say how it went', kicker: 'At the end', title: 'Say how it went', items: [{ text: 'It worked, partly, or didn’t', l: 0, d: .6 }, { text: 'What you learned', l: 0, d: 1.900 }], lines: [
      { say: 'At the end, record how it went, and what you learned.', do: [{ show: 'list', look: 'how' }, { at: .4, tap: 'worked' }, { at: .5, show: 'list2', keep: true }, { at: .92, tap: 'save' }] } ] },
    { chapter: 'Then decide', demo: false, hold: 1.2, lines: [{ say: 'Then you can keep it, change it, or stop, and know why.' }, { say: 'Start with the free AI check, at aisafekeep.com.', tts: 'Start with the free AI check, ' + B.url }], graphic: B.end(['Keep it', 'Change it', 'Or stop'], 'Try it once,<br>then decide', 1) },
  ],
  thumb: ({ shapes }) => B.thumbText('Trying a<br>new <span style="color:#7B3FC4">AI tool?</span>', 'One task, one check, one decision') + B.thumbList([[shapes.tick, 'One task'], [shapes.tick, 'Someone checks it'], [shapes.tick, 'An end date']]),
  youtube: { title: 'How to try a new AI tool safely: one task, someone checking, an end date', shortTitle: 'Does that new AI tool really help?', link: 'https://aisafekeep.com/trial-an-ai-tool',
    description: ["Try one AI tool on one task for a set time. Write down what you want it to do, how you'll know it helped and who checks its work, then decide: keep it, change it or stop.", "AI SafeKeep's trial tracker keeps each trial on record with the outcome and what you learned. We don't recommend or sell AI tools, and we never see what anyone types into them. The tracker comes with a Protect subscription."],
    tags: ['AI tool trial', 'AI pilot small business', 'try AI tools safely', 'test AI tools', 'choosing AI tools', 'AI for small business', 'small business AI', 'AI SafeKeep'], hashtags: ['#AI', '#SmallBusiness', '#AISafeKeep'] },
};
