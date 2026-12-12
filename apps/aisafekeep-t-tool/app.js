// © 2026 SP Data Consultancy Ltd. Topic video "Is our AI tool set up properly" (AI SafeKeep content plan;
// wording from the Claude doc "AI SafeKeep — topics", topic 5). Add a tool, run its AI MOT, print the tool card. Protect.
const topic = require('../aisafekeep-shared/topic.js');

// The rest of the MOT, filled in quickly after the taps on screen (every check answered "done").
const finishMot = async (p) => p.evaluate(() => {
  const names = new Set([...document.querySelectorAll('input[type=radio][name^="a_"]')].map((r) => r.name));
  for (const n of names) { const r = document.querySelector(`input[name="${n}"][value="done"]`); if (r && !document.querySelector(`input[name="${n}"]:checked`)) r.checked = true; }
});

module.exports = topic({
  name: 'Is our AI tool set up properly',
  title: 'Is your AI tool set up properly?',
  port: 8832,
  intro: 'Is your AI tool set up properly? Here is how to check its settings, one at a time.',
  problem: { kicker: 'Your AI tools',
    heading: 'Same AI tool, very different risk',
    lines: ['Personal or business account?', 'Training on your information?', 'Who can see what?'],
    say: "The same AI tool can be fine or risky depending on how it's set up. A personal free account and a business account with training switched off are very different places to put customer information." },

  screens: [
    { id: 'list', title: 'List your AI tools', label: 'Your AI tools',
      say: 'Start with your list of AI tools: what each one is for and which account your team uses.',
      run: async (p, h) => {
        await h.go('pack/tools'); await h.wait(1000);
        await h.scrollTo('input[name="name"]', 'center'); await h.wait(500);
        await h.tap('input[name="name"]'); await p.keyboard.type('ChatGPT Team', { delay: 45 }); await h.wait(400);
        const purpose = p.locator('input[name="purpose"], textarea[name="purpose"]').first();
        if (await purpose.count()) { await h.tapEl(purpose); await p.keyboard.type('Drafting emails and summaries', { delay: 35 }); }
        await h.wait(500); await h.snap();
        await h.tap('button:has-text("Add to my list")'); await p.waitForLoadState(); await h.wait(1600);
      } },

    { id: 'mot', title: 'Run its AI MOT', label: 'Run the AI MOT',
      say: 'Pick a tool and run its AI MOT. Say which account you use, then each check says where the setting is and why it matters: a business account, training switched off, two-step sign-in, and who can see what.',
      run: async (p, h) => {
        await h.tap('a[href$="/mot"]'); await p.waitForLoadState(); await h.wait(1600);
        await h.tap('label:has-text("Business, Team or Enterprise")'); await h.wait(600);
        await h.tap('button:has-text("Show my checks")'); await p.waitForLoadState(); await h.wait(1400);
        await h.scrollBy(380); await h.wait(1600); await h.snap();
        await h.tap('label:has(input[type=radio][value="done"]) >> visible=true'); await h.wait(700);
        await h.scrollBy(320); await h.wait(1400);
      } },

    { id: 'answer', title: 'Done, not yet or not sure', label: 'Answer each check',
      say: "Answer each one: done, not yet, not sure or doesn't apply, with an optional note on where the evidence is. Then add who checked it.",
      run: async (p, h) => {
        await finishMot(p); await h.wait(600);
        await h.scrollTo('input[name="done_by"]', 'center'); await h.wait(700);
        await h.tap('input[name="done_by"]'); await p.keyboard.type('Jo Brown', { delay: 45 }); await h.wait(600); await h.snap();
        await h.tap('button:has-text("Save the MOT")'); await p.waitForLoadState(); await h.wait(1600);
      } },

    { id: 'card', title: 'Print the tool card', label: 'Tool card',
      say: 'Then print the tool card: what was checked and when, the next check due, and what information the tool is allowed up to.',
      run: async (p, h) => {
        await h.go('pack/tools/1/card'); await h.wait(2600); await h.snap();
        await h.scrollBy(420); await h.wait(1800);
      } },
  ],

  summary: { heading: 'Each AI tool, checked and dated',
    lines: ['Account  ·  Training off  ·  Two-step sign-in', 'A tool card, with the next check due'],
    say: 'The result: each AI tool checked setting by setting, with a dated card and what information it is allowed up to.' },
  outro: 'Check your AI tools at aisafekeep.com.',

  youtube: {
    title: 'Is your AI tool set up properly? An AI MOT for ChatGPT, Copilot and more',
    shortTitle: 'An MOT for your AI tools',
    link: 'https://aisafekeep.com/ai-tool-check',
    description: [
      "Check your AI tool's settings one at a time: a business account, training on your information switched off, two-step sign-in, who can see what, and what the tool can reach.",
      "AI SafeKeep's AI MOT walks you through each setting for ChatGPT, Microsoft Copilot, Google Gemini, Claude and Zoho Zia, or any other tool, and gives you a printable tool card. We never connect to your AI tools: you check the settings and record what you found.",
    ],
    tags: ['ChatGPT settings', 'Copilot settings', 'AI tool settings', 'ChatGPT training off', 'AI MOT', 'AI security settings', 'small business AI', 'AI SafeKeep'],
    hashtags: ['#AI', '#SmallBusiness', '#AISafeKeep'],
  },
});
