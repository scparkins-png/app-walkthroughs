// © 2026 SP Data Consultancy Ltd. Topic video "Trial a new AI tool safely" (AI SafeKeep content plan;
// wording from the Claude doc "AI SafeKeep — topics", topic 8). The trial tracker in Keep it live. Protect, subscription.
const topic = require('../aisafekeep-shared/topic.js');

module.exports = topic({
  name: 'Trial a new AI tool safely',
  title: 'Trial a new AI tool safely',
  port: 8835,
  intro: 'Want to try a new AI tool? Here is how to trial it safely, and know if it helped.',
  problem: { kicker: 'New AI tools',
    heading: 'Signed up to three AI tools. Did any help?',
    lines: ['One tool', 'One task', 'A set end date'],
    say: "New AI tools keep appearing, and it's easy to sign up to several and never know if any helped. A short, planned trial shows whether a tool is worth it." },

  screens: [
    { id: 'start', title: 'Start a trial', label: 'Start a trial',
      say: "Start a trial: the tool, the one task you want it to help with, and how you'll tell if it worked.",
      run: async (p, h) => {
        await h.go('live/trials'); await h.wait(1400);
        await h.scrollTo('input[name="tool"], textarea[name="tool"]', 'center'); await h.wait(500);
        await h.tap('[name="tool"]'); await p.keyboard.type('Microsoft Copilot', { delay: 45 }); await h.wait(300);
        await h.tap('[name="task"]'); await p.keyboard.type('Writing up meeting notes', { delay: 35 }); await h.wait(300);
        await h.tap('[name="problem"]'); await p.keyboard.type('Notes take about an hour a week', { delay: 35 }); await h.wait(400); await h.snap();
      } },

    { id: 'measure', title: 'How you will tell', label: 'Measure and checker',
      say: "Say how you'll measure it, and who checks its work during the trial. Then use it for real, but only with information it's allowed.",
      run: async (p, h) => {
        await h.tap('[name="measure"]'); await p.keyboard.type('Time saved, and notes needing no fixes', { delay: 30 }); await h.wait(300);
        await h.tap('[name="owner"]'); await p.keyboard.type('Jo Brown', { delay: 45 }); await h.wait(600); await h.snap();
        await h.tap('button:has-text("Start the trial")'); await p.waitForLoadState(); await h.wait(1800);
      } },

    { id: 'outcome', title: 'Decide', label: 'Record the result',
      say: 'At the end, record the outcome and decide: keep it, change it, or stop.',
      run: async (p, h) => {
        await h.scrollTo('button:has-text("Record the result")', 'center'); await h.wait(800);
        const sel = p.locator('select[name="outcome"]');
        if (await sel.count()) { await h.tapEl(sel); await sel.selectOption('worked'); } else { await h.tap('label:has(input[name="outcome"][value="worked"])'); }
        await h.wait(600);
        const note = p.locator('[name="note"]');
        if (await note.count()) { await h.tapEl(note); await p.keyboard.type('Saved about 40 minutes a week', { delay: 35 }); }
        await h.wait(600); await h.snap();
        await h.tap('button:has-text("Record the result")'); await p.waitForLoadState(); await h.wait(1800);
      } },
  ],

  summary: { heading: 'One tool, one task, two weeks',
    lines: ['A clear measure  ·  A person checking', 'A written decision at the end'],
    say: 'The result: you know whether a new AI tool helped, before more information goes into it.' },
  outro: 'Trial AI safely with aisafekeep.com.',

  youtube: {
    title: 'How to trial a new AI tool safely: one tool, one task, two weeks',
    shortTitle: 'One tool, one task, two weeks',
    link: 'https://aisafekeep.com/trial-an-ai-tool',
    description: [
      "Try one tool on one task for a set time, usually a couple of weeks. Write down what you want it to do, how you'll tell if it helped, and who checks its work, then decide: keep it, change it or stop.",
      "AI SafeKeep's trial tracker keeps each trial on record, with the outcome. The example result in the video is demo data.",
    ],
    tags: ['AI tool trial', 'try AI tools', 'Copilot trial', 'AI pilot small business', 'AI productivity', 'small business AI', 'AI SafeKeep'],
    hashtags: ['#AI', '#SmallBusiness', '#AISafeKeep'],
  },
});
