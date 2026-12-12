// © 2026 SP Data Consultancy Ltd. The house look for AI SafeKeep topic videos (content plan, 12 Dec 2026:
// one video per topic page, e.g. "Get an AI policy"). Chosen by Stuart, 12 Dec 2026, from three test looks:
// a branded intro card, a problem card, the walkthrough, a summary card, the outro, in a British voice: male by default,
// with a female voice now and then for variety (Stuart, 12 Dec 2026: set `voice: 'female'` in the topic's app.js).
// The Short leaves out the intro card. Each topic's app.js gives the cards' wording, the recorded scenes and
// its YouTube details (written to <name>-youtube.txt by assemble.py, with chapters from the real timings).
const settings = require('./common.js');

const VOICES = { male: 'bm_george', female: 'bf_emma' };

module.exports = function topic(t) {
  const scenes = [
    { id: 'intro', short: false, card: 'intro', title: t.title, say: t.intro },
    { id: 'problem', card: 'text', title: 'The problem', kicker: t.problem.kicker || 'The problem',
      heading: t.problem.heading, lines: t.problem.lines, say: t.problem.say },
    ...t.screens,
    { id: 'summary', card: 'text', title: 'What you end up with', kicker: 'What you end up with',
      heading: t.summary.heading, lines: t.summary.lines, say: t.summary.say },
    { id: 'outro', card: 'outro', title: 'aisafekeep.com', say: t.outro },
  ];
  return settings(t.plan || 'protect', t.port, {
    name: t.name,
    tagline: t.title,
    start: t.start || '__demo/signin',
    voice: { name: VOICES[t.voice] || t.voice || VOICES.male, speed: 1.0 },
    youtube: t.youtube,
    scenes,
  });
};
