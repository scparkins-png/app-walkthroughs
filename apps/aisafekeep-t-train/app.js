// © 2026 SP Data Consultancy Ltd. Topic video "Train staff to use AI safely" (AI SafeKeep content plan;
// wording from the Claude doc "AI SafeKeep — topics", topic 7). Staff guide, a practice exercise, then Your staff. Protect.
const topic = require('../aisafekeep-shared/topic.js');

module.exports = topic({
  name: 'Train staff to use AI safely',
  title: 'Train your staff to use AI safely',
  port: 8834,
  intro: 'How to train your team to use AI safely, in minutes, based on your own rules.',
  problem: { kicker: 'Your team and AI',
    heading: 'Rules only work if people know them',
    lines: ['Short and practical', 'Based on your own rules', 'A record of who has agreed'],
    say: 'Rules only work if people know them and can apply them on a busy day. Short practice sticks better than a long document nobody reads.' },

  screens: [
    { id: 'guide', title: 'Your staff guide', label: 'Staff guide',
      say: 'AI SafeKeep builds a short staff guide from your policy and pack. Read it, change any part, and approve it.',
      run: async (p, h) => {
        await h.go('team/guide'); await h.wait(2400); await h.snap();
        await h.scrollTo('input[name="approved_by"]', 'center'); await h.wait(700);
        await h.tap('input[name="approved_by"]'); await p.keyboard.type('Sam Fielding, Director', { delay: 45 }); await h.wait(400);
        await h.tap('input[name="confirm"]'); await h.wait(500);
        await h.tap('button[value="approve"]'); await p.waitForLoadState(); await h.wait(1600);
      } },

    { id: 'practice', title: 'Five short exercises', label: 'Practice',
      say: 'Then five short practice exercises, such as spotting a made-up fact, or picking the better prompt.',
      run: async (p, h) => {
        await h.go('team/practice'); await h.wait(2000); await h.snap();
        await h.tap('a[href="/team/practice/fact"]'); await p.waitForLoadState(); await h.wait(1800);
        await h.tap('label:has(input[name="pick"][value="b"])'); await h.wait(600);
        await h.tap('button:has-text("Check my answer")'); await p.waitForLoadState(); await h.wait(2600);
      } },

    { id: 'staff', title: 'Everyone agrees it', label: 'Your team agrees',
      say: "With a subscription, each person gets their own link to read and agree, practise, and copy your approved prompts. You can see who's up to date.",
      run: async (p, h) => {
        await h.go('team/staff'); await h.wait(2600); await h.snap();
        await h.scrollBy(400); await h.wait(1600);
      } },
  ],

  summary: { heading: 'A team that knows the rules',
    lines: ['Guide  →  Practice  →  Agree', 'Refreshed when things change'],
    say: 'The result: a short staff guide, practice on real situations, and a dated record of who has agreed.' },
  outro: 'Train your team on AI with aisafekeep.com.',

  youtube: {
    title: 'How to train your staff to use AI safely (in about 15 minutes)',
    shortTitle: 'AI training your team will finish',
    link: 'https://aisafekeep.com/train-staff-on-ai',
    description: [
      'Keep AI training short and practical: a plain staff guide to your rules, a few minutes of practice on real situations, and a way to see who has read and agreed it.',
      'AI SafeKeep builds the guide from your policy for you to approve, adds five short practice exercises, and sends each person their own link.',
    ],
    tags: ['AI training for staff', 'AI awareness training', 'AI literacy', 'staff AI policy', 'AI hallucination', 'small business AI', 'HR AI', 'AI SafeKeep'],
    hashtags: ['#AItraining', '#SmallBusiness', '#AISafeKeep'],
  },
});
