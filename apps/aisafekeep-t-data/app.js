// © 2026 SP Data Consultancy Ltd. Topic video "What data can go into AI" (AI SafeKeep content plan, 12 Dec 2026;
// wording from the Claude doc "first three topics"). The data pathway on the free Assess plan with the
// ready-made demo business. House look: apps/aisafekeep-shared/topic.js.
const topic = require('../aisafekeep-shared/topic.js');

// The suggested colour for each example, used to finish the sort quickly after the taps on screen.
const SORT = { price_list: 'green', website_text: 'green', meeting_notes: 'amber', sales_totals: 'amber', customer_emails: 'red',
  staff_records: 'red', contract_terms: 'red', passwords: 'black', card_details: 'black', health_info: 'black' };

module.exports = topic({
  name: 'What data can go into AI',
  title: 'What data can go into AI?',
  plan: 'assess',
  port: 8824,
  intro: 'What information can your team put into AI? Here is a simple way to agree it, for free.',
  problem: { kicker: 'Your team and AI',
    heading: 'Can I put this into AI?',
    lines: ['Customer names?', 'Meeting notes?', 'Bank details?'],
    say: 'Once information is typed into an AI tool, it may be stored, and on some accounts used to train the AI. The real risk is people not knowing where the line is.' },

  screens: [
    { id: 'start', title: 'What data can I put into AI?', label: 'Pick your problem',
      say: 'In AI SafeKeep, pick What data can I put into AI. It is free and takes about fifteen minutes.',
      run: async (p, h) => {
        await h.go('paths/data'); await h.wait(2600); await h.snap();
        await h.tap('button:has-text("Start")'); await p.waitForLoadState(); await h.wait(1200);
      } },

    { id: 'colours', title: 'Four colours', label: 'Four colours',
      say: 'There are four colours. Green is already public. Amber is business information, or personal details with names taken out. Red is personal information, only in an approved business tool. Black, such as health details, passwords and bank details, never goes in.',
      run: async (p, h) => {
        await h.scrollTo('text=Data traffic lights', 'start', 16); await h.wait(3200); await h.snap();
        await h.scrollBy(260); await h.wait(4200);
      } },

    { id: 'sort', title: 'Sort your examples', label: 'Sort your examples',
      say: 'Sort the examples for your kind of business, then compare them with our suggestion. You can add your own kinds of information too.',
      run: async (p, h) => {
        await h.scrollTo('#row-price_list', 'start', 16); await h.wait(800);
        await h.tap('#row-price_list label:has-text("Green")'); await h.wait(600);
        await h.tap('#row-meeting_notes label:has-text("Amber")'); await h.wait(600);
        await h.tap('#row-customer_emails label:has-text("Red")'); await h.wait(700); await h.snap();
        await p.evaluate((sort) => { for (const [k, v] of Object.entries(sort)) { const r = document.querySelector(`input[name="${k}"][value="${v}"]`); if (r) r.checked = true; } }, SORT);
        await h.scrollTo('#row-passwords', 'center'); await h.wait(900);
        await h.tap('button:has-text("Make my card")'); await p.waitForLoadState(); await h.wait(2600);
        await h.scrollBy(320); await h.wait(1200);
      } },

    { id: 'rules', title: 'Your golden rules', label: 'Golden rules',
      say: 'Then agree three golden rules: who is in charge of AI, and which AI tools your team uses for work.',
      run: async (p, h) => {
        await h.go('pack/rules'); await h.wait(1200);
        await h.scrollTo('input[name="lead"]', 'center'); await h.wait(500);
        await h.tap('input[name="lead"]'); await p.keyboard.type('Jo Brown', { delay: 45 }); await h.wait(400);
        await h.tap('input[name="tools"]'); await p.keyboard.type('ChatGPT Team, Microsoft Copilot', { delay: 40 }); await h.wait(600); await h.snap();
        await h.tap('button:has-text("Save my rules")'); await p.waitForLoadState(); await h.wait(1400);
      } },

    { id: 'card', title: 'Print the wall card', label: 'Wall card',
      say: 'Print the traffic-light card for the wall, so everyone has the same answer to: can I put this into AI?',
      run: async (p, h) => {
        await h.go('pack/print'); await h.wait(2600); await h.snap();
        await h.scrollBy(500); await h.wait(1800);
      } },
  ],

  summary: { heading: 'One line for your whole team',
    lines: ['Green  ·  Amber  ·  Red  ·  Black', 'Golden rules agreed, card on the wall'],
    say: 'The result: four colours everyone understands, three golden rules, and a card on the wall. All free.' },
  outro: 'Sort your data traffic lights free at aisafekeep.com.',

  youtube: {
    title: 'What information can your team put into AI? Four colours, free',
    shortTitle: 'Can I put this into AI?',
    link: 'https://aisafekeep.com/what-data-can-go-into-ai',
    description: [
      'Sort your information into four colours. Green is already public. Amber is business information, or personal information with names taken out. Red is ordinary personal information, only on an approved business account with the right settings. Black, such as health details, passwords and bank details, never goes in.',
      'This video shows how to sort your own examples in AI SafeKeep, agree three golden rules and print a traffic-light card for the wall. It is part of the free Assess plan.',
    ],
    tags: ['what data can I put into AI', 'AI data protection', 'personal data AI', 'ChatGPT data', 'AI rules for staff', 'small business AI', 'UK GDPR AI', 'AI SafeKeep'],
    hashtags: ['#AI', '#DataProtection', '#SmallBusiness', '#AISafeKeep'],
  },
});
