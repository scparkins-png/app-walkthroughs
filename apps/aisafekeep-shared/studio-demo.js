// © 2026 SP Data Consultancy Ltd. The demo business (Larkfield Bookkeeping, invented) taken through set-up for the studio videos.
const APPROVE = 'action=approve&approved_by=Sam+Fielding%2C+Director&confirm=yes';
const STAFF = ['Jo Brown, jo@larkfield-bookkeeping.example, Office', 'Amir Shah, amir@larkfield-bookkeeping.example, Bookkeeping', 'Priya Patel, priya@larkfield-bookkeeping.example, Payroll', 'Tom Reed, tom@larkfield-bookkeeping.example, Bookkeeping'];
module.exports = {
  STAFF,
  tool: (h) => h.post('/pack/tools', 'name=ChatGPT+Team&purpose=Drafting+emails+and+summaries&account=business'),
  async colours(h) { await h.go('pack/data'); await h.tap('button:has-text("Confirm these colours")'); await h.post('/pack/rules', 'lead=Jo+Brown&tools=ChatGPT+Team'); },
  // Every check answered, as someone who has been through the settings would.
  async check(h) { await h.go('pack/tools/1/mot?plan=business'); await h.p.evaluate(() => { document.querySelectorAll('details').forEach((d) => (d.open = true)); const seen = new Set(); document.querySelectorAll('input[type=radio][name^="a_"]').forEach((r) => { if (!seen.has(r.name) && r.value === 'done') { r.checked = true; seen.add(r.name); } }); const by = document.querySelector('[name=done_by]'); if (by) by.value = 'Jo Brown'; }); await h.p.evaluate(() => { const f = document.querySelector('[name=done_by]').form; f.submit(); }); await h.p.waitForLoadState(); await h.p.waitForTimeout(400); },
  policy: (h) => h.post('/policy', APPROVE), guide: (h) => h.post('/team/guide', APPROVE),
  async staff(h) { await h.go('team/staff/import'); await h.p.fill('textarea[name="paste"]', STAFF.join('\n')); await h.tap('button:has-text("Check the list")'); await h.tap('button:has-text("Add 4 people")'); await h.post('/team/staff/send', 'who=new'); },
  async agree(h, n) { await h.go('__demo/stafflink?n=' + n); await h.p.locator('main input[type=checkbox]').last().check(); await h.tap('button:has-text("I agree")'); },
};
