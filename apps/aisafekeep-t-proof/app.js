// © 2026 SP Data Consultancy Ltd. Topic video "Show customers or insurers how you handle AI" (AI SafeKeep content
// plan; wording from the Claude doc "AI SafeKeep — topics", topic 6). Evidence map, then the share page and QR card.
// The demo business approves its policy first (behind the scenes), because the share page shows what is approved.
const topic = require('../aisafekeep-shared/topic.js');

module.exports = topic({
  name: 'Show customers or insurers how you handle AI',
  title: 'Show how you handle AI',
  port: 8833,
  intro: 'A customer or insurer asks how you handle AI. Here is how to have the answer ready.',
  problem: { kicker: 'Your customers and AI',
    heading: '"How do you handle AI?"',
    lines: ['A customer asks', 'An insurer asks', 'A supplier questionnaire asks'],
    say: 'Customers, insurers and larger clients may ask how you use AI and how you look after their information. A clear, dated record answers that quickly.' },

  screens: [
    { id: 'evidence', title: 'Your evidence map', label: 'Evidence map',
      say: 'Your evidence map shows what you have in place, the evidence behind it and the guidance each part is built from, with every line dated and labelled.',
      run: async (p, h) => {
        await p.evaluate(async () => { await fetch('/policy', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: 'action=approve&approved_by=Sam+Fielding%2C+Director&confirm=yes' }); });
        await h.go('evidence'); await h.wait(2600); await h.snap();
        await h.scrollBy(420); await h.wait(2000); await h.scrollBy(420); await h.wait(1600);
      } },

    { id: 'print', title: 'Print it or send it', label: 'Print or send',
      say: 'Print it, or save it as a PDF to send to a customer, an insurer or a supplier questionnaire.',
      run: async (p, h) => {
        await h.scrollBy(900); await h.wait(2000); await h.snap(); await h.wait(1000);
      } },

    { id: 'share', title: 'Your share page', label: 'Share page',
      say: "With a subscription, switch on your share page. It shows only what's safe to share, and it's off unless you switch it on.",
      run: async (p, h) => {
        await h.go('policy/share'); await h.wait(1200);
        await h.scrollTo('input[name="consented_by"]', 'center'); await h.wait(600);
        await h.tap('input[name="consented_by"]'); await p.keyboard.type('Sam Fielding, Director', { delay: 45 }); await h.wait(400);
        await h.tap('input[name="confirm"]'); await h.wait(600); await h.snap();
        await h.tap('button[value="on"]'); await p.waitForLoadState(); await h.wait(1800);
      } },

    { id: 'qr', title: 'A QR card', label: 'QR card',
      say: 'Then print a QR card for your reception desk, or add the link to your website and proposals.',
      run: async (p, h) => {
        await h.go('policy/share/print'); await h.wait(2800); await h.snap(); await h.wait(1000);
      } },
  ],

  summary: { heading: 'One answer, ready to show',
    lines: ['Evidence map  ·  Share page  ·  QR card', 'Dated, honest, and up to date'],
    say: 'The result: one dated record of how you handle AI, ready to print, send or share.' },
  outro: 'Show how you handle AI, with aisafekeep.com.',

  youtube: {
    title: 'How to show customers or insurers how your business handles AI',
    shortTitle: '"How do you handle AI?"',
    link: 'https://aisafekeep.com/show-how-you-handle-ai',
    description: [
      'Keep one dated record of what you have in place: your approved AI policy, your AI tools and their checks, what information can go in, and who has agreed the rules.',
      "AI SafeKeep turns it into an evidence map you can print, and a share page with a QR code you can switch on. It's a record of what you have in place, not a certificate.",
    ],
    tags: ['AI governance', 'AI questionnaire', 'supplier questionnaire AI', 'AI evidence', 'AI insurance', 'small business AI', 'AI transparency', 'AI SafeKeep'],
    hashtags: ['#AIgovernance', '#SmallBusiness', '#AISafeKeep'],
  },
});
