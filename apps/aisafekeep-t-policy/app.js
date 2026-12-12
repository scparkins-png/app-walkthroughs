// © 2026 SP Data Consultancy Ltd. Topic video "Get an AI policy" (AI SafeKeep content plan, 12 Dec 2026:
// project doc claude/content-plan.md; wording from the Claude doc "first three topics").
// The policy pathway on the Protect plan with the ready-made demo business. House look: apps/aisafekeep-shared/topic.js.
const topic = require('../aisafekeep-shared/topic.js');

module.exports = topic({
  name: 'Get an AI policy',
  title: 'Get an AI policy',
  port: 8821,
  intro: 'How to get an AI policy for your business, drafted from your answers, in about twenty minutes.',
  problem: { kicker: 'Your team and AI',
    heading: 'Is your team using AI? Have you agreed how?',
    lines: ['Which AI tools are allowed?', 'What information can go in?', "Who checks AI's work?"],
    say: "Your team may already be using AI at work. Have you agreed how? Which tools are allowed, what information can go in, and who checks AI's work? That's what an AI policy sets out." },

  screens: [
    { id: 'start', title: 'Get an AI policy', label: 'Pick your problem',
      say: 'In AI SafeKeep, pick Get an AI policy. It takes two steps and about twenty minutes.',
      run: async (p, h) => {
        await h.go('paths/policy'); await h.wait(2600); await h.snap();
        await h.tap('button:has-text("Start")'); await p.waitForLoadState(); await h.wait(1200);
      } },

    { id: 'details', title: 'A few details', label: 'A few details',
      say: 'First, a few optional details: who staff tell if something goes wrong, whether your insurance covers AI, and whether any AI tools act on their own. It takes about a minute.',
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
  ],

  summary: { heading: 'Your AI policy',
    lines: ['Tools  →  Information  →  Checks', 'Agreed by your team, every version kept'],
    say: 'The result: an AI policy covering your tools, your information and your checks, agreed by your team, with every version kept.' },
  outro: 'Get your AI policy at aisafekeep.com.',

  youtube: {
    title: 'How to write an AI policy for your small business (in about 20 minutes)',
    shortTitle: 'Your AI policy in two steps',
    link: 'https://aisafekeep.com/ai-policy',
    description: [
      'An AI policy sets out which AI tools your team can use, what information can go into them, who checks the results and what to do when something goes wrong. Keep it short and specific to how your business actually uses AI.',
      'This video shows how AI SafeKeep drafts one from your answers for you to read, change and approve, and how your team then reads and agrees it.',
      'It is a draft you approve, not legal advice.',
    ],
    tags: ['AI policy', 'AI policy template', 'AI policy for small business', 'AI acceptable use policy', 'staff AI use', 'AI governance', 'small business AI', 'UK small business', 'AI SafeKeep'],
    hashtags: ['#AIpolicy', '#SmallBusiness', '#AISafeKeep'],
  },
});
