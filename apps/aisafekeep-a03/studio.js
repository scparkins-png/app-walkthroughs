// © 2026 SP Data Consultancy Ltd. "The free AI check" in the studio look (31 Dec 2026), for the 0.89.x screens.
const B = require('../aisafekeep-shared/studio-bits.js');
const pick = (h, text, on) => h.p.evaluate(([t, on]) => { document.querySelectorAll('main input[type=radio]').forEach((r) => (r.checked = false)); if (on) [...document.querySelectorAll('main label')].find((l) => l.textContent.trim().startsWith(t)).querySelector('input').checked = true; }, [text, on]);
module.exports = {
  file: 'the-free-ai-check', plan: 'assess', voice: 'bf_emma', icon: B.icon,
  async capture({ open }) {
    const m = await open(true); await m.go('__demo/signin'); await m.keep(); const w = await open(false);
    const s = { q: 'main form .q', half: ['main form :text("Where are you with AI right now") >> nth=0', 'main form label:has-text("AI chat tools are part")'], opt: 'main form label:has-text("Some of us use AI chat tools")', time: 'main summary:has-text("About 10 minutes")' };
    await m.go('check?again=1'); await pick(m, '', false); await m.state('start', s); await pick(m, 'Some of us', true); await m.state('start2', s);
    const q = { card: 'main form .q', unsure: 'label:has-text("Not sure")' }; await m.go('check/q/t1?edit=1'); await pick(m, '', false); await m.state('q', q); await pick(m, 'Not sure', true); await m.state('q2', q);
    await m.go('check/goal'); await m.state('goal', { q: 'main form .q', see: 'button:has-text("See my results")' });
    for (const [h, x] of [[w, ''], [m, '-m']]) { await h.go('results'); await h.state('results' + x, { areas: '.tiles', one: ['.tiles > * >> nth=0', '.tiles > * >> nth=1'], two: ['.tiles > * >> nth=2', '.tiles > * >> nth=3'], next: ['main h2:has-text("Your top 3 next steps")', 'main :text("Show your team the Context")'] }); }
  },
  scenes: [
    { chapter: 'Where do you stand?', demo: false, lines: [{ say: 'Could you say, today, how well your business is handling AI?', pause: .3 }], graphic: ({ tall }) => `<div class="center"><div class="big">How well are you<br>handling AI?</div><div class="lead" data-l="0" data-d="1.8" data-a="up">Find out free, in about 10 minutes</div></div>` },
    { chapter: 'What you get', lines: [{ say: 'Here is what the free check gives you: four key areas, each marked All\u00a0good, Take\u00a0a\u00a0look, or Act\u00a0now.' }], graphic: (x) => x.tall ? B.result(['results-m', 'results-m'], 'areas', { tw: 560, pad: 10 })(x) : `<div class="center" style="flex-direction:row;gap:50px">${['one', 'two'].map((b) => B.paper(x.img, x.states, 'results-m', b, 720, 760, { pad: 10 })).join('')}</div>` },
    { chapter: 'It starts with you', kicker: 'First question', title: 'Where are you with AI?', items: [{ text: 'Pick the closest answer', l: 1 }, { text: 'The rest are tailored', l: 1, d: 1.7 }], lines: [
      { say: 'It starts with where you are with AI right now.', do: [{ show: 'start', y: 60 }, { at: .5, look: 'half' }] }, { say: 'Pick the closest answer, and the rest are tailored to you.', do: [{ at: .22, tap: 'opt' }, { at: .32, show: 'start2', keep: true }] } ] },
    { chapter: 'Plain questions', kicker: 'About 12 questions', title: 'One at a time', items: [{ text: 'Nothing to prepare', l: 1 }, { text: '“Not sure” is fine', l: 1, d: 1.300 }], lines: [
      { say: 'Then it is about twelve plain questions, one at a time.', do: [{ show: 'q', look: 'card' }] }, { say: "There's nothing to prepare, and Not sure is a fine answer.", do: [{ at: .62, tap: 'unsure' }, { at: .74, show: 'q2', keep: true }] } ] },
    { chapter: 'Stop and start', kicker: 'About 10 minutes', title: 'Saved as you go', items: [{ text: 'Stop and carry on later', l: 0, d: 2 }], lines: [
      { say: 'Allow about ten minutes. It saves as you go, so you can stop and carry on later.', do: [{ show: 'start2', look: 'time' }] } ] },
    { chapter: 'Where next?', kicker: 'Last question', title: 'Where you’re heading', items: [{ text: 'Your goal for 12 months', l: 0, d: 1.300 }], lines: [
      { say: 'The last one asks where you would like to be in twelve months.', do: [{ show: 'goal', look: 'q' }, { at: .85, look: 'see' }] } ] },
    { chapter: 'Your results', kicker: 'Straight away', title: 'Your results', items: [{ text: '4 key areas', l: 0, d: .8 }, { text: 'Top 3 next steps', l: 1 }], lines: [
      { say: 'Your results come up straight away.', do: [{ show: 'results-m', look: 'areas' }] }, { say: 'With your top three next steps, and where to get help with each one.', do: [{ look: 'next' }] } ] },
    { chapter: 'Take the check', demo: false, hold: 1.2, lines: [{ say: 'So you know what to do first. Take the free AI check, at aisafekeep.com.', tts: 'So you know what to do first. Take the free AI check, ' + B.url }], graphic: B.end(['Free', 'About 10 minutes', 'Plain English'], 'Take the<br>free AI check') },
  ],
  thumb: ({ shapes }) => B.thumbText('The free<br><span style="color:#7B3FC4">AI check</span>', 'See where your business stands') + B.thumbList([[shapes.green, 'All good'], [shapes.amber, 'Take a look'], [shapes.red, 'Act now']]),
  youtube: { title: 'The free AI check: see how well your business is handling AI', shortTitle: 'How well are you handling AI?', link: 'https://aisafekeep.com/guides/free-ai-check',
    description: ['The free AI check asks about 12 plain questions about how your business uses AI. It takes about 10 minutes, saves as you go, and "Not sure" is a fine answer.', 'You get four key areas, each marked All good, Take a look or Act now, and your top three next steps. Your results come from your own answers: we never connect to your AI tools or see what anyone types into them.'],
    tags: ['AI check', 'free AI assessment', 'AI readiness small business', 'AI for small business', 'AI risk check', 'small business AI', 'UK small business', 'AI SafeKeep'], hashtags: ['#AI', '#SmallBusiness', '#AISafeKeep'] },
};
