// © 2026 SP Data Consultancy Ltd. Topic video "What AI are staff using" (AI SafeKeep content plan, 12 Dec 2026;
// wording from the Claude doc "first three topics"). The staff pathway on the Protect plan with the ready-made
// demo business: add four people from a list, email their links, one person answers, then the team totals.
// Uses the demo server's stand-in queue and /__demo/stafflink and /__demo/staffanswers. House look: topic.js.
const topic = require('../aisafekeep-shared/topic.js');

const LIST = [
  'Jo Brown, jo@larkfield-bookkeeping.example, Office',
  'Amir Shah, amir@larkfield-bookkeeping.example, Bookkeeping',
  'Priya Patel, priya@larkfield-bookkeeping.example, Payroll',
  'Tom Reed, tom@larkfield-bookkeeping.example, Bookkeeping',
].join('\n');

module.exports = topic({
  name: 'What AI are staff using',
  title: 'What AI are your staff using?',
  port: 8825,
  intro: 'How to find out what AI your staff are using, without singling anyone out.',
  problem: { kicker: 'Your team and AI',
    heading: 'Do you know what AI your team uses?',
    lines: ['Which tools?', 'On which accounts?', 'With what information?'],
    say: "You can't set sensible rules for AI you don't know about. If nobody has said otherwise, people may be using free tools on personal accounts. So ask first." },

  screens: [
    { id: 'start', title: 'Find out what AI my staff use', label: 'Pick your problem',
      say: 'In AI SafeKeep, pick Find out what AI my staff use.',
      run: async (p, h) => {
        await h.go('paths/staff'); await h.wait(2400); await h.snap();
        await h.tap('button:has-text("Start")'); await p.waitForLoadState(); await h.wait(1200);
      } },

    { id: 'add', title: 'Add your staff', label: 'Add your staff',
      say: 'Add your staff one by one, or paste or upload a list. Check it, and add everyone at once.',
      run: async (p, h) => {
        await h.tap('a:has-text("Add people from a list")'); await p.waitForLoadState(); await h.wait(900);
        await h.scrollTo('textarea[name="paste"]', 'center'); await h.wait(500);
        await h.tap('textarea[name="paste"]'); await p.fill('textarea[name="paste"]', LIST); await h.wait(1200); await h.snap();
        await h.tap('button:has-text("Check the list")'); await p.waitForLoadState(); await h.wait(2000);
        await h.tap('button:has-text("Add 4 people")'); await p.waitForLoadState(); await h.wait(1400);
      } },

    { id: 'send', title: 'Email their links', label: 'Email their links',
      say: 'Then send each person their own link by email, in one go.',
      run: async (p, h) => {
        await h.tap('a:has-text("Send links")'); await p.waitForLoadState(); await h.wait(1800); await h.snap();
        await h.scrollTo('button:has-text("Send emails")', 'center'); await h.wait(700);
        await h.tap('button:has-text("Send emails")'); await p.waitForLoadState(); await h.wait(1800);
      } },

    { id: 'answer', title: 'Four quick questions', label: 'Four questions',
      say: 'Each person answers four quick questions: which AI tools they use, what for, on which account, and what sort of information has gone in.',
      run: async (p, h) => {
        await h.go('__demo/stafflink?n=0'); await h.wait(1200);
        await h.tap('a[href$="/ai-use"]'); await p.waitForLoadState(); await h.wait(1000);
        await h.tap('input[name="tools"][value="chatgpt"]'); await h.wait(400);
        await h.tap('input[name="uses"][value="emails"]'); await h.wait(400); await h.snap();
        await h.tap('input[name="account"][value="own_free"]'); await h.wait(400);
        await h.tap('input[name="info"][value="names"]'); await h.wait(500);
        await h.tap('button:has-text("Save my answers")'); await p.waitForLoadState(); await h.wait(1000);
      } },

    { id: 'totals', title: 'Team totals', label: 'Team totals',
      say: "You see totals for the team, never one person's answers, with suggested next steps: tools to add to your list, and accounts to move to business plans.",
      run: async (p, h) => {
        await h.go('__demo/staffanswers'); await h.wait(800);
        await h.scrollTo('text=What your team told us', 'start', 16); await h.wait(2200); await h.snap();
        await h.scrollTo('text=Suggested next steps', 'start', 16); await h.wait(2600);
      } },
  ],

  summary: { heading: 'What really happens, in totals',
    lines: ['Tools  ·  Uses  ·  Accounts  ·  Information', 'No names, and rules that fit real work'],
    say: 'The result: what AI your team really uses, as totals with no names, so your rules fit the work people actually do.' },
  outro: 'Find out what AI your staff use, at aisafekeep.com.',

  youtube: {
    title: 'How to find out what AI your staff are using (without singling anyone out)',
    shortTitle: 'What AI does your team use?',
    link: 'https://aisafekeep.com/what-ai-are-staff-using',
    description: [
      "Ask them, in a way that's quick and doesn't single anyone out. AI SafeKeep emails each person a link with four short questions: which AI tools they use, what for, on which account, and what sort of information has gone in. You see team totals only, never one person's answers.",
      'We never connect to your AI tools or see what anyone types into them.',
    ],
    tags: ['shadow AI', 'staff AI use', 'what AI do my staff use', 'AI survey staff', 'AI acceptable use', 'small business AI', 'HR AI', 'AI SafeKeep'],
    hashtags: ['#ShadowAI', '#SmallBusiness', '#AISafeKeep'],
  },
});
