// © 2026 SP Data Consultancy Ltd. Topic video "Get an AI policy" (AI SafeKeep content plan, 12 Dec 2026:
// project doc claude/content-plan.md; wording from the Claude doc "first three topics").
// Walkthrough of the policy pathway on the Protect plan with the ready-made demo business.
// Made in three looks for Stuart to pick a house style (set VARIANT=a|b|c, default a):
//   a  Screens only: starts on the task, ends on the outro.
//   b  Problem first: a problem card before the screens and a "your AI policy" card after them.
//   c  Branded: intro card and problem card, then the screens, with a male British voice.
const settings = require('../aisafekeep-shared/common.js');

const V = (process.env.VARIANT || 'a').toLowerCase();

const problem = { id: 'problem', card: 'text', title: 'The problem', kicker: 'Your team and AI',
  heading: 'Is your team using AI? Have you agreed how?',
  lines: ['Which AI tools are allowed?', 'What information can go in?', "Who checks AI's work?"],
  say: "Your team may already be using AI at work. Have you agreed how? Which tools are allowed, what information can go in, and who checks AI's work? That's what an AI policy sets out." };

const summary = { id: 'summary', card: 'text', title: 'Your AI policy', kicker: 'What you end up with',
  heading: 'Your AI policy',
  lines: ['Tools  →  Information  →  Checks', 'Agreed by your team, every version kept'],
  say: 'The result: an AI policy covering your tools, your information and your checks, agreed by your team, with every version kept.' };

const intro = { id: 'intro', short: false, card: 'intro', title: 'Get an AI policy',
  say: 'How to get an AI policy for your business, drafted from your answers, in about twenty minutes.' };

const screens = [
  { id: 'start', title: 'Get an AI policy', label: 'Pick your problem',
    say: V === 'a'
      ? 'Need an AI policy for your business? Pick Get an AI policy, and AI SafeKeep takes you there in two steps, in about twenty minutes.'
      : 'In AI SafeKeep, pick Get an AI policy. It takes two steps and about twenty minutes.',
    run: async (p, h) => {
      await h.go('paths/policy'); await h.wait(2600); await h.snap();
      await h.tap('button:has-text("Start")'); await p.waitForLoadState(); await h.wait(1200);
    } },

  { id: 'details', title: 'A few details', label: 'A few details',
    say: "First, a few optional details: who staff tell if something goes wrong, whether your insurance covers AI, and whether any AI tools act on their own. It takes about a minute.",
    run: async (p, h) => {
      await h.scrollTo('text=A few details for your policy', 'start', 16); await h.wait(1400);
      await h.tap('input[name="contact"]'); await p.keyboard.type('Jo Brown, office manager', { delay: 45 }); await h.wait(500);
      await h.scrollTo('text=Have you checked whether your business insurance', 'start', 16); await h.wait(600);
      await h.tap('label:has-text("Not sure")'); await h.wait(700); await h.snap();
      await h.scrollTo('text=act on their own', 'start', 16); await h.wait(500);
      await h.tapNth('input[name="agents"]', 1); await h.wait(700);
      await h.tap('button:has-text("Save details")'); await p.waitForLoadState(); await h.wait(1200);
    } },

  { id: 'sections', title: 'Drafted from your answers', label: 'Your draft policy',
    say: 'Your policy is drafted from your answers, in eighteen short sections. Tap any section to read it or change the wording.',
    run: async (p, h) => {
      await h.scrollTo('text=Tap a section to read or change it', 'start', 16); await h.wait(1400);
      await h.tap('summary:has-text("4. Approved AI tools")'); await h.wait(2600); await h.snap();
      await h.scrollBy(380); await h.wait(1800);
    } },

  { id: 'approve', title: 'Approve it', label: 'Approve it',
    say: "Happy with it? Add your name, tick to confirm, and approve it. It's a draft you approve, not legal advice, and every version is kept, ready to print.",
    run: async (p, h) => {
      await h.scrollTo('input[name="approved_by"]', 'center'); await h.wait(900);
      await h.tap('input[name="approved_by"]'); await p.keyboard.type('Sam Fielding, Director', { delay: 45 }); await h.wait(500);
      await h.tap('input[name="confirm"]'); await h.wait(700);
      await h.tap('button[value="approve"]'); await p.waitForLoadState(); await h.wait(2400); await h.snap();
    } },

  { id: 'team', title: 'Your team agrees it', label: 'Your team agrees',
    say: "Then, with a subscription, each person gets their own link to read and agree your policy, and you can see who's up to date.",
    run: async (p, h) => {
      await h.go('team/staff'); await h.wait(2600); await h.snap();
      await h.scrollBy(420); await h.wait(1600);
    } },
];

const outro = { id: 'outro', card: 'outro', title: 'aisafekeep.com',
  say: 'Get your AI policy at aisafekeep.com.' };

const scenes = V === 'b' ? [problem, ...screens, summary, outro]
  : V === 'c' ? [intro, problem, ...screens, outro]
  : [...screens, outro];

module.exports = settings('protect', 8821, {
  name: `Get an AI policy (look ${V.toUpperCase()})`,
  tagline: 'Get an AI policy',
  start: '__demo/signin',
  ...(V === 'c' ? { voice: { name: 'bm_george', speed: 1.0 } } : {}),
  scenes,
});
