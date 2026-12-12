// © 2026 SP Data Consultancy Ltd. Topic video "Where does my business stand with AI" (AI SafeKeep content plan;
// wording from the Claude doc "AI SafeKeep — topics", topic 4). The free AI check with a brand-new owner on Assess.
const topic = require('../aisafekeep-shared/topic.js');

module.exports = topic({
  name: 'Where does my business stand with AI',
  title: 'Where does your business stand with AI?',
  plan: 'assess',
  port: 8831,
  start: '__demo/new',
  intro: 'Where does your business stand with AI? Here is a free way to find out, in about ten minutes.',
  problem: { kicker: 'Your business and AI',
    heading: 'Where does your business stand with AI?',
    lines: ['What AI do we use?', "What's safe to put in?", 'Where are the gaps?'],
    say: 'You may know roughly what AI your team uses, but not where the gaps are. A short check turns a vague worry into three clear next steps.' },

  screens: [
    { id: 'start', title: 'Where are you today?', label: 'Starting question',
      say: 'The free AI check starts with one question: where is your business with AI today? Pick the closest answer, and it tailors the questions that follow.',
      run: async (p, h) => {
        await h.go('check'); await h.wait(2200); await h.snap();
        await h.tap('label:has-text("mostly on our own accounts")'); await h.wait(1000);
        await h.tap('button:has-text("Start")'); await p.waitForLoadState(); await h.wait(800);
      } },

    { id: 'questions', title: 'One question at a time', label: 'One at a time',
      say: "Then it's about twelve plain questions, one per screen. Not sure is always fine, and earlier answers skip questions that don't apply.",
      run: async (p, h) => {
        await h.wait(2200);
        await h.tap('label:has-text("Not sure")'); await p.waitForLoadState(); await h.wait(2600); await h.snap();
        await h.tap('label:has-text("Partly")'); await p.waitForLoadState(); await h.wait(2000);
        await h.tap('label:has-text("No")'); await p.waitForLoadState(); await h.wait(1000);
      } },

    { id: 'goal', title: 'Where you want to be', label: 'Your 12-month goal',
      say: "At the end, say where you'd like to be with AI in twelve months. That becomes your goal.",
      run: async (p, h) => {
        await h.go('__demo/finish'); await h.wait(2200); await h.snap();
        await h.tap('label:has-text("Using the AI built into our systems")'); await p.waitForLoadState(); await h.wait(1200);
      } },

    { id: 'results', title: 'Your results', label: 'Your results',
      say: 'Then see your four key areas in red, amber or green, your top three next steps, and your stage on the AI Pathway.',
      run: async (p, h) => {
        await h.wait(2000); await h.snap();
        await h.scrollTo('text=Your top 3 next steps', 'start', 16); await h.wait(2400);
        await h.scrollTo('text=Your AI Pathway', 'start', 16); await h.wait(1600);
      } },
  ],

  summary: { heading: 'Where you stand, and what to do first',
    lines: ['4 key areas  ·  Top 3 next steps', 'Your stage on the AI Pathway'],
    say: 'The result: where your business stands on four key areas, three next steps, and a free AI Starter Pack to work through.' },
  outro: 'Take the free AI check at aisafekeep.com.',

  youtube: {
    title: 'Where does your business stand with AI? A free 10-minute check',
    shortTitle: 'Where do you stand with AI?',
    link: 'https://aisafekeep.com/ai-check',
    description: [
      "Take a short check of how your business uses AI today. AI SafeKeep's free AI check asks about 12 plain questions, one per screen, and shows four key areas as red, amber or green: the AI tools you use, what's safe to put in, your team's AI awareness, and where AI could save time.",
      'You also get your top three next steps, your stage on the AI Pathway, and a free AI Starter Pack. No card needed.',
    ],
    tags: ['AI check', 'AI readiness', 'AI for small business', 'AI audit', 'AI assessment', 'small business AI', 'UK small business', 'AI SafeKeep'],
    hashtags: ['#AI', '#SmallBusiness', '#AISafeKeep'],
  },
});
