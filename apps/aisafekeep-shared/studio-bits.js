// © 2026 SP Data Consultancy Ltd. Parts shared by the AI SafeKeep studio videos: the finished-page picture, the end scene and the thumbnail.
const path = require('path');
const icon = path.join(__dirname, 'aisk-icon-512.png');
// A finished page shown as a sheet of paper. box = the part of the screen to show; pad = space around it, in page pixels.
const paper = (img, states, name, box, W, maxH, { pad = 24, still } = {}) => { const s = states[name], b = s.boxes[box], k = W / (b.w + 2 * pad), H = Math.min((b.h + 2 * pad) * k, maxH);
  return `<div class="paper" ${still ? '' : 'data-l="0" data-a="paper" data-k=".7"'} style="width:${W}px;height:${H}px"><img src="${img(name)}" style="width:${s.w * k}px;left:${-(b.x - pad) * k}px;top:${-(b.y - pad) * k}px"></div>`; };
module.exports = {
  icon, paper,
  // wide and tall take their own screen: result(['summary', 'summary-m'], 'top')
  result: (names, box, o = {}) => ({ tall, img, states }) => `<div class="center" style="${tall ? '' : 'padding-top:120px;padding-bottom:110px'}">${paper(img, states, tall ? names[1] : names[0], box, tall ? o.tw || 820 : o.w || 1180, tall ? 940 : 760, o)}</div>`,
  end: (chips, big, urlLine = 0) => ({ tall, shapes }) => `<div class="center"><div style="display:flex;${tall ? 'flex-direction:column;' : ''}gap:26px;align-items:center">${chips.map((t, i) => `<div class="chip" data-l="0" data-d="${(.2 + i * .3).toFixed(1)}" data-a="pop" style="padding:28px 40px;font-size:${tall ? 48 : 42}px"><span style="width:50px;height:50px;flex:none">${shapes.tick}</span>${t}</div>`).join('')}</div>
    <div class="big" data-l="0" data-d="1.1" data-a="up" style="margin-top:70px">${big}</div><div data-l="${urlLine}" data-d="${urlLine ? .2 : 1.6}" data-a="up" style="margin-top:44px;font-weight:800;font-size:60px;color:#7B3FC4">aisafekeep.com</div></div>`,
  thumbText: (html, sub, size = 138) => `<div style="position:absolute;left:90px;top:270px;width:1000px"><div style="font-weight:800;font-size:${size}px;line-height:1;letter-spacing:-.04em">${html}</div><div style="font-size:46px;font-weight:700;color:#4a5872;margin-top:46px">${sub}</div></div>`,
  thumbList: (rows) => `<div style="position:absolute;right:90px;top:${Math.round(540 - rows.length * 74)}px;display:grid;gap:26px">${rows.map(([m, t]) => `<div class="chip" style="padding:34px 40px;font-size:46px;width:720px;white-space:nowrap"><span style="width:66px;height:66px;flex:none;font-size:40px">${m}</span>${t}</div>`).join('')}</div>`,
  url: 'at AI SafeKeep dot com.',
};
