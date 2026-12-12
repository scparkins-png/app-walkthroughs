// © 2026 SP Data Consultancy Ltd. Topic video "Do I need a DPIA for AI" (AI SafeKeep content plan; wording from the
// Claude doc "AI SafeKeep — topics", topic 9). The free screening, its answer, then the AI use DPIA on Protect.
// Every DPIA outcome says to check it with the ICO, or a DPO or privacy lead; the video says so too.
const topic = require('../aisafekeep-shared/topic.js');

const ANSWERS = { q1: 'yes', q2: 'no', q3: 'no', q4: 'yes', q5: 'no', q6: 'no', q7: 'no', q8: 'unsure', q9: 'no' };

module.exports = topic({
  name: 'Do I need a DPIA for AI',
  title: 'Do you need a DPIA for AI?',
  port: 8836,
  intro: 'Does your use of AI need a data protection impact assessment? Here is how to find out.',
  problem: { kicker: 'AI and personal information',
    heading: 'Does your AI use need a DPIA?',
    lines: ['Health information?', 'Decisions about people?', 'Something new, at scale?'],
    say: 'UK data protection law expects a DPIA before high-risk processing starts, and AI can make everyday tasks higher risk without anyone noticing.' },

  screens: [
    { id: 'screen', title: 'Nine screening questions', label: 'Nine questions',
      say: "AI SafeKeep's free screening asks nine short questions, based on the ICO's checklist, such as whether AI handles health information or helps with decisions about people.",
      run: async (p, h) => {
        await h.go('pack/dpia'); await h.wait(1400);
        await h.scrollTo('input[name="q1"]', 'center'); await h.wait(600);
        await h.tap('label:has(input[name="q1"][value="yes"])'); await h.wait(500);
        await h.tap('label:has(input[name="q2"][value="no"])'); await h.wait(500); await h.snap();
        await p.evaluate((a) => { for (const [k, v] of Object.entries(a)) { const r = document.querySelector(`input[name="${k}"][value="${v}"]`); if (r) r.checked = true; } }, ANSWERS);
        await h.scrollTo('button:has-text("See my answer")', 'center'); await h.wait(700);
        await h.tap('button:has-text("See my answer")'); await p.waitForLoadState(); await h.wait(1200);
      } },

    { id: 'answer', title: 'Your answer, with reasons', label: 'Your answer',
      say: 'You get a clear answer with the reasons, and a dated record you can print. Check it with the ICO, or your DPO or privacy lead.',
      run: async (p, h) => {
        await h.wait(2600); await h.snap(); await h.scrollBy(380); await h.wait(2200);
      } },

    { id: 'doc', title: 'Your AI use DPIA', label: 'Write the DPIA',
      say: "On Protect, write your AI use DPIA, drafted from what you've already done in the app, then approve it with a review date. Every version is kept.",
      run: async (p, h) => {
        await h.go('pack/dpia/doc'); await h.wait(2600); await h.snap();
        await h.scrollBy(420); await h.wait(1800); await h.scrollBy(420); await h.wait(1400);
      } },
  ],

  summary: { heading: 'A dated decision, either way',
    lines: ['Screen  →  Answer  →  DPIA if needed', 'Approved, with a review date'],
    say: 'The result: a dated decision on whether you need a DPIA, and if you do, one written for how you actually use AI.' },
  outro: 'Screen your AI use free at aisafekeep.com.',

  youtube: {
    title: 'Do you need a DPIA for AI? A free screening for small businesses',
    shortTitle: 'Does your AI use need a DPIA?',
    link: 'https://aisafekeep.com/ai-dpia',
    description: [
      "You need a DPIA, a data protection impact assessment, when your AI use is likely to put people's information at high risk, for example health details, monitoring people, or decisions about them.",
      "AI SafeKeep's free screening asks nine short questions, based on the ICO's checklist, and tells you whether you need one, with the reasons. It's a guide, not legal advice: check it with the ICO, or your DPO or privacy lead.",
    ],
    tags: ['DPIA', 'DPIA for AI', 'data protection impact assessment', 'UK GDPR AI', 'ICO DPIA', 'AI data protection', 'small business AI', 'AI SafeKeep'],
    hashtags: ['#DPIA', '#DataProtection', '#AISafeKeep'],
  },
});
